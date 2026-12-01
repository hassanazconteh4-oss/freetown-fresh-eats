# Freetown Fresh Eats - Local Deployment Project
DCOM304 Web Hosting & Design, Assignment 2. Author: REPLACE-WITH-YOUR-NAME

Restaurant website served by Nginx in a Docker container, behind a host Nginx reverse proxy.

## Structure
    src/       website (HTML, styles/, scripts/, images/)
    config/    web.conf (inside Docker) and host-proxy.conf (reverse proxy)
    bin/       start.sh, verify.sh
    notes/     DESIGN.md, RUNBOOK.md
    Dockerfile, docker-compose.yml, Makefile

## Run
    docker build -t fresh-eats:1.0 .
    docker run -d --name fresh-web -p 127.0.0.1:8082:80 fresh-eats:1.0
    # open http://localhost:8082
