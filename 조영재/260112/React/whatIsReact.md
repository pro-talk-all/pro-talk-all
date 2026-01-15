# React란 무엇일까?

[React 자습서](https://ko.legacy.reactjs.org/tutorial/tutorial.html)

## React처럼 생각하기

컴포넌트라고 불리는 작은 단위들로 UI를 쪼갤 수 있다.

### 목업과 함께 시작하기

이미 디자이너에게 받은 JSON API가 있다고 상상해보자.
그 JSON API는 다음과 같은 데이터를 반환한다.

```JSON
[
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
]
```

목업은 다음과 같다.
![alt text](./src/mockup.png)

- FilterableProductTable (노란색): 전체를 감싸는 컨테이너.
- SearchBar (파란색): 사용자 입력(검색어, 체크박스) 담당.
- ProductTable (보라색): 데이터 리스트 표시 담당.
- ProductCategoryRow (녹색): 카테고리 헤더 ("Fruits", "Vegetables").
- ProductRow (빨간색): 개별 상품 행 ("Apple - $1").

리액트에서 UI를 구현할때는 보통 다음과 같은 5 step으로 진행한다.

### Step1 : UI를 계층적 컴포넌트로 쪼개기

**Design View**

- 디자이너가 Figma에서 박스를 치는 것과 똑같음.
- 단일 책임의 원칙(SRP)을 지켜야 함.
- 하나의 컴포넌트는 하나의 일만 책임지도록.

**Dev view**

- JSON 데이터 구조를 봄.
- 데이터 모델이 UI 구조와 자연스럽게 매핑 되는 경우가 많음.

### Step2 : 정적인 버전 만들기

아무런 상호작용 없이 오직 props만 사용해 데이터를 부모에서 자식으로 흘려보내 화면만 그림.

Vue와 비슷하지만 이 단계에서 React는 철저하게 단방향 데이터 흐름을 검증함.

### Step3 : 내 상태의 최소화된 표현 찾기

중복을 피하는 것이 핵심.

**State가 아닌 것**

1. 부모로부터 props로 전달되는 데이터
2. 시간이 지나도 변하지 않는 상수 데이터
3. 다른 State나 Props를 가지고 계산 가능함

- Vue: firstName, lastName을 data에 넣고 fullName을 computed로 만듭니다. (잘함)
- React 초심자: firstName, lastName, fullName 셋 다 useState로 만듭니다. (잘못됨) -> React에서도 fullName은 렌더링 중에 그냥 변수(const)로 계산해야 합니다. 이것이 "파생된 상태(Derived State)" 개념입니다.

### Step4 : 상태가 어디에 있어야 할지 찾기

1. 그 State를 렌더링 하는 모든 컴포넌트를 찾아라.
2. 그 컴포넌트들의 공통 부모를 찾아라.
3. State는 그 공통 부모에 있어야 함(Lifting State Up).

### Step5 : 역방향 데이터 흐름 추가하기

부모가 가진 State를 자식이 변경할 수 있도록 State를 변경하는 함수를 props로 내려줌.
