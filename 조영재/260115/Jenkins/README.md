# Jenkins: 공식 문서(Docs)로 다시 보는 자동화의 표준

많은 개발자가 CI/CD 툴로 GitHub Actions를 먼저 떠올리지만, 젠킨스(Jenkins)는 여전히 **"선도적인 오픈소스 자동화 서버(The Leading Open Source Automation Server)"**로 정의됩니다.

공식 문서(Jenkins.io)를 기반으로 젠킨스의 정체성과 장단점을 분석해봅니다.

---

## 1. 젠킨스의 정의 (Definition)

공식 문서에 따르면 젠킨스는 단순한 빌드 도구가 아닙니다.

> "Jenkins is a self-contained, open source automation server." (젠킨스는 독립형 오픈소스 자동화 서버입니다.)

자바(Java)로 작성되어 있어 JDK가 설치된 거의 모든 환경(Windows, Mac, Linux 등)에서 실행 가능하며, **빌드(Build), 테스트(Test), 배포(Deploy)**를 포함한 소프트웨어 개발 프로세스의 모든 단계를 자동화하는 데 사용됩니다.

---

## 2. 핵심 아키텍처와 특징

### 1) 파이프라인 (Pipeline as Code)

과거에는 GUI(웹 화면)에서 클릭으로 설정을 했다면, 최신 젠킨스는 **Jenkinsfile**이라는 텍스트 파일을 통해 파이프라인을 코드로 관리합니다.

- **특징**: 프로젝트 소스 코드와 함께 버전 관리(Git)가 가능합니다.
- **공식 권장**: "Declarative Pipeline(선언적 파이프라인)" 문법을 사용하여 가독성을 높일 것을 권장합니다.

### 2) 플러그인 생태계 (Extensibility)

문서에서는 젠킨스를 **"확장성(Extensibility)"**이 뛰어난 도구로 강조합니다.

- **현황**: 1,800개 이상의 플러그인이 존재합니다.
- **의미**: 젠킨스 자체는 뼈대일 뿐이고, Git 연동, Docker 빌드, AWS 배포 등 실제 기능은 플러그인을 레고처럼 조립해서 구현합니다.

### 3) 분산 빌드 (Distributed Builds)

젠킨스가 무겁다는 편견과 달리, 공식 문서는 "Controller(컨트롤러)와 Agent(에이전트)" 구조를 통해 부하를 분산하도록 설계되었습니다. (구 Master/Slave)

- **Controller**: 작업을 지시하고 UI를 보여줍니다.
- **Agent**: 실제로 무거운 빌드 작업을 수행하는 일꾼입니다.
- **현실**: 하지만 소규모 프로젝트에서는 컨트롤러(Master) 하나에서 빌드까지 다 시키다 보니 "무겁다"는 평을 듣습니다.

---

## 3. 젠킨스는 왜 무거운가? (Resource Usage)

공식 문서의 **하드웨어 권장 사양(Hardware Recommendations)**을 보면 그 이유를 알 수 있습니다.

- **최소 사양**: 256MB RAM (하지만 문서에도 "Small installation"이라고 적혀있음)
- **권장 사양**: 4GB+ RAM (본격적인 사용 시)

### 💡 기술적 이유

1. **JVM(Java Virtual Machine) 기반**

   - 자바 애플리케이션 특성상 실행 시점에 JVM이 메모리 공간(Heap)을 미리 확보해야 합니다.

2. **Plugin Loading**

   - 젠킨스가 시작될 때 수백 개의 플러그인 클래스를 메모리에 로드(Class Loading)합니다. 쓰지 않는 기능도 일단 메모리에 올라가 있는 경우가 많습니다.

3. **XML File IO**
   - 젠킨스는 DB를 쓰지 않고 모든 설정과 로그를 디스크의 XML 파일로 저장합니다.
   - 빌드 기록이 많아지면 이를 읽고 쓰는 데 상당한 자원(CPU/Disk IO)을 소모합니다.

---

## 4. 장단점 재정리 (Summary)

### 장점 (Pros)

- **플랫폼 독립성**: GitHub, GitLab, Bitbucket 어디든 연결 가능하며, Docker, Kubernetes 등 어떤 환경에도 배포할 수 있습니다.
- **커뮤니티 파워**: 10년 넘게 축적된 문서와 해결법(Troubleshooting)이 존재합니다.
- **무료 (Open Source)**: 엔터프라이즈급 기능을 비용 없이 사용 가능합니다.

### 단점 (Cons)

- **관리 비용 (Maintenance)**: 설치부터 플러그인 업데이트, 보안 패치까지 사용자가 직접 해야 합니다. ("Self-contained"라는 말은 "네가 알아서 해라"는 뜻이기도 합니다.)
- **리소스 소모**: GitHub Actions(클라우드 실행)와 달리, 내 서버의 RAM과 CPU를 사용합니다.
- **높은 러닝 커브**: Jenkinsfile 문법(Groovy 기반)을 새로 익혀야 하고, 초기 세팅이 복잡합니다.

## 결론

그렇다면 우리는 반드시 Jenkins를 사용해야할까요? 지금 당장 정하는 것이 옳을까요?

정답은 이미 정해져있습니다. AWS EC2를 지원해준다고 했으니 그 EC2의 성능이 어느정도인지를 먼저 파악하고 도입하면 될 것 같습니다.
