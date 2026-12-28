FROM node:18 AS build
WORKDIR /app
COPY ./package*.json ./
RUN npm install
COPY . .
COPY public ./public
EXPOSE 3500
CMD ["npm", "start"]
