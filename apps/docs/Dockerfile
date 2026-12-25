# The build context is the repo root: the site is built from packages/ and apps/docs.
FROM node:24.24.0-alpine AS builder
# Caps the JS heap of each build process: other apps run on the same server.
ENV NODE_OPTIONS=--max-old-space-size=2048 CI=true
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Not corepack: pnpm 12 is a native program that its npm install script puts in place.
RUN npm install -g "$(node -p "require('./package.json').packageManager")"
RUN pnpm fetch
COPY . .
RUN pnpm install --offline --frozen-lockfile
RUN pnpm --filter @88os/docs build
# A push deploys, so a failing test stops it here.
RUN pnpm --filter @88os/docs exec node --test "scripts/*.test.mjs" "tests/*.test.mjs"

FROM node:24.24.0-alpine
# Next listens on HOSTNAME, and Docker sets that to the container id.
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
# Longer than the 90 s of Traefik: a request on a connection that Node has just closed gives a 502.
ENV KEEP_ALIVE_TIMEOUT=100000
WORKDIR /app
COPY --from=builder /repo/apps/docs/.next/standalone ./
# Standalone leaves these two out.
COPY --from=builder /repo/apps/docs/.next/static ./apps/docs/.next/static
COPY --from=builder /repo/apps/docs/public ./apps/docs/public
USER node
EXPOSE 3000
CMD ["node", "apps/docs/server.js"]
