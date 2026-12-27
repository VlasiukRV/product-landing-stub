# Development image shared by all sites. It holds only the dependencies:
# docker-compose.yml mounts the site sources and the build output from the host.
FROM node:22-alpine
WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci
