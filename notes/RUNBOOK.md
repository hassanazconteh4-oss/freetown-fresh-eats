# Runbook
1. `docker build -t fresh-eats:1.0 .`
2. `docker run -d --name fresh-web -p 127.0.0.1:8082:80 fresh-eats:1.0` then open http://localhost:8082
3. Copy `config/host-proxy.conf` to `/etc/nginx/sites-available/fresh-eats`, link it into `sites-enabled`, remove `default`, run `sudo nginx -t` and `sudo systemctl reload nginx`.
4. Open http://localhost and run `./bin/verify.sh`.
