# 9. Webhook과 챗봇

---

## 이 챕터에서 배우는 것

* 🌐 Webhook 트리거 — 외부에서 n8n을 호출
* 🤖 Chat Trigger — n8n 내장 챗 UI
* 🧱 챗봇 골격: 입력 → AI Agent → 응답
* 🧠 대화 메모리로 맥락 유지
* 🎭 시스템 프롬프트로 봇 페르소나
* 🛡️ 입력 검증·보안·에러 처리
* 🙋 나만의 FAQ 챗봇 실습

---

## Webhook이란?

::: points
* 외부 시스템이 n8n으로 **HTTP 요청**을 보내는 입구
* "이벤트가 생기면 → n8n을 호출"
:::

::: answer
폴링(주기적으로 묻기)의 반대. 일이 생긴 쪽이 먼저 알려줌.
:::

::: points
* 예: 폼 제출, 결제 완료, 챗 메시지, 외부 앱 알림
:::

---

## Webhook 흐름 한눈에

```mermaid
flowchart LR
    A[외부 시스템] -->|HTTP POST| B[⚡ Webhook 노드]
    B --> C[처리: AI / Set / IF]
    C --> D[Respond to Webhook]
    D -->|응답 반환| A
```

::: points
* 외부가 호출 → Webhook이 받음 → 처리 → 응답을 돌려줌
:::

---

## Webhook 노드 기본

::: points
* **HTTP Method**: GET / POST 선택
* **Path**: URL 끝부분 경로 (예: `my-bot`)
* 받은 데이터는 `{{ $json.body }}` 로 접근
* 쿼리 파라미터는 `{{ $json.query }}`
:::

::: answer
한 워크플로우에 Webhook 트리거는 1개.
:::

---

## 테스트 URL vs 프로덕션 URL

| 구분 | 테스트 URL | 프로덕션 URL |
| :--------- | :--------------------- | :------------------- |
| 활성 조건 | "Listen" 클릭 중에만 | 워크플로우 Active 시 |
| 용도 | 개발·디버깅 | 실제 운영 |
| 데이터 확인 | 에디터에 즉시 표시 | 실행 로그에 기록 |
| 경로 | `/webhook-test/...` | `/webhook/...` |

::: answer
개발은 테스트 URL, 배포 후엔 반드시 Active + 프로덕션 URL.
:::

---

## Respond to Webhook 노드

::: points
* 기본 Webhook은 "받았음"만 자동 응답
* **원하는 데이터를 돌려주려면 이 노드 필수**
* Webhook 노드 옵션에서 `Respond = Using Respond to Webhook Node` 설정
* 반환 형식: JSON / Text / 첫 번째 들어온 항목
:::

::: answer
챗봇 응답을 호출자에게 보내려면 반드시 이 노드로 마무리.
:::

---

## 🖥️ 시연 — curl로 Webhook 테스트

::: points
* Webhook 노드 추가 → Path = `hello` 입력
* 상단 **Listen for Test Event** 클릭
* 터미널에서 호출:
:::

```bash
curl -X POST http://localhost:5678/webhook-test/hello \
  -H "Content-Type: application/json" \
  -d '{"name":"남중구"}'
```

::: points
* 에디터에 들어온 데이터(`body.name`) 확인 ✅
:::

---

## curl 핵심 옵션

::: points
* `-X POST` : 요청 방식 지정
* `-H "Content-Type: application/json"` : 본문이 JSON임을 알림
* `-d '{...}'` : 보낼 본문 데이터
* 응답이 안 오면 → Listen 중인지, Path 오타인지 확인
:::

::: answer
curl = 코드 없이 API를 두드려 보는 가장 빠른 도구.
:::

---

## Chat Trigger 노드

::: points
* n8n에 **내장 챗 UI**를 띄워주는 트리거
* Webhook을 직접 만들지 않아도 대화창 제공
* 입력 메시지는 `{{ $json.chatInput }}` 로 전달
* 챗봇 프로토타이핑에 최적
:::

::: answer
"외부 연동 전, 먼저 내장 챗으로 봇을 완성하자."
:::

---

## 챗봇 골격 3단계

```mermaid
flowchart LR
    A[🗨️ Chat Trigger] --> B[🤖 AI Agent / LLM Chain]
    B --> C[💬 응답 반환]
```

::: points
* 입력을 받고 → LLM이 답을 만들고 → 사용자에게 보여줌
* 가장 단순한 챗봇은 이 3개 노드면 충분
:::

---

## AI Agent vs LLM Chain

| 구분 | Basic LLM Chain | AI Agent |
| :------- | :----------------- | :--------------------- |
| 역할 | 단일 질문→답변 | 다단계 추론·도구 호출 |
| 메모리 | 옵션 연결 | 옵션 연결 |
| 도구 | 없음 | HTTP/Code/서브워크플로 |
| 용도 | 단순 FAQ·요약 | 복잡 작업·검색 봇 |

::: answer
단순 응답이면 LLM Chain, 도구가 필요하면 AI Agent.
:::

---

## 챗봇에 LLM 연결

::: points
* AI Agent / LLM Chain 노드에 **Chat Model** 연결
* 선택지: 🤖 OpenAI · Anthropic(Claude) · Ollama(로컬)
* 폐쇄망·무료가 필요하면 Ollama
* Credentials에 API 키 저장 후 노드가 참조
:::

::: answer
모델은 부품. 언제든 교체 가능.
:::

---

## 시스템 프롬프트로 페르소나

::: points
* **시스템 프롬프트** = 봇의 성격·역할·말투 규정
* AI Agent의 System Message에 작성
:::

```
당신은 핀프라 교육 안내 챗봇입니다.
- 친절하고 간결하게 한국어로 답합니다.
- 모르는 건 솔직히 모른다고 말합니다.
- 강의·일정 외 질문은 정중히 거절합니다.
```

::: answer
같은 모델도 시스템 프롬프트로 전혀 다른 봇이 된다.
:::

---

## 대화 메모리란?

::: points
* LLM은 기본적으로 **이전 대화를 기억 못 함**
* 매 요청이 독립적 → "아까 그거"가 안 통함
* **Memory 노드**가 대화 기록을 모델에 다시 넣어줌
:::

::: answer
메모리 없는 챗봇 = 매번 처음 보는 사람.
:::

---

## Memory 노드 연결

::: points
* AI Agent의 **Memory** 입력에 연결
* 종류: Window Buffer(최근 N개), Simple 등
* **Session Key**로 사용자별 대화 분리
* 너무 길면 토큰↑·비용↑ → 적정 길이 유지
:::

```mermaid
flowchart LR
    A[Chat Trigger] --> B[AI Agent]
    M[🧠 Window Buffer Memory] --> B
    B --> C[응답]
```

---

## 멀티턴 대화 흐름

```mermaid
sequenceDiagram
    participant U as 사용자
    participant C as Chat Trigger
    participant A as AI Agent
    participant M as Memory
    U->>C: "환불 규정 알려줘"
    C->>A: chatInput
    A->>M: 이전 대화 조회
    M-->>A: (비어 있음)
    A-->>U: 환불 규정 안내
    U->>C: "그럼 7일 지나면?"
    C->>A: chatInput
    A->>M: 이전 대화 조회
    M-->>A: "환불 규정" 맥락
    A-->>U: 맥락 반영 답변
```

---

## 🖥️ 시연 — 내장 챗봇과 대화

::: points
* Chat Trigger → AI Agent(Chat Model + Memory) 연결
* System Message에 페르소나 입력
* 우하단 **Chat** 버튼 클릭 → 대화창 열기
* "안녕" 입력 → 봇 인사 확인 ✅
* "방금 내가 뭐라고 했지?" → 메모리 동작 확인 ✅
:::

---

## 입력 검증과 기본 가드

::: points
* 빈 메시지·과도하게 긴 입력 차단
* **IF 노드**로 분기: 유효하면 LLM, 아니면 안내 메시지
* 욕설·금지어 필터 (Filter / Code 노드)
* 길이 제한으로 토큰 폭주 방지
:::

::: answer
사용자가 보내는 건 전부 의심한다 — 검증은 맨 앞에서.
:::

---

## 입력 검증 흐름

```mermaid
flowchart TD
    A[Chat Trigger] --> B{IF: 메시지 유효?}
    B -->|✅ 예| C[AI Agent]
    B -->|❌ 아니오| D[안내 메시지 반환]
    C --> E[응답]
```

::: points
* 잘못된 입력을 LLM에 보내기 전에 걸러냄
* 비용·오류 둘 다 줄임
:::

---

## 에러·타임아웃 처리

::: points
* LLM 응답 지연·실패 가능 → 대비 필수
* 노드 설정: **Retry On Fail**, **Max Tries**
* **Continue On Fail**로 흐름 중단 방지
* 실패 시 대체 메시지: "잠시 후 다시 시도해 주세요"
:::

::: answer
실패는 정상의 일부. 사용자에게 친절한 fallback을 준비.
:::

---

## Slack / Telegram 봇으로 확장

::: points
* 골격은 그대로, **트리거만 교체**
* Chat Trigger → Slack Trigger / Telegram Trigger
* 응답: Slack / Telegram 메시지 전송 노드
* Credentials에 봇 토큰 저장
:::

```mermaid
flowchart LR
    A[📱 Telegram] --> B[Telegram Trigger]
    B --> C[AI Agent + Memory]
    C --> D[Telegram 메시지 전송]
    D --> A
```

---

## 메신저 봇 핵심 포인트

::: points
* 사용자별 **Session Key** = 채팅 ID로 설정
* 그래야 사람마다 대화 맥락이 분리됨
* 긴 응답은 메시지 분할 고려
* 입력은 텍스트뿐 아니라 첨부·명령어도 올 수 있음
:::

::: answer
내장 챗으로 검증 → 메신저로 배포. 순서가 핵심.
:::

---

## 보안 — 공개 Webhook 인증

::: points
* 프로덕션 Webhook URL은 **누구나 호출 가능**
* 무방비 = 스팸·악용·비용 폭탄 위험
* 인증 옵션:
    - Header Auth (비밀 헤더 키)
    - Basic Auth (ID/비밀번호)
    - 비밀 토큰을 Path·본문에 포함 후 IF로 검증
:::

::: answer
공개 엔드포인트는 반드시 잠그고 시작한다.
:::

---

## 보안 체크리스트

::: points
* ✅ 인증 설정 (Header / Basic Auth)
* ✅ 입력 검증 (길이·형식)
* ✅ Rate limit / 비용 상한 인지
* ✅ Credentials는 노드에 직접 적지 않고 저장소 참조
* ❌ API 키를 워크플로우 본문에 하드코딩
:::

::: answer
편의보다 안전 먼저. 키 유출은 되돌릴 수 없다.
:::

---

## 🙋 실습 — 나만의 FAQ 챗봇

::: points
* ⏱️ 시간: 25분
* 단계:
    - 1) Chat Trigger 추가
    - 2) AI Agent + Chat Model(원하는 모델) 연결
    - 3) System Message에 우리 회사/주제 FAQ 페르소나 작성
    - 4) Window Buffer Memory 연결
    - 5) IF로 빈 입력 가드 추가
    - 6) 내장 챗으로 3턴 이상 대화 테스트
:::

---

## 🙋 실습 — 완료 조건

::: points
* ✅ 챗 UI에서 정상 응답이 온다
* ✅ 멀티턴(이전 답을 기억) 동작 확인
* ✅ 빈 입력 시 안내 메시지가 나온다
* ✅ 페르소나(말투·역할)가 답변에 반영됨
* 💡 여유 있으면 Telegram 트리거로 교체 도전
:::

---

## 흔한 실수 체크

::: points
* ❌ 워크플로우 Active 안 함 → 프로덕션 URL 404
* ❌ Respond 노드 없음 → 호출자가 응답 못 받음
* ❌ Memory 미연결 → 매번 맥락 상실
* ❌ Session Key 고정 → 사용자 대화 뒤섞임
* ❌ 인증 없는 공개 Webhook → 악용 위험
:::

---

## 정리

* 🌐 Webhook = 외부가 n8n을 호출하는 입구 (테스트/프로덕션 URL 구분)
* 💬 Respond to Webhook으로 응답 반환
* 🤖 챗봇 골격 = 트리거 → AI Agent → 응답
* 🧠 Memory로 멀티턴, 시스템 프롬프트로 페르소나
* 🛡️ 입력 검증·에러 처리·Webhook 인증은 필수
* 📱 트리거만 바꾸면 Slack·Telegram으로 확장

> 다음 챕터: 지식 그래프와 위키로 똑똑하게 답하는 봇 🕸️