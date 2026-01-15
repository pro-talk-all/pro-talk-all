# 깃 설정 설명

# Project Directory Structure

앞으로 적용할 브랜치의 디렉토리 구조 및 각 파일에 대한 설명입니다.

## 📦 Root Directory

```
S14P11A206/
├── .editorconfig
├── .gitattributes
├── .gitlab-ci.yml
├── CODEOWNERS
├── commitinit.config.js
├── CONTRIBUTING.md
├── GLOSSARY.md
└── README.md
```

---

## 📄 File & Directory Descriptions

### 1. Configuration Files

| 파일/디렉토리              | 설명                                                                                             |
| :------------------------- | :----------------------------------------------------------------------------------------------- |
| **`.editorconfig`**        | 다양한 IDE에서 일관된 코딩 스타일(들여쓰기, 줄바꿈 등)을 유지하기 위한 설정 파일입니다.          |
| **`.gitattributes`**       | Git에서 파일을 처리하는 방식을 정의합니다. (예: Line Ending을 LF로 강제)                         |
| **`.gitlab-ci.yml`**       | GitLab CI/CD 파이프라인을 정의하는 설정 파일입니다.                                              |
| **`commitinit.config.js`** | 커밋 메시지 형식을 강제하거나 검사하기 위한 설정 파일(JS 기반 커밋 린터)로 추정됩니다.           |
| **`CODEOWNERS`**           | 코드의 소유자를 지정하여 MR(Merge Request) 시 자동으로 리뷰어를 할당하는 GitLab 설정 파일입니다. |

### 2. Documentation

| 파일/디렉토리         | 설명                                                                                              |
| :-------------------- | :------------------------------------------------------------------------------------------------ |
| **`CONTRIBUTING.md`** | **기여 가이드라인**: 브랜치 전략(GitLab Flow), 커밋 컨벤션, MR 규칙 등 팀 협업 규칙을 정의합니다. |
| **`GLOSSARY.md`**     | **용어 사전**: 프로젝트에서 사용되는 용어 정의를 위한 파일입니다. (현재 내용 없음)                |
| **`README.md`**       | **프로젝트 개요**: 현재 보고 계신 파일로, 프로젝트 구조 및 설명을 포함합니다.                     |
