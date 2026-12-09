#!/usr/bin/env bash
# Zubizarreta Gailetak webgunea instalatu eta abiarazi (nginx + PHP/Apache + MariaDB, Docker-en).
#
# Behar den bakarra: Docker (Docker Desktop Windows/macOS-en, Docker Engine Linux-en).
# Ez da PHP, Composer edo MariaDB instalatu behar: dena kontenedoreetan exekutatzen da.
#
# Erabilera (Linux, macOS edo Windows-en Git Bash):
#   ./instalatu.sh            Instalatu eta abiarazi
#   ./instalatu.sh --probak   Gainera, proba unitarioak eta integrazio-probak exekutatu
#   ./instalatu.sh --garbitu  Datu-basea hutsetik sortu (datu GUZTIAK ezabatzen ditu)
#   ./instalatu.sh --gelditu  Zerbitzuak gelditu (datuak mantentzen dira)
set -euo pipefail

cd "$(dirname "$0")"

PROBAK=0
GARBITU=0
for arg in "$@"; do
    case "$arg" in
        --probak)  PROBAK=1 ;;
        --garbitu) GARBITU=1 ;;
        --gelditu) docker compose down; exit 0 ;;
        -h|--laguntza|--help) sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
        *) echo "Aukera ezezaguna: $arg (ikus ./instalatu.sh --laguntza)" >&2; exit 1 ;;
    esac
done

urratsa() { printf '\n\033[1;33m==> %s\033[0m\n' "$1"; }
ondo()    { printf '    \033[32m✔\033[0m %s\n' "$1"; }
errorea() { printf '\n\033[31mERROREA:\033[0m %s\n' "$1" >&2; exit 1; }

# Windows-eko Git Bash-ek bideak itzultzen ditu: Docker-i C:/... bidea eman behar zaio,
# eta MSYS_NO_PATHCONV docker run-entzat bakarrik (beste komandoetan bideak hautsiko lituzke)
HEMEN=$(pwd -W 2>/dev/null || pwd)
docker_run() { MSYS_NO_PATHCONV=1 docker run --rm -v "$HEMEN:/app" -w /app "$@"; }

# ---------------------------------------------------------------------------
urratsa "1/5 Docker egiaztatu"
command -v docker >/dev/null || errorea "Docker ez dago instalatuta. Instalatu: https://docs.docker.com/get-docker/"
docker info >/dev/null 2>&1 || errorea "Docker ez dago martxan. Abiarazi Docker Desktop (edo 'sudo systemctl start docker') eta saiatu berriro."
docker compose version >/dev/null 2>&1 || errorea "'docker compose' (v2) ez dago eskuragarri. Eguneratu Docker."
ondo "$(docker --version)"
ondo "$(docker compose version)"

# ---------------------------------------------------------------------------
urratsa "2/5 Konfigurazioa (.env) eta ziurtagiriaren karpeta"
PROIEKTUA=$(docker compose config 2>/dev/null | sed -n 's/^name: //p' | head -n1)
if [ ! -f .env ]; then
    if docker volume inspect "${PROIEKTUA}_db_datuak" >/dev/null 2>&1 && [ "$GARBITU" -eq 0 ]; then
        echo "    OHARRA: datu-basearen bolumena badago lehendik, baina .env ez."
        echo "    Pasahitz berriek ez dute bolumen zaharrarekin funtzionatuko. Bi aukera:"
        echo "      - Sortu .env eskuz, datu-basea sortzeko erabilitako DB_PASS-arekin (ikus .env.adibidea)"
        echo "      - Exekutatu: ./instalatu.sh --garbitu   (datu-basea hutsetik sortzen du)"
        exit 1
    fi
    ausazkoa() { od -An -N24 -tx1 /dev/urandom | tr -d ' \n'; }
    sed -e "s/^DB_PASS=.*/DB_PASS=$(ausazkoa)/" \
        -e "s/^DB_ROOT_PASS=.*/DB_ROOT_PASS=$(ausazkoa)/" \
        .env.adibidea > .env
    chmod 600 .env
    ondo ".env sortuta pasahitz ausazkoekin"
else
    ondo ".env badago (ez da aldatzen)"
fi

# Docker-ek karpeta hutsak sortzen ditu falta diren fitxategiak muntatzean: kendu
mkdir -p nginx/ssl
for f in nginx/ssl/erronka2.crt nginx/ssl/erronka2.key; do
    if [ -d "$f" ]; then rmdir "$f" && ondo "$f karpeta hutsa kenduta"; fi
done
ondo "nginx/ssl/ prest (ziurtagiririk ez badago, nginx-ek auto-sinatu bat sortzen du)"

# ---------------------------------------------------------------------------
urratsa "3/5 PHP mendekotasunak (Composer, kontenedore batean)"
docker_run composer:2 \
    composer install --no-interaction --no-progress --ignore-platform-req=ext-mysqli
ondo "vendor/ prest (PHPUnit eta PHPStan)"

# ---------------------------------------------------------------------------
urratsa "4/5 Kontenedoreak eraiki eta abiarazi"
if [ "$GARBITU" -eq 1 ]; then
    read -r -p "    Datu-baseko datu GUZTIAK ezabatuko dira. Jarraitu? [b/E] " erantzuna
    [[ "$erantzuna" =~ ^[bBsSyY]$ ]] || { echo "    Bertan behera utzita."; exit 1; }
    docker compose down -v
    ondo "Datu-basearen bolumena ezabatuta"
fi
if ! docker compose up -d --build --wait --wait-timeout 180; then
    docker compose ps
    docker compose logs --tail 30
    errorea "Zerbitzuren bat ez dago osasuntsu. Datu-basean 'Access denied' agertzen bada, .env-ko DB_PASS ez dator bat bolumenarekin: ./instalatu.sh --garbitu"
fi
docker compose ps
ondo "nginx, web eta db osasuntsu"

# ---------------------------------------------------------------------------
if [ "$PROBAK" -eq 1 ]; then
    urratsa "5/5 Probak"
    docker_run php:8.3-cli vendor/bin/phpunit --testdox
    set -a; . ./.env; set +a
    bash tests/smoke.sh
else
    urratsa "5/5 Probak (saltatuta: erabili --probak)"
fi

set -a; . ./.env; set +a
PORTUA=""; [ "${HTTPS_PORT:-443}" != "443" ] && PORTUA=":$HTTPS_PORT"
cat <<EOF

Instalazioa eginda.
  Webgunea:   https://localhost$PORTUA   (ziurtagiri auto-sinatua: onartu nabigatzailearen abisua)
  Probako erabiltzaileak: admin@bdweb / Admin1234 (admin)
                          bezeroa@bdweb.eus / Bezeroa1234 (bezeroa)
  Gelditu:    ./instalatu.sh --gelditu
EOF
