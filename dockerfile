# Use the official Nginx image as a base
FROM nginx:alpine

# Copy your static website files into the default Nginx html directory
COPY _site/* /usr/share/nginx/html/
# Add other files (css/, js/, etc.) as needed with additional COPY commands
