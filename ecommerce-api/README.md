#  E-commerce API Backend - Spring Boot + JWT + Docker

Este proyecto corresponde al backend de un sistema de e-commerce desarrollado con Spring Boot. Ofrece funcionalidades para la gestión de productos, usuarios, inventario, órdenes, descuentos y reportes, con seguridad basada en JWT.

##  Tecnologías utilizadas

-  Java 17
-  Spring Boot
-  Spring Security + JWT
-  Maven
-  MySQL
-  Docker + Docker Compose
-  GitHub Actions (CI/CD)

## Funcionalidades principales

- CRUD de usuarios, productos, inventario y descuentos
-  Autenticación segura mediante JWT
-  Auditoría de acciones sensibles (como creación o desactivación de usuarios)
-  Lógica especial de descuentos:
  - 10% por rango horario
  - 50% de forma aleatoria
  - 5% adicional si el cliente es frecuente
-  Reportes:
  - Productos activos
  - Top 5 productos más vendidos
  - Top 5 clientes frecuentes

##  Uso con Docker

Asegúrate de tener Docker y Docker Compose instalados. Luego ejecuta:

```bash
docker-compose up --build

La API estará disponible en: `http://localhost:8080`

## Variables por defecto en `application.properties`
```
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
spring.datasource.username=root
spring.datasource.password=root
```

## CI/CD
Este proyecto incluye un workflow de GitHub Actions que:
- Compila el proyecto
- Ejecuta pruebas unitarias

## Autor
Nicolás Cupajita