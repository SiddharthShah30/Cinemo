# Use Node.js official image
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Build TypeScript if needed
RUN npm run build || true

# Expose port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
