FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY deployinn-nginx.conf /etc/nginx/conf.d/default.conf
RUN echo "resolver 8.8.8.8 valid=30s ipv6=off;" > /etc/nginx/deployinn-resolver.conf
COPY deployinn-resolver.sh /docker-entrypoint.d/40-deployinn-resolver.sh
RUN chmod +x /docker-entrypoint.d/40-deployinn-resolver.sh
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
