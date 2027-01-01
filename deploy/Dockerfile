# Multi-stage build for production
FROM node:24-alpine AS builder

WORKDIR /app

COPY . .

# Install dependencies (skip scripts: husky hooks are not needed to build)
RUN npm ci --ignore-scripts

# Build the static site
RUN npx @11ty/eleventy

# Production stage
FROM nginx:alpine

# Copy the built site from builder stage
COPY --from=builder /app/_site /usr/share/nginx/html

# Copy custom nginx configuration if needed
# COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Health check using BusyBox wget, which is included in nginx:alpine
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

# Default command (nginx will start automatically)
CMD ["nginx", "-g", "daemon off;"]