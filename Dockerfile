# ==========================================================================
# CI/CD DEVOPS PRODUCTION DOCKERFILE
# Multi-stage build for ultra-lightweight high-performance static serving
# ==========================================================================

# Stage 1: Build the React Vite Application
FROM node:20 AS builder
WORKDIR /app

# Copy dependency files and install packages
COPY package*.json ./
RUN npm install

# Copy all application resources
COPY . .

# Compile the production React bundle (produces /app/dist)
RUN npm run build

# Stage 2: Serve using Nginx Alpine
FROM nginx:alpine

# Copy our custom production-tuned Nginx server blocks config
COPY nginx.conf /etc/nginx/nginx.conf

# Copy the compiled React application assets to Nginx default serving root
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy the independent static pages directly to the serving directory
COPY --from=builder /app/documentation.html /usr/share/nginx/html/
COPY --from=builder /app/style.css /usr/share/nginx/html/
COPY --from=builder /app/script.js /usr/share/nginx/html/

# Expose HTTP standard port 80 to outer containers
EXPOSE 80

# Boot Nginx web server in the foreground
CMD ["nginx", "-g", "daemon off;"]