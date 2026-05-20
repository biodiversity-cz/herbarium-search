FROM node:latest AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

# runtime stage
FROM ghcr.io/biodiversity-cz/nginx-noroot-fpmsocket:main@sha256:5b148d455f3e633a76cc2e4738ecf3404ba66aa97fee764e457f168d694f4ebb

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /srv/www

EXPOSE 80