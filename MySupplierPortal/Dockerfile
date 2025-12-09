# 1. Use NGINX (High performance web server)
FROM nginx:alpine

# 2. Copy your built JET files (from the 'web' folder) to NGINX
COPY web /usr/share/nginx/html

# 3. Expose Port 80 (Standard Web Port)
EXPOSE 80

# 4. Start NGINX
CMD ["nginx", "-g", "daemon off;"]