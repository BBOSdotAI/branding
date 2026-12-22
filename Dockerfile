FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/
COPY kit /usr/share/nginx/html/kit
COPY r /usr/share/nginx/html/r
COPY showcase /usr/share/nginx/html/showcase

EXPOSE 80
