.PHONY: db-up server-run

db-up:
	cd server && docker-compose up -d

server-run:
	cd server && ./mvnw compile
	cd server && ./mvnw spring-boot:run
