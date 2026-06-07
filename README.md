
# 🕒 ProTalkAll
> **AI 메일 시뮬레이션과 실시간 협업을 결합한 기업 커뮤니케이션 교육 플랫폼**



<br/>

## 📌 한눈에 보기

- **서비스명** : ProTalkAll
- **한줄 소개** : 메일 작성 훈련, AI 피드백, 실시간 채팅·화면 공유, OJT 관리를 하나로 연결한 기업 교육 서비스
- **개발 기간** : [추가 예정]
- **배포 URL** : [추가 예정]
- **주요 사용자** : 기업 교육 담당자, 신입 구성원, OJT 대상자

![ProTalkAll main dashboard](docs/images/protalkall-main-dashboard.png)

---

## 🎯 기획 배경

신입 구성원은 실무에서 요구되는 메일 작성 방식, 공적 표현, 업무 커뮤니케이션 규칙을 빠르게 익혀야 하지만,  
기존 교육 방식만으로는 실제 상황에 가까운 연습과 즉각적인 피드백을 받기 어렵습니다.

**ProTalkAll**은 단순한 강의형 교육을 넘어,

✅ **AI 메일 작성 시뮬레이션**  
✅ **실시간 채팅**  
✅ **화면 공유 기반 코칭**  
✅ **단어 학습 및 학습 통계**  
✅ **OJT 진행 관리**  
✅ **기업 관리자 대시보드**

를 결합해 조직 구성원이 실무 커뮤니케이션 역량을 반복적으로 훈련하고, 관리자가 학습 과정을 추적할 수 있도록 기획되었습니다.

<br/>

---

## 👨‍👩‍👧‍👦 팀원 소개

| 이름 | 역할 |
| :---: | :---: |
| 유규봉(팀장) | BE |
| 공지윤 | BE |
| 손지민 | BE |
| 문관영 | FE |
| 김치훈 | FE |
| 조영재 | INFRA/FE |

<br/>

---

## 🛠 개발 환경

### Frontend

- `React 19`
- `TypeScript`
- `Vite`
- `TanStack Query`
- `Zustand`
- `Tailwind CSS`
- `STOMP.js`
- `SockJS`
- `Recharts`

### Backend

- `Java 21`
- `Spring Boot 3.5.9`
- `Spring Data JPA`
- `Spring Data Redis`
- `Spring WebSocket`
- `Spring Mail`
- `Springdoc OpenAPI`

### Database / Cache

- `MySQL 8.0.23`
- `Redis`

### Infra / DevOps

- `Docker Compose`
- `Jenkins`
- `Nginx`
- `Certbot`
- `Coturn`

### AI 연동

- `External AI API`

<br/>

---

## ✨ 주요 기능

### ✉️ 1. AI 메일 시뮬레이션

- 업무 상황에 맞는 메일 작성 미션 제공
- 사용자가 작성한 메일을 AI가 평가
- 이해력, 정확도, 공적 매너, 표현력, 명확도 기준으로 피드백 제공
- 평가 결과를 학습 기록과 OJT 진행 상태에 반영

![AI 메일 시뮬레이션](docs/images/protalkall-mail-simulation.png)

![AI 피드백 결과](docs/images/protalkall-ai-feedback.png)

### 💬 2. 실시간 채팅

- 사용자와 관리자가 실시간으로 메시지 송수신
- STOMP(Simple Text Oriented Messaging Protocol, 텍스트 기반 메시징 프로토콜, 이하 STOMP) 기반 채팅 연결
- Redis Pub/Sub(Publish/Subscribe, 발행/구독 메시징 방식, 이하 Pub/Sub)을 활용한 메시지 전파

![사용자 - 관리자 채팅 화면](docs/images/protalkall-chat-user.png)

### 🖥 3. WebRTC 화면 공유

- 사용자와 관리자가 브라우저에서 실시간 화면 공유
- WebRTC(Web Real-Time Communication, 웹 실시간 통신, 이하 WebRTC) 기반 화면 공유 연결
- Coturn 기반 TURN(Traversal Using Relays around NAT, NAT 우회 릴레이 프로토콜, 이하 TURN) 서버 구성
- 원격 코칭과 실시간 학습 지원 흐름 제공

![화면 공유 요청 화면](docs/images/protalkall-screen-share-1.png)

![화면 공유 진행 화면](docs/images/protalkall-screen-share-2.png)

### 📚 4. 단어 학습 및 학습 통계

- 단어장 기반 학습 기능 제공
- 단어 테스트와 학습 기록 관리
- 일자별 학습량, 연속 학습일, 시뮬레이션 수행 수 확인
- 사용자의 커뮤니케이션 학습 과정을 시각화

![학습 대시보드](docs/images/protalkall-learning-dashboard.png)

### 🧭 5. OJT 진행 관리

- 기업별 OJT 정책 설정
- 사용자별 OJT 진행 상태 관리
- 시뮬레이션 점수와 학습 기록을 진행률에 반영
- 교육 담당자가 구성원의 학습 상태를 확인할 수 있는 관리 흐름 제공
![OJT 관리 대시보드1](docs/images/protalkall-ojt-dashboard-1.png)
![OJT 관리 대시보드2](docs/images/protalkall-ojt-dashboard-2.png)

### 🏢 6. 기업 관리자 대시보드

- 기업, 직급, 임직원 정보 관리
- 사용자별 학습 현황 확인
- 기업 교육 운영을 위한 관리자 화면 제공

<br/>

---

## 🏗 시스템 아키텍처

![시스템 아키텍처](docs/images/system-architecture.png)

### 아키텍처 특징

- **Spring Boot 기반 메인 백엔드**와 **React 기반 프론트엔드**로 서비스 구성
- **MySQL**을 활용한 학습, 사용자, 기업, OJT 데이터 관리
- **Redis**를 활용한 실시간 메시지 전파 및 캐시성 데이터 처리
- **WebSocket + STOMP** 기반 실시간 채팅 제공
- **WebRTC + Coturn** 기반 화면 공유 제공
- **Nginx + Certbot** 기반 HTTPS(HTTP Secure, 보안 HTTP, 이하 HTTPS) 운영 환경 구성
- **Jenkins + Docker Compose** 기반 배포 환경 구성

<br/>

---

## 🚀 실행 방법

### 1. 환경 변수 파일 준비

```bash
cp .env.example .env
```

### 2. 개발용 인프라 실행

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### 3. 백엔드 실행

```bash
cd backend
./gradlew bootRun
```

### 4. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

<br/>

---

## 🌱 기대 효과

- **실무형 커뮤니케이션 훈련** : 실제 업무 상황에 가까운 메일 작성 연습 제공
- **즉각적인 피드백** : AI 평가를 통해 사용자의 강점과 개선점을 빠르게 확인
- **학습 과정 추적** : 단어 학습, 메일 시뮬레이션, OJT 진행 상태를 하나의 흐름으로 관리
- **실시간 코칭 강화** : 채팅과 화면 공유를 통해 관리자와 사용자가 즉시 소통
- **기업 교육 운영 효율화** : 관리자 대시보드를 통해 구성원의 학습 현황과 OJT 상태 확인
