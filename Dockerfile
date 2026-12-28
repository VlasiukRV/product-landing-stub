# Development image shared by all sites. It holds only the dependencies:
# docker-compose.yml mounts the repository from the host.
FROM node:22-alpine
WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci
