.PHONY: db-up db-restart server-run client-run app-run

db-up:
	cd server && docker-compose up -d

db-restart:
	cd server && docker-compose down -v
	cd server && docker-compose up -d

server-run:
	cd server && ./mvnw compile
	cd server && ./mvnw spring-boot:run

client-run:
	cd client && npm install
	cd client && npm run dev

app-run: server-run client-run
	@echo "Application is running. Access the client at http://localhost:3000"