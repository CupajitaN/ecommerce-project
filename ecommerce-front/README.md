# E-commerce Frontend - Angular

Este proyecto corresponde al frontend de un sistema e-commerce, desarrollado con Angular 17. Se conecta con un backend en Spring Boot mediante autenticación JWT y permite la gestión de productos, usuarios, inventarios, órdenes y reportes.

## Tecnologías
- Angular 17
- TypeScript
- TailwindCSS
- SweetAlert2
- JWT + Auth Interceptor
- ngx-charts (visualización de reportes)

## Funcionalidades
- Login y autenticación con JWT
- Registro de usuarios por parte del admin
- CRUD de productos, inventario y usuarios
- Gestión de órdenes y carrito de compras
- Reportes:
  - Productos activos
  - Top 5 más vendidos
  - Top 5 clientes frecuentes
- Auditoría de acciones del usuario autenticado
- Aplicación automática de descuentos:
  - 10% por horario
  - 50% aleatorio
  - 5% por cliente frecuente

## Uso
1. Ejecutar el backend (`http://localhost:8080`)
2. Levantar Angular:
```bash
npm install
ng serve

App disponible en: http://localhost:4200

## Autor
Nicolás Cupajita