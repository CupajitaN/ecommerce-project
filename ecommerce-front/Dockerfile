FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build --configuration production

FROM nginx:alpine
COPY --from=builder /app/dist/ecommerce-front /usr/share/nginx/html
EXPOSE 80