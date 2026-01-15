# Observer Pattern

**GoF(Gang of Four)** 디자인 패턴 중 **행위(Behavioral)** 패턴에 속한다.
복잡한 정의보다는 **구독(Subscription)**과 **알림(Notification)** 시스템으로 이해하면 쉽다.

## 1. 개념 (Concept)

### 옵저버(Observer)란?

스타크래프트의 옵저버(Observer)를 떠올릴 수 있다. 투명 상태로 맵을 관찰하는 유닛이다.
하지만 디자인 패턴에서의 옵저버는 **"상태 변화를 감시하는 구독자"**에 가깝다.

한 객체(**Subject**)의 상태가 바뀌면, 그 객체에 의존하는 다른 객체들(**Observers**)에게 자동으로 알림이 가고 내용이 갱신되는 **1:N 의존성**을 가진다.

### 핵심 역할

1. **Subject (주제 / 발행자)**

   - 관찰 대상이다.
   - `Observer`들을 등록(Register/Subscribe)하거나 해지(Remove/Unsubscribe)하는 관리 기능을 가진다.
   - 상태가 변하면 등록된 `Observer`들에게 "나 변했어!"라고 알림(`notifyObservers`)을 보낸다.

2. **Observer (관찰자 / 구독자)**
   - `Subject`의 변화를 감지하는 존재들이다.
   - 알림을 받았을 때 수행할 행동(`update`)을 정의한다.

---

## 2. 구현 예제 (Java)

유튜브 채널(**Subject**)과 구독자(**Observer**) 관계를 코드로 구현해보자.

### 1) 인터페이스 정의

먼저 `Subject`와 `Observer`가 가져야 할 기본 동작을 정의한다.

```java
// 1. 관찰자(구독자) 인터페이스: 알림을 받는 기능 필수
interface Observer {
    void update(String message);
}

// 2. 주제(유튜버) 인터페이스: 구독/취소/알림 기능 필수
interface Subject {
    void registerObserver(Observer o); // 구독
    void removeObserver(Observer o);   // 구독 취소
    void notifyObservers();            // 알림 발송
}
```

### 2) 구현체 작성

```java
import java.util.ArrayList;
import java.util.List;

// 3. 실제 유튜버 (Subject 구현)
class YouTuber implements Subject {
    private List<Observer> subscribers = new ArrayList<>();
    private String newVideo;

    @Override
    public void registerObserver(Observer o) {
        subscribers.add(o);
    }

    @Override
    public void removeObserver(Observer o) {
        subscribers.remove(o);
    }

    @Override
    public void notifyObservers() {
        // 등록된 모든 구독자에게 알림 발송(update 호출)
        for (Observer subscriber : subscribers) {
            subscriber.update(newVideo);
        }
    }

    // 영상 업로드 (상태 변경 발생!)
    public void uploadVideo(String videoTitle) {
        this.newVideo = videoTitle;
        System.out.println("📹 유튜버: 새 영상 '" + videoTitle + "' 업로드 완료!");
        notifyObservers(); // "나 상태 변했어!"라고 알림
    }
}

// 4. 실제 구독자 (Observer 구현)
class Subscriber implements Observer {
    private String name;

    public Subscriber(String name) {
        this.name = name;
    }

    @Override
    public void update(String message) {
        System.out.println(" [" + name + "]님, 알림 도착: " + message);
    }
}
```

### 3) 실행 (Main)

```java
public class Main {
    public static void main(String[] args) {
        YouTuber myChannel = new YouTuber();

        Subscriber user1 = new Subscriber("철수");
        Subscriber user2 = new Subscriber("영희");

        // 1. 구독 신청
        myChannel.registerObserver(user1);
        myChannel.registerObserver(user2);

        // 2. 영상 업로드 -> 구독자들에게 자동 알림
        myChannel.uploadVideo("옵저버 패턴 완벽 정리");

        System.out.println("\n--- 영희 구독 취소 ---\n");
        myChannel.removeObserver(user2);

        // 3. 추가 영상 업로드 -> 철수에게만 알림
        myChannel.uploadVideo("다음편 예고");
    }
}
```

---

## 3. 그래서 언제/왜 쓰는가?

### 사용 이유

- **느슨한 결합 (Loose Coupling)**
  - `Subject`는 `Observer`가 누구인지, 구체적으로 뭘 하는 놈인지 알 필요가 없다. 그저 리스트에 있는 `update()`만 호출하면 된다.
  - 덕분에 `Subject` 코드를 건드리지 않고도 새로운 `Observer`를 언제든 추가/삭제할 수 있다.

### 활용 사례

- **이벤트 핸들링**: 버튼 클릭 시 연결된 여러 함수들이 실행될 때.
- **데이터 동기화 (Model-View)**: 데이터(Subject)가 변하면 이를 표시하는 UI 그래프, 텍스트(Observer)들이 동시에 업데이트되어야 할 때.
- **Pub/Sub 시스템**: 메세지 큐, 채팅방 등 변화를 전파해야 하는 모든 시스템.
