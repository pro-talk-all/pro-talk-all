# JWT 인증 흐름 (HttpOnly Cookie 방식)

## 토큰 종류

| 토큰 | 만료 시간 | 저장 위치 | 전송 방식 | 용도 |
|------|----------|----------|----------|------|
| Access Token | 1시간 | 클라이언트 (메모리) | Authorization 헤더 | API 요청 인증 |
| Refresh Token | 7일 | HttpOnly Cookie + Redis | Cookie 자동 전송 | Access Token 재발급 |

## 보안 특징

| 공격 | 방어 방식 |
|------|----------|
| XSS | HttpOnly Cookie → JavaScript 접근 불가 |
| CSRF | SameSite=Strict + path=/api/auth |
| 토큰 탈취 | Redis 검증으로 서버에서 무효화 가능 |

---

## 전체 흐름

```
┌─────────────────────────────────────────────────────────────────┐
│                          로그인                                  │
├─────────────────────────────────────────────────────────────────┤
│  Client                        Server                   Redis   │
│    │                             │                        │     │
│    │  POST /api/auth/login       │                        │     │
│    │  { email, password }        │                        │     │
│    │ ─────────────────────────►  │                        │     │
│    │                             │  saveRefreshToken()    │     │
│    │                             │ ─────────────────────► │     │
│    │                             │                        │     │
│    │  Response Body:             │                        │     │
│    │  { accessToken }            │                        │     │
│    │  Set-Cookie: refreshToken   │                        │     │
│    │  (HttpOnly, Secure)         │                        │     │
│    │ ◄─────────────────────────  │                        │     │
│    │                             │                        │     │
│    │  accessToken → 메모리 저장   │                        │     │
│    │  refreshToken → 브라우저 자동 관리                     │     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        API 호출                                  │
├─────────────────────────────────────────────────────────────────┤
│  Client                        Server                           │
│    │                             │                              │
│    │  GET /api/users             │                              │
│    │  Authorization: Bearer {accessToken}                       │
│    │ ─────────────────────────►  │                              │
│    │                             │                              │
│    │                      AuthInterceptor                       │
│    │                      - 토큰 추출                            │
│    │                      - 서명 검증                            │
│    │                      - 만료 시간 확인                        │
│    │                             │                              │
│    │  ✅ 200 OK (유효)            │                              │
│    │  ❌ 401 Unauthorized (무효)  │                              │
│    │ ◄─────────────────────────  │                              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      토큰 재발급                                  │
├─────────────────────────────────────────────────────────────────┤
│  Client                        Server                   Redis   │
│    │                             │                        │     │
│    │  POST /api/auth/refresh     │                        │     │
│    │  Cookie: refreshToken       │  (자동 전송)            │     │
│    │ ─────────────────────────►  │                        │     │
│    │                             │                        │     │
│    │                             │  1. Cookie에서 토큰 추출 │     │
│    │                             │  2. 토큰 유효성 검증     │     │
│    │                             │  3. Redis 토큰 비교     │     │
│    │                             │ ─────────────────────► │     │
│    │                             │ ◄───────────────────── │     │
│    │                             │                        │     │
│    │                             │  4. 새 토큰 쌍 생성     │     │
│    │                             │  5. Redis 토큰 갱신     │     │
│    │                             │ ─────────────────────► │     │
│    │                             │                        │     │
│    │  Response Body:             │                        │     │
│    │  { newAccessToken }         │                        │     │
│    │  Set-Cookie: newRefreshToken│                        │     │
│    │ ◄─────────────────────────  │                        │     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        로그아웃                                  │
├─────────────────────────────────────────────────────────────────┤
│  Client                        Server                   Redis   │
│    │                             │                        │     │
│    │  POST /api/auth/logout      │                        │     │
│    │  Cookie: refreshToken       │  (자동 전송)            │     │
│    │ ─────────────────────────►  │                        │     │
│    │                             │  deleteRefreshToken()  │     │
│    │                             │ ─────────────────────► │     │
│    │                             │                        │     │
│    │  200 OK                     │                        │     │
│    │  Set-Cookie: refreshToken   │                        │     │
│    │  (maxAge=0, 삭제)           │                        │     │
│    │ ◄─────────────────────────  │                        │     │
│    │                             │                        │     │
│    │  클라이언트: accessToken 삭제 (메모리)                  │     │
│    │  브라우저: Cookie 자동 삭제                            │     │
└─────────────────────────────────────────────────────────────────┘
```

---

## API 명세

### 1. 로그인
```
POST /api/auth/login

Request Body:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200 OK):
Headers:
  Set-Cookie: refreshToken=eyJhbGci...; Path=/api/auth; HttpOnly; Secure; SameSite=Strict; Max-Age=604800

Body:
{
  "code": "SUCCESS",
  "message": "요청이 성공적으로 처리되었습니다.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. 토큰 재발급
```
POST /api/auth/refresh

Request:
  - Body: 없음
  - Cookie: refreshToken (자동 전송)

Response (200 OK):
Headers:
  Set-Cookie: refreshToken=eyJhbGci...; Path=/api/auth; HttpOnly; Secure; SameSite=Strict; Max-Age=604800

Body:
{
  "code": "SUCCESS",
  "message": "요청이 성공적으로 처리되었습니다.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. 로그아웃
```
POST /api/auth/logout

Request:
  - Body: 없음
  - Cookie: refreshToken (자동 전송)

Response (200 OK):
Headers:
  Set-Cookie: refreshToken=; Path=/api/auth; HttpOnly; Secure; SameSite=Strict; Max-Age=0

Body:
{
  "code": "SUCCESS",
  "message": "요청이 성공적으로 처리되었습니다.",
  "data": null
}
```

### 4. 인증이 필요한 API 호출
```
GET /api/users
Authorization: Bearer {accessToken}

Response (401 Unauthorized - 토큰 무효):
{
  "message": "Unauthorized"
}
```

---

## Cookie 설정

| 속성 | 값 | 설명 |
|------|-----|------|
| HttpOnly | true | JavaScript에서 접근 불가 (XSS 방어) |
| Secure | true | HTTPS에서만 전송 |
| Path | /api/auth | 인증 관련 API에서만 Cookie 전송 |
| SameSite | Strict | 동일 사이트에서만 전송 (CSRF 방어) |
| Max-Age | 604800 | 7일 (초 단위) |

---

## 파일 구조

```
src/main/java/com/ssafy/ipv6/backend/
├── Provider/
│   └── JwtProvider.java            # 토큰 생성/검증
├── auth/
│   ├── controller/
│   │   └── AuthController.java     # 로그인, 재발급, 로그아웃 API
│   ├── dto/
│   │   ├── Request/
│   │   │   └── LoginRequest.java   # 로그인 요청
│   │   └── Response/
│   │       └── TokenResponse.java  # Access Token 응답
│   ├── interceptor/
│   │   └── AuthInterceptor.java    # 요청 인증 검사
│   ├── service/
│   │   └── RefreshTokenService.java  # Redis 토큰 관리
│   └── util/
│       └── CookieUtil.java         # Cookie 생성/삭제/조회
└── config/
    └── WebConfig.java              # 인터셉터 등록
```

---

## Redis 저장 구조

```
Key: refresh:{userId}
Value: {refreshToken}
TTL: 7일 (604800초)

예시:
Key: refresh:1
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 클라이언트 구현 가이드

### 토큰 저장
```javascript
let accessToken = null;  // 메모리에만 저장 (XSS 안전)

async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',  // Cookie 수신 허용
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  accessToken = data.data.accessToken;  // 메모리에 저장
  // refreshToken은 브라우저가 Cookie로 자동 관리
}
```

### API 호출
```javascript
async function apiCall(url, options = {}) {
  let response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${accessToken}`
    }
  });

  // 401 응답 시 토큰 재발급 시도
  if (response.status === 401) {
    const refreshed = await refreshToken();
    if (refreshed) {
      // 재발급 성공 시 재요청
      response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          'Authorization': `Bearer ${accessToken}`
        }
      });
    } else {
      // 재발급 실패 시 로그인 페이지로 이동
      window.location.href = '/login';
    }
  }

  return response;
}
```

### 토큰 재발급
```javascript
async function refreshToken() {
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    credentials: 'include'  // Cookie 자동 전송
  });

  if (response.ok) {
    const data = await response.json();
    accessToken = data.data.accessToken;
    return true;
  }
  return false;
}
```

### 로그아웃
```javascript
async function logout() {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'  // Cookie 자동 전송
  });

  accessToken = null;  // 메모리에서 삭제
  // refreshToken Cookie는 서버가 삭제
  window.location.href = '/login';
}
```

### 페이지 새로고침 시
```javascript
// 앱 초기화 시 토큰 재발급 시도
async function initAuth() {
  const refreshed = await refreshToken();
  if (!refreshed) {
    // 로그인 필요
    window.location.href = '/login';
  }
}

// 앱 시작 시 호출
initAuth();
```
