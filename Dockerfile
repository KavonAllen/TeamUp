
FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application files
COPY . .

# Expose the API port
EXPOSE 5000

# Start the TeamUp server
CMD ["npm", "start"]
