# Stage 1: Install dependencies & run unit tests
FROM node:24 AS test-stage
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm test

# Stage 2: Build application using the tested code
FROM test-stage AS build-stage
# ENV VITE_BACKEND_URL="http://localhost:8080/api"
RUN npm run build

# Stage 3: Server static files with Nginx
FROM nginx:1.29-alpine
COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html