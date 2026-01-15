# How to Initialize React App

## 1. Vite를 사용하라!

[Vite를 사용한 React 초기화 가이드](https://ko.vite.dev/guide/)

### npm을 사용한 vite 초기화

```bash
npm create vite@latest
```

<details>
<summary>command line options</summary>
<div markdown="1">

안녕

</div>
</details>

### node version 차이

**Node.js 20** vs **Node.js 22**
| --- | v20 | v22 |
| --- | --- | --- |
| v8 engine | 11.3 | 12.4(최신 JS 문법 지원 및 성능 향상) |
| compiler | TurboFan(최적화 위주) | Maglev 기본 활성화( 초기 구동 속도 향상) |
| WebSocket | 실험적 기능 | Stable(정식 지원, ws없이 사용 가능) |
| Streams | 기본 성능 | 고수위 기본값 증가로 데이터 처리량 향상 |
| 파일 처리 | glob 패턴 실험적 지원 | glob 패턴 정식 지원 |
| Task Runner | 없음(npm run 사용) | node --run(npm 보다 빠름) |

그렇다면 반드시 node.js 22를 사용해야 할까?

물론 22LTS를 사용하는 것이 좋은점도 있겠지만, 22버전을 지원하지 않는 라이브러리는 추가할 수 없기 때문에 라이브러리가 해당 버전을 지원하는지 더블체크가 필요하다.

즉, 안정성이 필요하다면 라이브러리나 프레임워크가 해당 버전을 지원하는지 체크해서 v20을 선택하고
그게 아니라 빠른 속도나 새로운 버전의 속도, 편의성을 느끼고 싶다면 v22를 선택하면 될 것 같다.
