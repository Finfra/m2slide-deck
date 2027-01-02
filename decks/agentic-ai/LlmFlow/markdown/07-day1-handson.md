# 7. Day1 통합 실습·마무리

---

## 오늘의 목적지

::: points
* Day1에 배운 조각을 **하나의 흐름**으로 잇는다
* 만들 것: **텍스트 입력 → LLM 요약 → Slack 전송**
* 코드 한 줄 없이 노드만 연결
* 끝나면 "나도 LLM 서비스를 만들었다" ✅
:::

::: answer
조각(노드)을 선으로 잇는 순간, 자동화가 시작된다.
:::

---

## 전체 흐름 한눈에

```mermaid
flowchart LR
    A[⚡ Manual Trigger] --> B[Edit Fields<br/>원본 텍스트 입력]
    B --> C[🤖 Basic LLM Chain<br/>요약 프롬프트]
    C --> D[Edit Fields<br/>요약 결과 정리]
    D --> E[Slack<br/>메시지 전송]
```

::: points
* 입력 → 요약 → 정리 → 전송, 단 4단계
* 각 노드는 앞 노드의 결과(items)를 받아 처리
:::

---

## 데이터가 흐르는 모습

```mermaid
flowchart LR
    subgraph items 흐름
    A["{ text: 긴 원문 }"] --> B["{ text, summary }"]
    end
```

::: points
* 노드 사이를 흐르는 건 **JSON 배열(items)**
* 표현식으로 앞 결과 참조: `{{ $json.text }}`
* LLM 결과도 다음 노드의 입력이 된다
:::

::: answer
흐름을 이해하면, 어떤 노드든 끼워 넣을 수 있다.
:::

---

## 단계별 체크리스트 (1/2)

::: points
* ✅ **1. Manual Trigger** 추가 — 실행 버튼 역할
* ✅ **2. Edit Fields(Set)** 추가
    - 필드 `text`에 요약할 원문 붙여넣기
* ✅ **3. Basic LLM Chain** 추가
    - Chat Model: OpenAI / Anthropic / Ollama 중 택1
    - Credentials 연결 확인
:::

---

## 단계별 체크리스트 (2/2)

::: points
* ✅ **4. 프롬프트 작성** (Basic LLM Chain 안)
    - 시스템: "너는 요약 전문가다. 3문장 이내 한국어 요약."
    - 유저: `{{ $json.text }}`
* ✅ **5. Edit Fields** 로 결과 정리
    - 필드 `summary` = LLM 출력
* ✅ **6. Slack 노드** — 채널 선택 + 메시지에 `{{ $json.summary }}`
* ✅ **7. Execute Workflow** 눌러 끝까지 실행
:::

---

## 🖥️ 시연 — 프롬프트와 표현식 연결

::: points
* Basic LLM Chain 노드 더블클릭
* System Message 입력란에 요약 지시문 작성
* User Message 입력란 클릭 → 우측 변수 패널에서 `text` 드래그
* 자동으로 `{{ $json.text }}` 삽입 확인
* Slack 노드 Message 칸에도 `{{ $json.summary }}` 드래그
* 좌상단 **Execute Workflow** 클릭 → 초록 체크 확인
:::

---

## 🙋 실습 — 처음부터 끝까지 직접

::: points
* **목표**: 빈 워크플로우에서 4노드 요약봇 완성
* **단계**
    - 새 워크플로우 생성 → 위 7개 체크리스트 순서대로
    - 원문은 뉴스 기사 한 단락 붙여넣기
    - Slack 대신 채널 없으면 Edit Fields 결과로 확인 OK
* **시간**: 20분
* **완료조건**: 실행 시 Slack(또는 출력)에 **요약문 3문장**이 도착
:::

---

## 흔한 오류 디버깅

| 증상                       | 원인                         | 해결                                       |
| :------------------------- | :--------------------------- | :----------------------------------------- |
| ❌ 401 / 인증 실패         | Credentials 미연결·키 오타   | Chat Model에 올바른 API 키 재등록          |
| ❌ summary 빈 값           | 표현식 필드명 오타           | `{{ $json.text }}` 철자·노드명 확인        |
| ❌ Slack 전송 안 됨        | 채널 미선택·권한 부족        | 채널 재선택, Slack 앱 권한 확인            |
| ❌ 토큰 초과 오류          | 원문 너무 김                 | 입력 길이 축소 또는 모델 변경              |
| ❌ 노드 회색·실행 안 됨    | 앞 노드와 선 미연결          | 노드 사이 연결선 다시 잇기                 |

::: answer
오류 메시지는 적이 아니라 길잡이다.
:::

---

## 🙋 옆사람과 결과 비교

::: points
* **목표**: 같은 원문, 다른 모델·프롬프트의 차이 체감
* **단계**
    - 옆 사람과 동일 원문으로 실행한 요약문 교환
    - 길이·말투·핵심 포함 여부 비교
    - 프롬프트 한 줄 바꿔 재실행 → 결과 변화 관찰
* **시간**: 10분
* **완료조건**: "프롬프트가 결과를 바꾼다"를 직접 확인
:::

---

## Day1 핵심 요약

::: points
* 💡 **개념 4** — 워크플로우 / 노드 / 트리거 / 자동화
* 🐳 **환경** — 로컬 n8n(Docker), `localhost:5678`
* **노드** — Trigger · Core · App · AI/LangChain
* **데이터** — items(JSON 배열), 표현식 `{{ $json.x }}`, Credentials
* 🤖 **LLM** — OpenAI/Anthropic/Ollama, 프롬프트=시스템+유저, 토큰=비용
* **연동** — Slack 등 App 노드로 결과 내보내기
:::

---

## Day2 예고

```mermaid
flowchart TD
    A[💬 챗봇<br/>Chat Trigger·Webhook] --> B[🤖 AI Agent<br/>도구 호출·다단계 추론]
    C[🕸️ 지식 그래프·위키<br/>graphify + LLM Wiki] --> B
    B --> D[🪄 바이브코딩<br/>Claude로 코드 생성·이식]
    D --> E[미니 서비스 + 🐳 배포]
```

::: points
* 챗봇 만들기 → AI Agent로 진화
* graphify 지식 그래프를 데이터 소스로
* 노드로 부족한 부분은 Claude 코드로 보완
:::

---

## 🙋 Q&A · 정리

::: points
* 오늘 가장 어려웠던 노드는?
* 내 업무에 바로 붙일 수 있는 흐름은?
* 막힌 부분은 캡처해 두기 → Day2 보완
* 💡 핵심: **완벽보다 일단 흐르게 만들기**
:::

::: answer
Day1 완주 축하합니다. 내일은 "스스로 생각하는" 워크플로우로 갑니다. ✅
:::