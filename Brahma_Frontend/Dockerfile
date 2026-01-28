# Stage 1: Build stage
FROM node:20-alpine AS build

# Build argument define karein
ARG VITE_REACT_APP_API_BASE_URL

# Is argument ko environment variable mein convert karein taki Vite ise dekh sake
ENV VITE_REACT_APP_API_BASE_URL=$VITE_REACT_APP_API_BASE_URL

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

# Stage 2: Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]