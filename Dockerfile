# Use official Node.js runtime
FROM node:20-alpine

# Set working directory inside container
WORKDIR /app

# Copy package management files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy source code
COPY src/ ./src/

# Expose server port
EXPOSE 3000

# Start application
CMD ["node", "src/app.js"]