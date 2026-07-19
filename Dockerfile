FROM node:24-alpine

COPY package*.json .

RUN npm install

COPY . .

CMD ["node", "src/index.js"]
EXPOSE 8000