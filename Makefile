IMG=fresh-eats:1.0
build:
	docker build -t $(IMG) .
up:
	docker run -d --name fresh-web -p 127.0.0.1:8082:80 $(IMG)
down:
	docker rm -f fresh-web
verify:
	./bin/verify.sh
