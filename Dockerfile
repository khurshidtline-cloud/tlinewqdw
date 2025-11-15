# Step 1 — Build the React/Vite app
FROM node:18 AS build

WORKDIR /app

# Copy only package.json
COPY package.json ./

RUN npm install

# Copy everything else
COPY . .

RUN npm run build

# Step 2 — Serve using Nginx
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
