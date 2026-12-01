#!/usr/bin/env bash
# Rebuild the image and restart the container on port 8082
set -e
docker build -t fresh-eats:1.0 .
docker rm -f fresh-web 2>/dev/null || true
docker run -d --name fresh-web -p 127.0.0.1:8082:80 fresh-eats:1.0
echo "Open http://localhost:8082"
