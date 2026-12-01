#!/usr/bin/env bash
# Check the container (8082) and the host Nginx (80)
for u in http://localhost:8082/ping http://localhost/ping; do
  printf '%s -> %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' "$u")"
done
