# Build stage: install production dependencies with npm's reproducible lockfile.
FROM node:20-alpine AS builder
WORKDIR /app
COPY app/package.json app/package-lock.json ./
RUN npm ci --omit=dev

# Runtime stage: ship only app source and production dependencies.
FROM node:20-alpine AS production
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=builder --chown=1001:1001 /app/node_modules ./node_modules
COPY --chown=1001:1001 app/server.js ./server.js
RUN addgroup -S -g 1001 appgroup && adduser -S -u 1001 -G appgroup appuser
USER 1001:1001
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
