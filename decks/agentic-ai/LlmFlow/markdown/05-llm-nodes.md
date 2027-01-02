# 5. LLM 노드 입문

n8n에서 워크플로우에 지능을 더하는 단계.

* 노드를 잇는 것만으로 LLM을 호출한다 🤖
* 클라우드 모델과 로컬 모델 둘 다 다룬다
* 프롬프트 설계 → 비용 → 검증까지 한 흐름으로

> 이번 챕터의 목표: "코드 없이 LLM을 워크플로우에 끼워 넣기"

---

## n8n의 AI 능력, 한눈에

n8n은 LangChain 기반 AI 노드를 제공한다.

::: points
* 워크플로우 중간에 LLM 호출을 끼워 넣는다
* 데이터가 노드를 따라 흐르듯, LLM 응답도 다음 노드로 흐른다
* 별도 코딩 없이 노드 연결만으로 구성
:::

::: answer
LLM은 "또 하나의 노드"일 뿐 — 두려워할 필요 없다.
:::

---

## AI 노드 구조 (mermaid)

```mermaid
flowchart LR
    A[입력 데이터] --> B[Basic LLM Chain]
    M[Chat Model<br/>OpenAI/Claude/Ollama] -.연결.-> B
    B --> C[LLM 응답]
    C --> D[다음 노드]
```

::: points
* Chat Model 노드를 Chain/Agent에 **하위 연결**
* Chain/Agent가 본체, Chat Model은 "엔진"
:::

---

## AI 노드 분류

| 노드            | 역할                          |
| :-------------- | :---------------------------- |
| Chat Model      | LLM 엔진 (모델 선택·인증)     |
| Basic LLM Chain | 프롬프트 1회 호출 → 응답      |
| AI Agent        | 도구 호출·다단계 추론         |
| Embeddings      | 텍스트 → 벡터 변환            |
| Vector Store    | 벡터 저장·검색                |

::: answer
이번 챕터는 Chat Model + Basic LLM Chain에 집중.
:::

---

## Chat Model 노드란

LLM 엔진을 고르고 인증하는 노드.

::: points
* 단독으로는 동작하지 않음 (Chain/Agent에 연결)
* 모델 종류·파라미터(temperature 등) 설정
* Credential로 API 키 참조
:::

```mermaid
flowchart LR
    K[(Credential<br/>API Key)] --> CM[Chat Model]
    CM --> CH[LLM Chain / Agent]
```

---

## 모델 3종 비교

| 항목      | OpenAI        | Anthropic(Claude) | Ollama(로컬)   |
| :-------- | :------------ | :---------------- | :------------- |
| 실행 위치 | 클라우드      | 클라우드          | 내 PC          |
| 비용      | 유료(토큰)    | 유료(토큰)        | 무료           |
| 폐쇄망    | ❌            | ❌                | ✅             |
| 설치      | API 키만      | API 키만          | Ollama 설치    |
| 강점      | 범용·생태계   | 긴 문맥·추론      | 무료·프라이버시 |

::: answer
외부 전송 불가 데이터는 Ollama, 품질 우선은 클라우드.
:::

---

## Credential 등록 — 개념

API 키는 노드에 직접 쓰지 않고 **Credential**로 저장.

::: points
* 한 번 등록 → 여러 노드가 재사용
* 키가 워크플로우 JSON에 노출되지 않음 ✅
* 키 교체 시 Credential 한 곳만 수정
:::

::: answer
Credential = "노드가 참조하는 금고".
:::

---

## 🖥️ 시연 — OpenAI Credential 등록

OpenAI API 키를 n8n에 등록하는 단계.

* OpenAI 대시보드에서 API 키 발급 (sk-...)
* n8n 좌측 메뉴 → **Credentials** → **Add Credential**
* "OpenAI" 검색 → 선택
* `API Key` 칸에 키 붙여넣기
* **Save** → 연결 테스트 ✅
* 이후 Chat Model 노드에서 드롭다운으로 선택

---

## 🖥️ 시연 — Anthropic Credential 등록

Claude를 쓰기 위한 키 등록.

::: points
* console.anthropic.com → API Keys → 발급
* Credentials → Add → "Anthropic" 선택
* `API Key` 입력 → Save
* Chat Model 노드 → 모델 = `Anthropic Chat Model`
* Credential 드롭다운에서 방금 등록한 항목 선택
:::

> OpenAI와 절차는 동일 — 제공사만 다를 뿐.

---

## Basic LLM Chain 노드

프롬프트를 보내고 응답을 받는 가장 단순한 LLM 노드.

::: points
* 입력: 프롬프트 텍스트
* 하위 연결: Chat Model (엔진)
* 출력: `text` 필드에 LLM 응답
:::

```mermaid
flowchart LR
    IN[입력 item] --> LC[Basic LLM Chain]
    CM[Chat Model] -.엔진.-> LC
    LC --> OUT[output.text]
```

---

## 시스템 vs 유저 프롬프트

LLM에 주는 지시는 두 갈래로 나뉜다.

::: points
* **시스템 프롬프트**: 역할·규칙·말투 ("너는 요약 전문가다")
* **유저 프롬프트**: 이번에 처리할 실제 내용
:::

| 구분   | 역할        | 예시                    |
| :----- | :---------- | :---------------------- |
| System | 지속 지시   | "한국어로 3줄 요약"     |
| User   | 매 요청 입력 | "{{ 기사 본문 }}"       |

::: answer
시스템 = 캐릭터 설정, 유저 = 대사.
:::

---

## 프롬프트에 앞 노드 데이터 끼우기

표현식으로 이전 노드 값을 프롬프트에 삽입.

::: points
* `{{ $json.field }}` — 현재 item의 필드
* `{{ $node["HTTP Request"].json.body }}` — 특정 노드 값
* 프롬프트 칸에 텍스트 + 표현식 혼합
:::

```text
다음 글을 3줄로 요약해줘:

{{ $json.content }}
```

::: answer
정적 텍스트 + 동적 데이터 = 재사용 가능한 프롬프트.
:::

---

## 표현식 동작 흐름 (mermaid)

```mermaid
flowchart LR
    A[Set 노드<br/>content=본문] --> B[LLM Chain]
    B -->|"{{ $json.content }}"| C[프롬프트 완성]
    C --> D[LLM 호출]
    D --> E[output.text]
```

::: points
* 앞 노드의 필드가 프롬프트에 자동 주입
* item마다 다른 내용으로 반복 호출
:::

---

## 출력 파싱 — Structured Output

LLM 응답을 정해진 JSON 형태로 받기.

::: points
* 기본 출력은 자유 텍스트 (`output.text`)
* **Structured Output Parser** 연결 → JSON 강제
* 필드 스키마 지정 → 다음 노드가 바로 사용
:::

```json
{ "title": "...", "summary": "...", "score": 8 }
```

::: answer
뒤 노드(Sheets/Slack)에 넣으려면 구조화 출력이 편하다.
:::

---

## 토큰과 비용 — 개념

LLM은 **토큰** 단위로 과금된다.

::: points
* 토큰 ≈ 단어 조각 (한글은 글자당 더 많은 토큰)
* **입력(프롬프트) + 출력(응답)** 모두 과금
* 긴 프롬프트·긴 응답 = 더 많은 비용
:::

::: answer
토큰 = LLM의 "전기 요금 계량기".
:::

---

## 모델별 비용 감각 (대략)

| 모델 등급        | 입력 비용 | 출력 비용 | 용도            |
| :--------------- | :-------- | :-------- | :-------------- |
| 소형(mini/haiku) | 매우 낮음 | 낮음      | 대량·단순 작업  |
| 중형             | 보통      | 보통      | 일반 업무       |
| 대형(opus 등)    | 높음      | 높음      | 고난도 추론     |
| 로컬(Ollama)     | 0         | 0         | 무료·폐쇄망     |

::: answer
정확한 단가는 변동 — "출력이 입력보다 비싸다"만 기억.
:::

---

## 비용 줄이기 팁

작은 습관이 요금을 크게 줄인다.

::: points
* 쉬운 작업엔 **소형 모델** 우선
* 프롬프트에서 불필요한 문장 제거
* 출력 길이 제한 (max tokens·"3줄로")
* 같은 입력 반복 호출 방지 (캐싱·필터)
* 개발·테스트는 로컬 Ollama로
:::

> 모델 선택 + 프롬프트 다이어트 = 비용 절감의 핵심.

---

## 로컬 Ollama 노드

내 PC에서 무료로 LLM 실행.

::: points
* Ollama 설치 → 모델 다운로드
* `ollama pull llama3` 로 모델 준비
* n8n Ollama Chat Model 노드 사용
* Base URL: `http://localhost:11434`
* 데이터가 외부로 나가지 않음 🔒
:::

> 인터넷 없이, 비용 없이, 폐쇄망에서 동작.

---

## Ollama vs 클라우드 트레이드오프

| 항목     | Ollama(로컬)     | 클라우드 모델     |
| :------- | :--------------- | :---------------- |
| 비용     | 무료             | 토큰당 과금       |
| 품질     | 모델·PC 사양 의존 | 일반적으로 높음   |
| 속도     | PC 성능 좌우     | 안정적·빠름       |
| 프라이버시 | 완전 로컬 ✅    | 외부 전송         |
| 설치     | 다운로드 필요    | 키만 등록         |

::: answer
민감 데이터·연습 = Ollama, 품질·대용량 = 클라우드.
:::

---

## 🖥️ 시연 — 텍스트 → LLM 요약

긴 글을 3줄로 요약하는 워크플로우.

* **Manual Trigger** 추가
* **Edit Fields(Set)** 로 `content`에 본문 입력
* **Basic LLM Chain** 추가 → Chat Model(OpenAI) 연결
* 시스템 프롬프트: "한국어로 핵심만 3줄 요약"
* 유저 프롬프트: `{{ $json.content }}`
* **Execute** → 출력 `text`에 요약 확인 ✅

---

## 🖥️ 시연 — 결과 확인하기

요약 결과를 점검하는 단계.

::: points
* 노드 출력 패널에서 `output.text` 열기
* 입력 본문과 비교 → 핵심 누락 여부 확인
* temperature를 0으로 낮춰 재실행 → 일관성 비교
* 모델을 소형으로 바꿔 속도·비용 차이 체감
:::

::: answer
같은 입력, 다른 설정 = LLM 감 잡기 좋은 실험.
:::

---

## 🙋 실습 — 프롬프트 바꿔 출력 비교

같은 글, 프롬프트만 바꿔 결과를 비교한다.

::: points
* **단계**
    - 시연 워크플로우 복제
    - 프롬프트 A: "3줄 요약"
    - 프롬프트 B: "초등학생도 알게 쉽게 요약"
    - 프롬프트 C: "핵심 키워드 5개만"
* **시간**: 15분
* **완료조건**: 세 출력의 차이를 한 줄로 정리
:::

---

## 🙋 실습 — 모델 바꿔 보기 (계속)

엔진을 교체하며 차이를 체감한다.

::: points
* **단계**
    - Chat Model을 OpenAI → Ollama로 교체
    - 같은 프롬프트로 실행
    - 응답 품질·속도·비용을 표로 비교
* **시간**: 10분
* **완료조건**: "이 작업엔 어느 모델" 결론 1줄
:::

---

## ⚠️ 환각과 검증

LLM은 그럴듯한 거짓을 만든다 (환각).

::: points
* 사실처럼 보여도 틀릴 수 있음 ❌
* 숫자·고유명사·날짜는 특히 의심
* 출처 없는 단정은 신뢰 금지
* 중요 결과는 사람·규칙 노드로 재검증
:::

::: answer
"LLM은 자신감 있게 틀린다" — 항상 검증 단계를 둔다.
:::

---

## 검증을 워크플로우에 (mermaid)

```mermaid
flowchart LR
    A[LLM 응답] --> B{IF<br/>형식·범위 검사}
    B -->|통과| C[다음 노드]
    B -->|실패| D[재요청 / 사람 확인]
```

::: points
* IF·Filter 노드로 형식·값 범위 검사
* 실패 시 재호출 또는 사람 검토 경로로
:::

::: answer
자동화일수록 "검증 게이트"가 필수.
:::

---

## 정리 — LLM 노드 핵심

이번 챕터의 요점.

* Chat Model = 엔진, Chain/Agent = 본체
* API 키는 **Credential**로 안전하게
* 프롬프트 = 시스템(역할) + 유저(내용) + 표현식
* 토큰 = 입력+출력 과금, 모델·프롬프트로 절감
* 로컬 Ollama로 무료·폐쇄망 실험
* 환각 대비 **검증 게이트** 필수

> 다음 챕터: 이 LLM 노드로 진짜 서비스를 만든다.