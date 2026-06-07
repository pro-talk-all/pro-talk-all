# ProTalkAll

> AI(Artificial Intelligence, 인공지능, 이하 AI) 메일 시뮬레이션, 실시간 채팅·화면 공유, OJT(On-the-Job Training, 직무 현장 훈련, 이하 OJT) 진행 관리를 결합한 기업 커뮤니케이션 교육 플랫폼

ProTalkAll은 조직 구성원이 비즈니스 메일 작성, 업무 커뮤니케이션, 어휘 학습, OJT 진행 상황을 한 곳에서 훈련하고 관리할 수 있도록 만든 웹 서비스입니다. 사용자는 메일 작성 시뮬레이션을 수행하고 AI 기반 평가와 피드백을 받으며, 관리자는 구성원의 학습 진행률과 OJT 상태를 확인할 수 있습니다.

![ProTalkAll main dashboard](docs/images/protalkall-main-dashboard.png)

## 한눈에 보기

| 항목 | 내용 |
|---|---|
| 서비스명 | ProTalkAll |
| 서비스 성격 | 기업 커뮤니케이션 교육 및 OJT 관리 플랫폼 |
| 핵심 기능 | AI 메일 시뮬레이션, 실시간 채팅, WebRTC 화면 공유, 학습 통계, 기업 관리자 대시보드 |
| 백엔드 | Spring Boot 3.5.9, Java 21, Spring Data JPA, Spring Data Redis, Spring WebSocket |
| 프론트엔드 | React 19, TypeScript, Vite, TanStack Query, Zustand, Tailwind CSS |
| 인프라 | Docker Compose, Jenkins, Nginx, Certbot, Coturn, MySQL, Redis |

## 기획 배경

신입 구성원이나 교육 대상자는 실무에서 요구되는 메일 작성 방식, 공적 표현, 업무 커뮤니케이션 규칙을 충분히 연습하기 어렵습니다. 기존 교육은 문서나 강의 중심으로 진행되는 경우가 많아 실제 상황에서 작성한 메일이 적절한지, 어떤 부분을 개선해야 하는지 즉시 확인하기 어렵습니다.

ProTalkAll은 이 문제를 다음 흐름으로 해결하고자 했습니다.

- 실제 업무 상황에 가까운 메일 작성 미션 제공
- AI 기반 평가를 통한 이해력, 정확도, 공적 매너, 표현력, 명확도 피드백 제공
- 단어 학습, 시뮬레이션 기록, OJT 진행률을 학습 지표로 연결
- 관리자와 사용자가 실시간 채팅과 화면 공유로 학습 상황을 지원할 수 있는 협업 흐름 제공

## 팀 전체 주요 기능

### 1. AI 메일 시뮬레이션

- 사용자는 업무 상황에 맞는 메일 작성 미션을 수행합니다.
- 제출한 메일은 AI 평가 기준에 따라 점수와 피드백으로 변환됩니다.
- 평가 결과는 사용자의 학습 기록과 OJT 진행 상태에 반영됩니다.

### 2. 실시간 채팅

- 사용자와 관리자가 실시간으로 메시지를 주고받을 수 있습니다.
- STOMP(Simple Text Oriented Messaging Protocol, 텍스트 기반 메시징 프로토콜, 이하 STOMP)와 WebSocket을 기반으로 채팅 흐름을 구성했습니다.
- Redis Pub/Sub(Publish/Subscribe, 발행/구독 메시징 방식, 이하 Pub/Sub)을 활용해 메시지 전파 구조를 구성했습니다.

### 3. WebRTC 화면 공유

- 관리자와 사용자가 브라우저에서 실시간 화면 공유를 수행할 수 있습니다.
- WebRTC(Web Real-Time Communication, 웹 실시간 통신, 이하 WebRTC) 연결을 위해 OFFER, ANSWER, ICE(Interactive Connectivity Establishment, 대화형 연결 설정, 이하 ICE) Candidate 시그널링 흐름을 사용했습니다.
- NAT(Network Address Translation, 네트워크 주소 변환, 이하 NAT) 환경 대응을 위해 Coturn 기반 TURN(Traversal Using Relays around NAT, NAT 우회 릴레이 프로토콜, 이하 TURN) 서버를 함께 구성했습니다.

### 4. 학습 통계와 OJT 관리

- 단어 학습, 단어 테스트, 메일 시뮬레이션 수행 기록을 사용자 학습 지표로 연결합니다.
- 일자별 학습량, 연속 학습일, 시뮬레이션 수행 수 등 학습 상태를 확인할 수 있습니다.
- 기업 관리자는 OJT 정책과 사용자 진행 상태를 관리할 수 있습니다.

### 5. 기업 관리자 대시보드

- 기업, 직급, 임직원, OJT 정책을 관리합니다.
- 사용자별 학습 현황과 진행 상태를 확인할 수 있습니다.
- 관리자 관점에서 교육 운영 흐름을 추적할 수 있도록 화면을 구성했습니다.

## 기술 스택

| 구분 | 기술 | 사용 목적 |
|---|---|---|
| Backend | Java 21, Spring Boot 3.5.9 | REST API, 도메인 로직, 인증, 학습/OJT 관리 기능 구현 |
| Backend | Spring Data JPA, Spring Data Redis | 관계형 데이터 처리, Redis 기반 토큰·실시간 메시지 처리 |
| Backend | Spring WebSocket, STOMP | 실시간 채팅과 WebRTC 시그널링 메시지 전달 |
| Backend | Spring Mail, Springdoc OpenAPI | 메일 기능, API 문서화 |
| Frontend | React 19, TypeScript, Vite | 사용자/관리자 웹 화면 구현 |
| Frontend | TanStack Query, Zustand | 서버 상태와 클라이언트 상태 분리 관리 |
| Frontend | STOMP.js, SockJS | WebSocket 기반 실시간 통신 연결 |
| Frontend | Tailwind CSS, Recharts | UI 스타일링과 학습 통계 시각화 |
| Database | MySQL 8.0.23, Redis | 서비스 데이터 저장, 캐시·토큰·Pub/Sub 처리 |
| Infra | Docker Compose, Jenkins, Nginx, Certbot, Coturn | 배포 자동화, 리버스 프록시, SSL, TURN 서버 구성 |
| AI 연동 | External AI API | 메일 시뮬레이션 생성, 제출 메일 평가, 피드백 생성 |

## 시스템 아키텍처

```mermaid
flowchart LR
    User["User Browser"] --> FE["React Frontend"]
    Admin["Admin Browser"] --> FE

    FE -->|"REST API"| BE["Spring Boot Backend"]
    FE -->|"STOMP over WebSocket"| WS["WebSocket Endpoint"]
    FE -->|"WebRTC Media"| P2P["Peer Connection"]

    BE --> DB[("MySQL")]
    BE --> Redis[("Redis")]
    BE --> AI["External AI API"]
    BE --> Mail["Mail Server"]
    BE --> TurnApi["TURN Credential API"]

    WS --> Redis
    TurnApi --> Coturn["Coturn TURN Server"]
    P2P --> Coturn

    Nginx["Nginx / SSL"] --> FE
