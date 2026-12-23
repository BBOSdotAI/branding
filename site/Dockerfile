# The build context is the repo root: the site copies kit/, registry/ and r/ during the build.
FROM node:24.24.0-alpine AS builder
# Caps the JS heap of each build process: other apps run on the same server.
ENV NODE_OPTIONS=--max-old-space-size=2048
WORKDIR /repo/site
COPY site/package.json site/package-lock.json ./
RUN npm ci
WORKDIR /repo
COPY . .
RUN npm test
RUN npm run check
RUN npm run site:build

FROM node:24.24.0-alpine
# Next listens on HOSTNAME, and Docker sets that to the container id.
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
# Longer than the 90 s of Traefik: a request on a connection that Node has just closed gives a 502.
ENV KEEP_ALIVE_TIMEOUT=100000
WORKDIR /app
COPY --from=builder /repo/site/.next/standalone ./
# Standalone leaves these two out.
COPY --from=builder /repo/site/.next/static ./.next/static
COPY --from=builder /repo/site/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
