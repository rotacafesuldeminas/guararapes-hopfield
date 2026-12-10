# Serve o jogo (site estático, sem build). Porta pela variável PORT (Render usa 10000).
FROM nginx:1.27-alpine
ENV PORT=10000
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html catalogo.html /usr/share/nginx/html/
COPY src /usr/share/nginx/html/src
COPY styles /usr/share/nginx/html/styles
COPY assets /usr/share/nginx/html/assets
EXPOSE 10000
