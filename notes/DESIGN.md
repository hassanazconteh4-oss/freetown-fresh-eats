# Design
Browser -> host Nginx (port 80, upstream fresh_backend) -> container fresh-web (nginx:1-alpine, 127.0.0.1:8082 -> 80) -> files in /usr/share/nginx/html.
The /ping endpoint returns "pong" and is used by the Docker health check and by bin/verify.sh.
