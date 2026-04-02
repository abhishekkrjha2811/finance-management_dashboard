FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# Install only production dependencies for a smaller runtime image.
RUN npm install --omit=dev && npm cache clean --force

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
