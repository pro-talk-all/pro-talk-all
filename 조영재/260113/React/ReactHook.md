# ReactHook이란?

React docs에 의하면 React Hook을 사용하면 다양한 기능을 함수 컴포넌트 안에서 사용할 수 있도록 만들어주는 것으로 설명했다.

그러면 이 React Hook이라는 것은 Vue의 무엇과 비슷한걸까 ?

Vue, 그것도 Vue3에서는 Composition API(script setup)이라는 것이 있었다. 이는 함수 컴포넌트와 비슷한 개념으로 vue2에서 존재했던 data, methods의 분할을 기능별로 묶는 개념이었다.

React Hook과 Vue Composition API에는 몇 가지 중요한 차이점이 존재하는데 아래와 같다.

## 1. **한 번 실행 vs 매번 실행**

Vue3에서는 컴포넌트가 처음 생성될 때 `setup()`또는 `<script setup>`이 실행되는데, 코드가 딱 한 번 실행된다.

React는 그와 다르게 State가 변경되면 함수(컴포넌트) 전체를 처음부터 끝까지 다시 실행한다.

대체 이게 무슨 소리일까? 이것을 비교해보려면 실제 코드를 비교해볼 필요가 있다.

우리는 그동안 Vue3에서 CompositionAPI를 사용할 때 다음과 같이 선언했다.

`const count = ref(0)`

이렇게 선언하면 상수인 count가 컴포넌트가 생성될때 딱 한 번 실행된다.

그리고 지속적으로 count

## 2.
