FROM node:20-alpine AS builder

WORKDIR /app

# Accept optional build argument for API URL during production Vite bundling
ARG VITE_API_URL=http://localhost:8009/api/v1
ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/dist ./dist

RUN npm install -g serve

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]