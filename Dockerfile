FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Build argument: allow passing API key at build time
ARG VITE_WEATHER_API_KEY

# Set as environment variable during build
ENV VITE_WEATHER_API_KEY=$VITE_WEATHER_API_KEY

# Build the app (creates optimized files in /dist folder)
RUN npm run build

# Start from Nginx Alpine image (small web server)
FROM nginx:1.27-alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]