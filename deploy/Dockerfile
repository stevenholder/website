# Multi-stage build for production
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy source code first: npm ci runs the prepare (husky) script,
# which needs .husky/ present.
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

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

# Default command (nginx will start automatically)
CMD ["nginx", "-g", "daemon off;"]