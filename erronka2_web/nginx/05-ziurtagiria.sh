#!/bin/sh
# nginx abiatu aurretik: /etc/nginx/ssl karpetan ziurtagiririk ez badago, auto-sinatutako bat sortu.
# Benetako ziurtagiria erabiltzeko, utzi erronka2.crt eta erronka2.key fitxategiak nginx/ssl/ karpetan
# (edo SSL_DIR aldagaiak adierazten duen karpetan) eta ez da ezer sortuko.
set -eu

DIR=/etc/nginx/ssl
CRT="$DIR/erronka2.crt"
KEY="$DIR/erronka2.key"
CN="${SSL_CN:-localhost}"

for f in "$CRT" "$KEY"; do
    if [ -d "$f" ]; then
        echo "ERROREA: $f karpeta bat da, ez fitxategi bat. Ezabatu karpeta hori eta berrabiarazi." >&2
        exit 1
    fi
done

if [ -s "$CRT" ] && [ -s "$KEY" ]; then
    echo "Ziurtagiria badago: $CRT"
    exit 0
fi

echo "Ziurtagiririk ez: auto-sinatutako bat sortzen (CN=$CN, 365 egun)"
mkdir -p "$DIR"
openssl req -x509 -newkey rsa:2048 -nodes -days 365 -sha256 \
    -subj "/O=Zubizarreta Gailetak/CN=$CN" \
    -addext "subjectAltName=DNS:$CN,DNS:localhost,IP:127.0.0.1" \
    -keyout "$KEY" -out "$CRT" 2>/dev/null
chmod 600 "$KEY"
