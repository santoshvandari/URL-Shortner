# Use lightweight Node.js image
FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies only when needed
COPY package*.json ./
RUN npm install --frozen-lockfile

# Copy the rest of the source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build the Next.js app
RUN npm run build

# Production image
FROM node:22-alpine AS runner
WORKDIR /app

# Copy only necessary files
COPY package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules ./node_modules

# Expose port 3000
EXPOSE 3000

# Run Prisma migrations automatically then start Next.js
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
