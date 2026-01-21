# Contributing Guide

이 프로젝트는 **A206** 팀의 협업 규칙을 정의합니다. **GitLab Issue**를 사용하여 프로젝트를 관리합니다.(임시)

## 1. Branch Strategy (GitLab Flow)

우리는 **GitLab Flow**를 기반으로 운영합니다.

- **`master`**: 언제든 배포 가능한 안정적인 상태 (Production)
- **`develop`**: 개발 중인 코드가 모이는 곳 (Integration)
- **`feat/#이슈번호-기능명`**: 개별 기능 개발 브랜치
  - 예시: `feat/#12-login-api`, `feat/#25-book-search`
  - 이슈 번호(#)를 반드시 포함하여 브랜치를 생성합니다.

## 2. Commit Convention

커밋 메시지에 **GitLab 이슈 번호**를 반드시 포함해야 합니다.

```
[#이슈번호] 타입: 설명

- 상세 내용 (선택)

### 타입 종류
| 타입 | 설명 |
|---|---|
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 수정 |
| `refactor` | 코드 리팩토링 (기능 변경 없음) |
| `docs` | 문서 수정 |
| `style` | 코드 포맷팅 (로직 변경 없음) |
| `chore` | 빌드, 패키지 매니저 설정 등 |
| `Test` | 테스트 코드 |

### 예시
> `[#12] feat: 사용자가 입력한 독서 기록 저장 API 구현`

## 3. Merge Request (MR) Rules

1. **이슈 링크 필수**: 관련 이슈가 없는 작업은 머지할 수 없습니다. 내용에 `Closes #번호`를 적어주세요.
2. **리뷰 필수**: 최소 1명 이상의 승인이 있어야 `develop`에 머지할 수 있습니다.
3. **Squash Merge**: 커밋 히스토리를 깔끔하게 유지하기 위해 Squash Merge를 사용합니다.

## 4. Development Setup
- **Line Ending**: `.gitattributes`에 의해 LF로 강제됩니다.
- **Code Style**: Root의 `.editorconfig`를 통해 IDE 설정을 통일합니다.
```
