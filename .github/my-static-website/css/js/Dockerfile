# Base stage: Pull ultra-lightweight Nginx Alpine web server image
FROM nginx:1.25-alpine

# Remove generic default placeholder configurations
RUN rm -rf /usr/share/nginx/html/*

# Copy local production code directories directly to Nginx web directory
COPY index.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/

# Apply custom configuration settings
COPY nginx.conf /etc/nginx/nginx.conf

# Set running container listening port inside local container host
EXPOSE 80

# Keep parent processes open in foreground to prevent container exiting
CMD ["nginx", "-g", "daemon off;"]