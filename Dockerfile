# Use Node image
FROM node:18

# App directory
WORKDIR /app

# Copy files
COPY package*.json ./

# Install deps
RUN npm install

# Copy rest code
COPY . .

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "run", "dev"]