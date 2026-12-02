# Imagen liviana de nginx sobre Alpine Linux
FROM nginx:alpine

# Copiar la aplicación estática al directorio que sirve nginx
COPY index.html styles.css app.js /usr/share/nginx/html/

# nginx escucha en el puerto 80 dentro del contenedor
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
