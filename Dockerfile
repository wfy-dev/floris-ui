# Stage 1: Build tokens, SVGs & showcase data
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json ./
COPY tokens ./tokens
COPY scripts ./scripts
COPY docs ./docs
RUN node scripts/build.mjs

# Stage 2: Serve static Web & Mobile UI showcase via Nginx
FROM nginx:alpine
COPY --from=builder /app/docs /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
