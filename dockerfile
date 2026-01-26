FROM node:22-alpine

WORKDIR /app

# npm ni corepack orqali activate qilish (ok)
RUN corepack enable && corepack prepare npm@latest --activate

# faqat dependency fayllar
COPY package*.json ./

# package-lock.json borligi uchun
RUN npm ci --legacy-peer-deps


# project source
COPY . .

# prisma client
RUN npx prisma generate

# build
RUN npm run build

EXPOSE 3000

CMD sh -c "npx prisma migrate deploy && node dist/src/main.js"
