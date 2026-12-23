FROM node:26-bookworm-slim AS base
# Node 25부터 Corepack이 기본 포함되지 않으므로 yarn을 실행하는 단계에서 쓸 수 있도록 직접 설치한다.
RUN npm install -g corepack@0.37.0

FROM base AS dependencies
WORKDIR /app

COPY package.json yarn.lock .yarnrc.yml ./
RUN corepack yarn install --immutable

FROM base AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN mkdir -p public && corepack yarn build

FROM node:26-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

RUN groupadd --system --gid 1001 nodejs \
    && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

# 정적 자산 이름 대신 정책 홈을 검사하고 세부 경로는 배포 스크립트에서 검증한다.
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/', { method: 'HEAD', redirect: 'manual' }).then((response) => { if (!response.ok) process.exit(1) }).catch(() => process.exit(1))"]

CMD ["node", "server.js"]
