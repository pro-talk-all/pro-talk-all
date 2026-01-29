# ProTalkcol

## 개발 단계에서의 작동방법
1. .env.template를 참고해 .env를 만든다.
2.
```bash
# 기존에 실행되고 있던 컨테이너 종료
docker-compose down

# docker compose rm -f -s protalk_redis protalk_db
# redis, db에 작성한 내용이 모두 날아가니까 필요한 경우에만 사용할 것

# 개발 환경 실행
docker-compose -f docker-compose.dev.yml up -d

# 백엔드 (별도 터미널)
cd backend && ./gradlew bootRun

# 프론트엔드 (별도 터미널)
cd frontend && npm run dev
```