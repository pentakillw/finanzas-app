# ETAPA 1: Construcción (Build)
FROM node:20-alpine as build

WORKDIR /app

# Copiamos primero los archivos de dependencias para aprovechar el caché de Docker
COPY package.json pnpm-lock.yaml* ./

# Instalamos pnpm si no existe y luego las dependencias
RUN npm install -g pnpm && pnpm install

# Copiamos el resto del código
COPY . .

# Construimos la aplicación (genera la carpeta dist)
RUN pnpm build

# ETAPA 2: Producción (Servidor Nginx)
FROM nginx:alpine

# Copiamos la configuración personalizada de Nginx que creamos arriba
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiamos los archivos construidos desde la etapa anterior a la carpeta de Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Exponemos el puerto 80
EXPOSE 80

# Arrancamos Nginx
CMD ["nginx", "-g", "daemon off;"]