# 1단계: 빌드 (Node)
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# 2단계: 실행 (Nginx)
FROM nginx:alpine
# 위에서 만든 nginx 설정 덮어쓰기
COPY nginx.conf /etc/nginx/conf.d/default.conf
# 빌드된 리액트 파일 복사
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
