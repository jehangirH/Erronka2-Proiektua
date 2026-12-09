FROM nginx:1.28-alpine

# openssl: ziurtagiri auto-sinatua sortzeko; curl: healthcheck-erako
RUN apk add --no-cache openssl curl

# Abiaraztean ziurtagiririk ez badago, auto-sinatutako bat sortzen du (ikus scriptaren iruzkinak)
COPY --chmod=755 05-ziurtagiria.sh /docker-entrypoint.d/05-ziurtagiria.sh
COPY default.conf /etc/nginx/conf.d/default.conf
