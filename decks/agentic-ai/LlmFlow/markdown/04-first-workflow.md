# 4. 첫 워크플로우 — 시연과 실습

---

## 이번 챕터에서 만들 것

::: points
* 노드 4개로 완성하는 첫 자동화 흐름
* 공개 API를 호출해 원하는 값만 뽑아내기
:::

::: answer
코드 한 줄 없이, 선으로 잇기만 한다.
:::

::: points
* 흐름: Manual 트리거 → HTTP 호출 → 필드 추출 → 결과 확인
* 끝나면 "n8n이 데이터를 다룬다"는 감을 잡는다 ✅
:::

---

## 전체 흐름 한눈에 보기

```mermaid
flowchart LR
    A["▶️ Manual Trigger\n실행 버튼"] --> B["🌐 HTTP Request\n공개 API GET"]
    B --> C["✂️ Edit Fields\n필요 값만 추출"]
    C --> D["✅ 결과 확인\n출력 패널"]
```

::: points
* 왼쪽에서 오른쪽으로 데이터가 흐른다
* 각 노드는 앞 노드의 출력(items)을 입력으로 받는다
:::

---

## 오늘 호출할 API

* 무료·인증 불필요한 공개 JSON API 사용
* 예: `https://jsonplaceholder.typicode.com/users`
* GET 요청 → 사용자 목록 JSON 배열 반환

| 항목      | 값                                          |
| :-------- | :------------------------------------------ |
| 메서드    | GET                                         |
| URL       | https://jsonplaceholder.typicode.com/users  |
| 인증      | 불필요                                      |
| 응답 형식 | JSON 배열 (items)                           |

> 인증 없는 API로 시작 → 처음엔 Credentials 고민 0

---

## 🖥️ 시연 — 새 워크플로우 만들기

* 좌측 상단 **+ New Workflow** 클릭
* 빈 캔버스 등장 확인
* 가운데 **첫 단계 추가(+)** 버튼 클릭
* 검색창에 `Manual` 입력
* **Manual Trigger** 선택 → 캔버스에 트리거 노드 배치
* 우상단 워크플로우 이름을 `first-flow`로 변경

> 트리거가 없으면 워크플로우는 실행할 수 없다 ⚡

---

## 🖥️ 시연 — HTTP Request 노드 추가

::: points
* 트리거 노드 오른쪽 **+** 클릭
* 검색창에 `HTTP` 입력 → **HTTP Request** 선택
* 노드가 트리거 뒤에 자동 연결됨 (선 생성 확인)
* 더블클릭하여 설정 패널 열기
:::

::: answer
노드를 잇는 선 = 데이터가 지나가는 길
:::

---

## 🖥️ 시연 — HTTP Request GET 설정

::: points
* **Method**: `GET` 선택
* **URL**: `https://jsonplaceholder.typicode.com/users` 입력
* **Authentication**: `None` 유지
* 나머지 옵션은 기본값 그대로
* 우상단 **Execute step** 클릭 → 이 노드만 실행
:::

::: answer
한 노드씩 실행해보며 결과를 즉시 확인한다 💡
:::

---

## 응답 JSON 구조 보기

::: points
* 실행 후 우측 **OUTPUT 패널**에 결과 표시
* 보기 모드: **Table / JSON / Schema** 전환 가능
* 응답은 사용자 객체 10개의 배열(items)
:::

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "email": "Sincere@april.biz",
  "company": { "name": "Romaguera-Crona" }
}
```

::: points
* 한 객체 = 한 item, 필드가 곧 데이터 열
:::

---

## 🖥️ 시연 — Edit Fields 노드 추가

::: points
* HTTP Request 노드 오른쪽 **+** 클릭
* 검색창에 `Edit Fields` 입력 → 선택 (구 이름 Set)
* 노드 더블클릭하여 설정 열기
* **Mode**: `Manual Mapping` 선택
* **Keep Only Set** 옵션을 켜서 지정한 값만 남길 준비
:::

::: answer
Edit Fields = 데이터를 깎고 다듬는 끌
:::

---

## 🖥️ 시연 — 필요한 값만 남기기

* **Add Field** 클릭으로 출력 필드 추가
* 필드명 `name`, 값에 `{{ $json.name }}` 입력
* 필드명 `email`, 값에 `{{ $json.email }}` 입력
* 필드명 `company`, 값에 `{{ $json.company.name }}` 입력
* **Keep Only Set** ON → 나머지 필드 제거 확인

| 출력 필드 | 표현식                       |
| :-------- | :--------------------------- |
| name      | `{{ $json.name }}`           |
| email     | `{{ $json.email }}`          |
| company   | `{{ $json.company.name }}`   |

---

## 표현식으로 값 가공하기

::: points
* 표현식은 `{{ }}` 안에 작성
* 현재 item 접근: `{{ $json.필드 }}`
* 중첩 객체 접근: `{{ $json.company.name }}`
* 가공도 가능: `{{ $json.name.toUpperCase() }}`
* 다른 노드 참조: `{{ $node["HTTP Request"].json }}`
:::

::: answer
표현식 = 데이터를 그 자리에서 변형하는 작은 식 💡
:::

---

## 🖥️ 시연 — 전체 실행과 로그 확인

::: points
* 캔버스 하단 **Execute Workflow** 클릭
* 노드마다 **초록 체크(✅)** 와 처리 item 수 표시
* 마지막 노드 OUTPUT에서 `name/email/company` 3필드만 확인
* 실패 시 노드에 **빨강 표시(❌)** → 클릭하면 에러 메시지
* 좌측 **Executions** 탭에서 실행 이력 조회
:::

::: answer
색으로 성공·실패를 한눈에 읽는다
:::

---

## 데이터가 흐르는 순서 정리

```mermaid
sequenceDiagram
    participant M as ▶️ Manual
    participant H as 🌐 HTTP Request
    participant E as ✂️ Edit Fields
    M->>H: 실행 신호 전달
    H->>H: GET 요청 → JSON 배열 수신
    H->>E: items(사용자 10개) 전달
    E->>E: name/email/company만 남김
    E-->>M: 정제된 결과 출력
```

::: points
* 각 단계의 출력이 다음 단계의 입력이 된다
:::

---

## 🙋 실습 — 같은 흐름 직접 만들기

::: points
* **시간**: 15분
* **목표**: Manual → HTTP → Edit Fields → 결과 4노드 완성
* 단계
    - 새 워크플로우 생성 + Manual Trigger 추가
    - HTTP Request로 `.../users` GET 호출
    - Edit Fields로 `name`, `email` 2개만 남기기
    - 전체 실행하여 OUTPUT 확인
* **완료조건**: 최종 출력에 지정한 필드만, item 10개 표시 ✅
:::

---

## 🙋 실습 — 한 걸음 더 (선택)

::: points
* **시간**: 5분
* URL을 `.../posts` 로 바꿔 게시글 데이터 호출
* `title`, `body` 필드만 남겨보기
* 표현식으로 `title` 대문자 변환 시도: `{{ $json.title.toUpperCase() }}`
* **완료조건**: 다른 API로도 같은 패턴이 동작함을 확인 ✅
:::

---

## ❌ 자주 하는 실수 · 디버깅 팁

| 증상              | 원인                       | 해결                                  |
| :---------------- | :------------------------- | :------------------------------------ |
| 출력이 비어 있음  | 표현식 필드명 오타         | `$json.` 뒤 실제 키 확인              |
| 인증 오류(401)    | 인증 필요한 API 사용       | 인증 불필요 API로 교체                |
| 값이 `undefined`  | 중첩 경로 누락             | `company` → `company.name`            |
| 모든 필드가 남음  | Keep Only Set 꺼짐         | 옵션 ON 확인                          |

::: points
* 노드 하나씩 **Execute step**으로 끊어 실행하면 원인 추적 쉬움 💡
:::

---

## 정리

::: points
* Manual → HTTP → Edit Fields → 결과, 4노드로 첫 흐름 완성
* 노드 간 데이터는 **items(JSON 배열)** 로 흐른다
* `{{ $json.필드 }}` 표현식으로 원하는 값만 추출·가공
* 한 노드씩 실행하며 OUTPUT으로 결과를 검증
:::

> 선으로 잇기만 했는데, 이미 자동화가 돌아간다 ✅

> 다음 챕터: LLM 노드를 붙여 "생각하는" 워크플로우로 🤖