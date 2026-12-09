FROM node:22-alpine AS deps

WORKDIR /app

# Copy dependency manifests first for build layer caching
COPY package.json package-lock.json ./

# Clean installation matching package-lock.json
RUN npm ci

# Development target (Vite HMR dev server)
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Production build stage
FROM deps AS builder
COPY . .
RUN npm run build

# Default production runtime stage (Nginx serving static dist + /api proxy)
FROM nginx:1.27-alpine AS production
ENV PORT=80
ENV BACKEND_URL=http://backend:8000
ENV NGINX_ENVSUBST_FILTER=^(PORT|BACKEND_URL)$

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:${PORT}/ || exit 1
