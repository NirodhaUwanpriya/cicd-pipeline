# ==========================================
# STAGE 1: Build & Dependencies
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# ==========================================
# STAGE 2: Minimal Production Image
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /app

# Set Node environment
ENV NODE_ENV=production

COPY package*.json ./
# Install ONLY production dependencies
RUN npm ci --only=production

# Copy source code from builder stage
COPY --from=builder /app/src ./src

# Security Hardening: Run as non-root user
USER node

EXPOSE 3000

CMD ["node", "src/app.js"]