#!/usr/bin/env bash
# Kontenedoreen integrazio-probak: `docker compose up` egin ondoren exekutatu.
# Egiaztatzen du hiru kontenedoreak (nginx, web, db) martxan daudela eta elkarrekin ondo dabiltzala:
# HTTPS, birbideraketak, segurtasun-goiburuak, fitxategi babestuak, datu-basea, saioa hastea, SQLi eta XSS.
#
# Erabilera:  ./tests/smoke.sh            (HTTP 8088 eta HTTPS 443 portuak, lehenetsiak)
#             HTTP_PORT=8088 HTTPS_PORT=8443 ./tests/smoke.sh
set -uo pipefail

HTTP="http://localhost:${HTTP_PORT:-${WEB_PORT:-8088}}"
HTTPS="https://localhost:${HTTPS_PORT:-443}"
JAR=$(mktemp)
trap 'rm -f "$JAR"' EXIT

ondo=0
txarto=0
ok()   { echo "  OK    $1"; ondo=$((ondo + 1)); }
huts() { echo "  HUTS  $1"; txarto=$((txarto + 1)); }
egiaztatu() { # egiaztatu "deskribapena" komandoa...
    local izena=$1; shift
    if "$@" >/dev/null 2>&1; then ok "$izena"; else huts "$izena"; fi
}
kodea()    { curl -sk -o /dev/null -w '%{http_code}' "$@"; }
goiburuak() { curl -sk -D - -o /dev/null "$@"; }
gorputza() { curl -sk "$@"; }

echo "== Zerbitzuak prest egon arte itxaron =="
for _ in $(seq 1 60); do
    [ "$(kodea "$HTTPS/index.php")" = "200" ] && break
    sleep 2
done

echo "== Kontenedoreak =="
for k in erronka2_nginx erronka2_web erronka2_db; do
    egiaztatu "$k martxan dago" test "$(docker inspect -f '{{.State.Running}}' "$k")" = true
done
egiaztatu "erronka2_db osasuntsu (healthcheck)" test "$(docker inspect -f '{{.State.Health.Status}}' erronka2_db)" = healthy
egiaztatu "erronka2_web osasuntsu (healthcheck)" test "$(docker inspect -f '{{.State.Health.Status}}' erronka2_web)" = healthy
egiaztatu "Datu-basea: aplikazioaren erabiltzaileak taulak irakurtzen ditu" \
    docker exec erronka2_db sh -c 'mariadb -ubdweb_app -p"$MARIADB_PASSWORD" BDweb -Nse "SELECT COUNT(*) FROM produktuak" | grep -qE "^[1-9]"'
egiaztatu "Datu-basea: aplikazioaren erabiltzaileak ezin du taularik ezabatu (gutxieneko baimenak)" \
    bash -c '! docker exec erronka2_db sh -c "mariadb -ubdweb_app -p\"\$MARIADB_PASSWORD\" BDweb -e \"DROP TABLE produktuak\""'
egiaztatu "Datu-basea ez dago ostalariaren portu batean argitaratuta" \
    test -z "$(docker port erronka2_db)"

echo "== HTTP eta HTTPS (nginx) =="
egiaztatu "HTTP → HTTPS birbideraketa (301)" test "$(kodea "$HTTP/")" = 301
egiaztatu "Birbideraketa https://-ra doa" bash -c "curl -s -D - -o /dev/null '$HTTP/index.php' | grep -qi '^location: https://'"
egiaztatu "HTTPS hasierako orria (200)" test "$(kodea "$HTTPS/index.php")" = 200
egiaztatu "Orriak katalogoa erakusten du (web ↔ db)" bash -c "curl -sk '$HTTPS/index.php' | grep -q 'Produktu generikoa'"
egiaztatu "Irudi estatikoak zerbitzatzen dira" test "$(kodea "$HTTPS/logo.svg")" = 200

echo "== Segurtasun-goiburuak =="
G=$(goiburuak "$HTTPS/index.php")
egiaztatu "Content-Security-Policy"           grep -qi "^content-security-policy: default-src 'self'" <<<"$G"
egiaztatu "X-Frame-Options: DENY"             grep -qi '^x-frame-options: DENY' <<<"$G"
egiaztatu "X-Content-Type-Options: nosniff"   grep -qi '^x-content-type-options: nosniff' <<<"$G"
egiaztatu "X-Powered-By ezkutatuta"           bash -c "! grep -qi '^x-powered-by' <<<\"\$0\"" "$G"
egiaztatu "nginx-en bertsioa ezkutatuta"      bash -c "! grep -qiE '^server: nginx/[0-9]' <<<\"\$0\"" "$G"
egiaztatu "Saio-cookie-a HttpOnly eta Secure" bash -c "grep -i '^set-cookie: PHPSESSID' <<<\"\$0\" | grep -i httponly | grep -qi secure" "$G"

echo "== Fitxategi babestuak =="
for f in conf.php Dockerfile docker-compose.yml composer.json phpunit.xml .gitignore .env .env.adibidea instalatu.sh; do
    egiaztatu "/$f ukatuta (403)" test "$(kodea "$HTTPS/$f")" = 403
done
for f in includes/funtzioak.php db/01-bdweb.sql nginx/default.conf nginx/ssl/erronka2.key tests/smoke.sh vendor/autoload.php .git/config; do
    egiaztatu "/$f ezkutatuta (403/404)" bash -c "[[ \"\$(curl -sk -o /dev/null -w '%{http_code}' '$HTTPS/$f')\" =~ ^40[34]$ ]]"
done
egiaztatu "Direktorioen zerrendak desgaituta" bash -c "[ \"\$(curl -sk -o /dev/null -w '%{http_code}' '$HTTPS/images/')\" != 200 ]"

echo "== Aplikazioa =="
egiaztatu "Admin orria saiorik gabe → birbideraketa" test "$(kodea "$HTTPS/index.php?action=updel")" = 302
egiaztatu "SQL injekzioak ez du produktu guztiak itzultzen" \
    bash -c "curl -sk --get '$HTTPS/index.php' --data-urlencode \"keyword=' OR '1'='1' -- \" | grep -q 'Ez dago produkturik'"
egiaztatu "XSS: bilaketa-testuari ihes egiten zaio" \
    bash -c "curl -sk --get '$HTTPS/index.php' --data-urlencode 'keyword=<script>alert(1)</script>' | grep -q '&lt;script&gt;alert(1)&lt;/script&gt;'"
egiaztatu "CSRF tokenik gabeko POST-a baztertzen da (400)" \
    test "$(kodea -X POST -d 'username=x&password=y' "$HTTPS/index.php?action=login")" = 400

# Saioa hasi: CSRF tokena hartu, kredentzialak bidali eta saioa irekita dagoela egiaztatu
CSRF=$(gorputza -c "$JAR" -b "$JAR" "$HTTPS/index.php?action=login" | grep -o 'name="csrf" value="[0-9a-f]*"' | head -n1 | grep -o '[0-9a-f]\{64\}')
egiaztatu "Saio-hasierako orriak CSRF tokena du" test -n "$CSRF"
egiaztatu "Pasahitz okerrarekin ez da saioa hasten" \
    bash -c "curl -sk -c '$JAR' -b '$JAR' -d 'csrf=$CSRF&username=bezeroa@bdweb.eus&password=okerra' '$HTTPS/index.php?action=login' | grep -q 'ez da zuzena'"
egiaztatu "Pasahitz zuzenarekin saioa hasten da (302)" \
    test "$(kodea -c "$JAR" -b "$JAR" -d "csrf=$CSRF&username=bezeroa@bdweb.eus&password=Bezeroa1234" "$HTTPS/index.php?action=login")" = 302
egiaztatu "Saioa irekita: ongietorria eta kontua" \
    bash -c "curl -sk -c '$JAR' -b '$JAR' '$HTTPS/index.php?action=account' | grep -q 'Ongi etorri, bezeroa@bdweb.eus'"
egiaztatu "Bezeroak ezin du admin orrira sartu" \
    test "$(kodea -c "$JAR" -b "$JAR" "$HTTPS/index.php?action=updel")" = 302

echo
echo "Emaitza: $ondo ondo, $txarto huts"
[ "$txarto" -eq 0 ]
