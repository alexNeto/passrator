# syntax=docker/dockerfile:1
# Stages are ordered from least to most likely to change, so the cache
# keeps the slow parts (dependencies) when only the source changes.

# 1. Dependencies: rebuilt only when package.json / package-lock.json change
FROM node:24 AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# 2. Build: rebuilt when the source changes
FROM deps AS build
COPY . .
RUN npm run build

# Build output only (CI exports this to deploy to Firebase)
FROM scratch AS dist
COPY --from=build /app/dist/passrator-app /

# 3. Runtime: nginx serving the build (default target)
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/passrator-app /usr/share/nginx/html
EXPOSE 80
