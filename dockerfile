FROM node:22-alpine

WORKDIR /app

# Prisma Alpine’da bunga muhtoj
RUN apk add --no-cache openssl

# npm
RUN corepack enable && corepack prepare npm@latest --activate

# deps
COPY package*.json ./

# 👇 MUHIM QATOR
RUN npm ci --legacy-peer-deps --ignore-scripts

# source
COPY . .

# endi prisma ishlaydi
RUN npx prisma generate

# build
RUN npm run build

EXPOSE 3000

CMD sh -c "npx prisma migrate deploy && node dist/src/main.js"
