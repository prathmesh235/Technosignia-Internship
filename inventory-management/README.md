# Inventory Management System

A full-stack Inventory Management System built using Spring Boot, React, and MySQL.

## Tech Stack
- Java 21, Spring Boot, Spring Security, JWT
- Spring Data JPA / Hibernate, Maven
- React, Vite, React Router, Axios, Lucide React
- MySQL 8.0
- Docker, Docker Compose, Nginx

## Features
- JWT-based authentication
- Role-based access control (ADMIN and STAFF)
- Product, Category and Supplier management
- Product search, filters and pagination
- Dashboard analytics
- Stock In, Stock Out and movement history

## Project Structure

    inventory-management/
    |-- src/
    |-- frontend/
    |   |-- src/
    |   |-- nginx/
    |   |-- Dockerfile
    |-- Dockerfile
    |-- compose.yaml
    |-- .env.example
    |-- .dockerignore

## Run with Docker

### Prerequisites
- Docker Desktop
- Docker Compose

### Setup
1. Clone: https://github.com/prathmesh235/Technosignia-Internship.git
2. Open the inventory-management folder.
3. Configure private values in .env using .env.example.
4. Never commit .env or expose JWT secrets.

### Start

    docker compose up -d --build

### Access
- Frontend: http://localhost:3000
- Backend Health: http://localhost:8080/api/health

### Check containers

    docker compose ps

### View logs

    docker compose logs -f backend

### Stop

    docker compose down

Warning: docker compose down -v deletes the MySQL volume and stored database data.

## Security
- Public registration creates STAFF accounts.
- ADMIN privileges should be assigned securely.
- Change test credentials before production use.

## License
Educational and internship project.
