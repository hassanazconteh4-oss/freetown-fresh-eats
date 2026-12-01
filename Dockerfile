FROM nginx:1-alpine
LABEL maintainer="REPLACE-WITH-YOUR-NAME" description="Freetown Fresh Eats static website"
COPY config/web.conf /etc/nginx/conf.d/default.conf
COPY src/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ping || exit 1
