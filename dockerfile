FROM node:22-alpine

WORKDIR /app

RUN apk add --no-cache openssl

RUN corepack enable && corepack prepare npm@latest --activate

# deps
COPY package*.json ./
RUN npm ci --legacy-peer-deps --ignore-scripts

# source
COPY . .

# 👇 FAKE DATABASE_URL (faqat generate uchun)
ENV DATABASE_URL="postgresql://user:pass@localhost:5432/dbname"

RUN npx prisma generate

RUN npm run build

EXPOSE 3000

# runtime’da REAL DATABASE_URL beriladi
CMD sh -c "npx prisma migrate deploy && node dist/src/main.js"
