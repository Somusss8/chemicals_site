# Base image
FROM node:18-alpine

# Working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy app source
COPY . .

# Expose the port your app uses
EXPOSE 4000

# Start the app
CMD ["node", "src/index.js"]
