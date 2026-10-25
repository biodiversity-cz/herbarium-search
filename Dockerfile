FROM node:latest AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

# runtime stage
FROM ghcr.io/biodiversity-cz/nginx-noroot-fpmsocket:main@sha256:98f64b4eba8246080bee771b2cdebc6de731fa131bcf751264b0e5dea97b4bb9

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /srv/www

EXPOSE 80