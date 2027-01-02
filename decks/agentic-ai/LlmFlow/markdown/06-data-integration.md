# 6. 데이터 연동

---

## 이 챕터에서 배우는 것

* 워크플로우를 **바깥 세상**과 연결한다
* 앱 노드: Google Sheets, Slack, Notion, DB
* Credential = 인증정보를 한 번 등록, 여러 노드 재사용
* 표현식으로 앞 단계 값을 다음 노드에 매핑
* 🖥️ 시연: LLM 출력 → Google Sheets 적재
* 🙋 실습: 결과를 Slack/Sheets로 보내기

> n8n의 진짜 힘 = LLM 결과를 내가 쓰는 도구로 흘려보내기

---

## 입력 → 가공 → 출력의 큰 그림

```mermaid
flowchart LR
    A[입력<br/>Trigger·HTTP·앱 읽기] --> B[가공<br/>LLM·Code·Set·IF]
    B --> C[출력<br/>Sheets·Slack·Notion·DB]
    C --> D[(외부 시스템)]
```

::: points
* 모든 워크플로우는 이 3단계 구조로 이해
* 데이터 연동 = 입력·출력 양 끝을 앱 노드로 붙이기
:::

---

## 앱 노드란

::: points
* **외부 서비스**를 노드로 감싼 것
* 직접 API 안 짜도 클릭으로 연동
* 예: Google Sheets, Slack, Notion, Postgres, Gmail, Telegram
:::

| 구분  | 역할                       | 예                       |
| :---- | :------------------------- | :----------------------- |
| 입력  | 외부에서 데이터 읽기       | Sheets 읽기, DB 조회     |
| 출력  | 외부로 데이터 쓰기·알림    | Slack 전송, Notion 생성  |

---

## 앱 노드 공통 패턴 — Resource·Operation

::: points
* 거의 모든 앱 노드는 **2단 선택** 구조
* **Resource**: 무엇을 다룰지 (Sheet, Message, Page…)
* **Operation**: 그걸로 뭘 할지 (Read, Append, Send…)
:::

| 단계      | 의미              | 예 (Sheets)            |
| :-------- | :---------------- | :--------------------- |
| Resource  | 대상 객체         | Sheet / Spreadsheet    |
| Operation | 수행 동작         | Get / Append / Update  |
| 필드      | 동작에 필요한 값  | 시트ID, 범위, 값 매핑  |

> Resource·Operation만 익히면 처음 보는 앱 노드도 금방 적응

---

## Credential — 인증정보 한 번만 등록

::: points
* 앱마다 로그인·권한이 필요 → **Credential**로 분리 저장
* 노드는 "어떤 Credential 쓸지"만 선택
* 토큰·비밀번호는 노드 본문에 안 적음 (안전)
:::

```mermaid
flowchart LR
    C[(Credential<br/>Google OAuth)] --> N1[Sheets 읽기 노드]
    C --> N2[Sheets 쓰기 노드]
    C --> N3[Gmail 노드]
```

::: answer
한 번 만든 Credential은 여러 노드·워크플로우에서 재사용
:::

---

## Google Sheets 노드 — 개요

::: points
* 스프레드시트를 DB처럼 사용
* 읽기 / 추가(Append) / 업데이트 / 삭제 지원
* 도메인 전문가가 가장 자주 쓰는 출력처
:::

| Operation        | 하는 일                  |
| :--------------- | :----------------------- |
| Get Row(s)       | 행 읽어오기              |
| Append           | 맨 아래에 행 추가        |
| Update           | 특정 행 값 수정          |
| Append or Update | 있으면 수정, 없으면 추가 |

---

## 🖥️ 시연 — Google OAuth Credential 등록

* Sheets 노드 추가 → **Credential** → "Create New"
* Google "OAuth2" 선택
* "Sign in with Google" 클릭
* 구글 계정 로그인 → 권한 동의
* ✅ "Connected" 표시 확인
* 같은 Credential을 Gmail·Drive 노드에서도 재사용

> 클라우드 연동은 이 OAuth 동의 한 번이 핵심

---

## Google Sheets — 데이터 매핑

::: points
* Append 시 **시트 열 ↔ 입력 값** 연결
* 표현식으로 앞 노드 값 가져오기
* 예: `이름` 열 ← `{{ $json.name }}`
:::

```
열 매핑
  ┌ name   ← {{ $json.name }}
  ├ summary← {{ $json.summary }}
  └ date   ← {{ $now.toISO() }}
```

::: points
* 매핑 칸에 드래그&드롭으로도 입력 가능
* `$now` 같은 내장 변수로 타임스탬프 자동 기록
:::

---

## Slack 노드 — 메시지 전송

::: points
* 채널 또는 사용자(DM)에 메시지 발송
* 알림·결과 공유에 최적
* Credential: Slack OAuth 또는 Webhook
:::

| 항목      | 설명                        |
| :-------- | :-------------------------- |
| Resource  | Message                     |
| Operation | Send                        |
| Channel   | `#general`, 채널 ID         |
| Text      | `{{ $json.result }}` 등     |

---

## Slack — Webhook 방식 (간단 알림)

::: points
* Incoming Webhook URL 발급받아 사용
* OAuth 없이 한 채널로 빠르게 전송
* HTTP Request 노드 + Webhook URL로도 가능
:::

```mermaid
flowchart LR
    A[LLM 결과] --> B[Slack 노드]
    B -->|Webhook/OAuth| C[#알림 채널]
```

::: answer
가벼운 알림 = Webhook, 다채널·풍부한 기능 = OAuth
:::

---

## Notion 노드 — DB 페이지 생성

::: points
* Notion 데이터베이스에 페이지(행) 추가
* 회의록·리서치 결과 자동 정리에 유용
* Credential: Notion Integration Token + DB 공유
:::

| 단계      | 값                          |
| :-------- | :-------------------------- |
| Resource  | Database Page               |
| Operation | Create                      |
| Database  | 대상 Notion DB 선택         |
| Properties| 제목·태그·내용 ← 표현식 매핑 |

---

## 데이터베이스 노드 — Postgres / MySQL

* 사내 DB와 직접 연동 (조회·삽입·갱신)
* Credential: Host / Port / DB / User / Password
* SQL 직접 작성 또는 노드 UI로 구성

| Operation | 용도                |
| :-------- | :------------------ |
| Select    | 데이터 조회         |
| Insert    | 행 삽입             |
| Update    | 행 수정             |
| Execute   | 임의 SQL 실행       |

> 대량·정형 데이터는 시트보다 DB가 안정적

---

## 파일·바이너리 데이터 다루기

* n8n 데이터 = JSON + **binary** 두 갈래
* 첨부파일·이미지·PDF는 binary로 흐름
* 다운로드 → 가공 → 업로드 체인 구성

| 작업       | 노드 예                       |
| :--------- | :---------------------------- |
| 다운로드   | HTTP Request (Response: File) |
| 첨부 읽기  | Read/Write Files, Extract     |
| 업로드     | Sheets/Drive/Slack 첨부       |

* binary는 `$binary`로 접근, 노드 간 자동 전달

---

## 표현식으로 앞 단계 값 매핑

::: points
* 출력 노드의 핵심 = **앞 노드 값 가져오기**
* 바로 앞 노드: `{{ $json.field }}`
* 특정 노드 지목: `{{ $node["LLM"].json.output }}`
:::

```
{{ $json.title }}              직전 노드 필드
{{ $node["AI Agent"].json.text }}  이름으로 지목
{{ $now.toISO() }}             현재 시각
```

::: answer
매핑이 곧 연동 — 어떤 값을 어디로 보낼지 정하는 작업
:::

---

## 🖥️ 시연 — LLM 출력을 Google Sheets에 적재

::: points
* Manual Trigger → Basic LLM Chain (요약 생성)
* LLM 뒤에 **Google Sheets** 노드 연결
* Operation: **Append**
* 시트 열 매핑:
    - `input` ← `{{ $json.chatInput }}`
    - `summary` ← `{{ $json.text }}`
    - `time` ← `{{ $now.toISO() }}`
* "Execute Workflow" → 시트에 새 행 추가 확인 ✅
:::

---

## 🖥️ 시연 — 흐름 한눈에 보기

```mermaid
flowchart LR
    T[Manual Trigger] --> L[🤖 LLM Chain<br/>요약]
    L --> S[Google Sheets<br/>Append]
    S --> G[(스프레드시트<br/>새 행)]
```

::: points
* 입력 → LLM 가공 → 시트 출력의 완성형
* 같은 패턴으로 출력처만 Slack·Notion으로 교체 가능
:::

---

## 🙋 실습 — 결과를 Slack 또는 Sheets로

::: points
* **목표**: LLM 결과를 외부 도구로 내보내기
* **시간**: 15분
* **단계**:
    - Manual Trigger + LLM Chain으로 한 문장 생성
    - 출력 노드 선택 (Slack 전송 OR Sheets Append)
    - Credential 등록·연결
    - 표현식으로 LLM 출력값 매핑
    - 실행 → 외부에 도착 확인
* **완료조건**: Slack 메시지 도착 ✅ 또는 시트에 새 행 ✅
:::

---

## 권한·Credential 재사용 팁

::: points
* Credential은 **계정·서비스 단위**로 한 번만 등록
* 같은 서비스 노드는 드롭다운에서 재선택
* OAuth 만료 시 재인증만 하면 모든 노드 복구
* 💡 최소 권한 원칙: 필요한 스코프만 동의
:::

::: answer
자격증명을 분리·재사용하면 안전하고 관리가 쉬움
:::

---

## 정리 — 데이터 연동 핵심

::: points
* 모든 워크플로우 = **입력 → 가공 → 출력**
* 앱 노드는 **Resource·Operation** 2단 선택
* **Credential** 한 번 등록 → 여러 노드 재사용
* **표현식**으로 앞 단계 값을 출력에 매핑
* Sheets·Slack·Notion·DB로 결과를 흘려보낸다
:::

::: answer
이제 LLM 결과가 화면 밖 진짜 도구로 나간다 ⚡
:::