# 14. 운영·배포

---

## 운영의 의미 — "한 번 만든 워크플로우를 계속 돌게"

::: points
* 만드는 것과 **운영하는 것**은 다름
* 운영 = 자동으로 돈다 + 실패해도 알아챈다 + 안전하다
:::

::: answer
💡 운영의 3축: ⚡자동 실행 · 🔔실패 감지 · 🔒보안
:::

::: points
* 이 챕터에서 다룰 것
    - 활성화·스케줄 (자동 실행)
    - 에러 처리·알림·로그 (실패 감지)
    - Credential·환경 분리·내보내기 (안전·이식)
:::

---

## 워크플로우 활성화 (Active)

::: points
* 우상단 토글을 **Active** 로 켜야 프로덕션 트리거 동작
* 비활성(Inactive) = 에디터 "Test workflow" 수동 실행만 가능
:::

| 상태       | Manual 실행 | Webhook/Schedule/Chat |
| :--------- | :---------- | :-------------------- |
| Inactive   | ✅ 가능     | ❌ 안 됨              |
| **Active** | ✅ 가능     | ✅ 자동 동작          |

> ⚠️ Webhook·Schedule·Chat Trigger 는 **Active 상태에서만** 외부 호출/예약 실행됨

---

## ⚡ Schedule 트리거로 주기 실행

::: points
* Schedule Trigger = 정해진 주기마다 워크플로우 자동 시작
* 설정 방식: Interval(N분/시간) 또는 Cron 식
:::

| 주기            | Cron 식        |
| :-------------- | :------------- |
| 매시 정각       | `0 * * * *`    |
| 매일 09:00      | `0 9 * * *`    |
| 평일 18:00      | `0 18 * * 1-5` |
| 5분마다         | `*/5 * * * *`  |

::: points
* 활용 예: 매일 아침 뉴스 요약, 매시간 시트 동기화
:::

---

## 🖥️ 시연 — 매일 아침 9시 자동 실행

::: points
* Schedule Trigger 노드 추가
* Trigger Rule = **Cron**, 식 `0 9 * * *` 입력
* 뒤에 HTTP Request → 🤖LLM 요약 → Slack 노드 연결
* 우상단 토글을 **Active** 로 전환
* 다음 날 09:00 — Executions 목록에 자동 실행 1건 확인 ✅
:::

---

## 에러 처리 — 3가지 무기

```mermaid
flowchart LR
    A[노드 실패] --> B{대응}
    B -->|노드 옵션| C[Retry On Fail<br/>자동 재시도]
    B -->|노드 옵션| D[Continue On Fail<br/>멈추지 않고 진행]
    B -->|별도 워크플로| E[Error Trigger<br/>실패 시 알림]
```

::: points
* **Retry**: 일시적 오류(네트워크) 자동 재시도
* **Continue On Fail**: 한 건 실패해도 나머지 계속
* **Error Trigger**: 실패를 감지해 알림 워크플로우 실행
:::

---

## 노드 재시도·실패 옵션 설정 표

각 노드 Settings 탭에서 설정

| 옵션              | 위치           | 효과                              |
| :---------------- | :------------- | :-------------------------------- |
| Retry On Fail     | 노드 Settings  | 실패 시 자동 재시도 (on/off)      |
| Max Tries         | 노드 Settings  | 재시도 횟수 (예: 3)               |
| Wait Between Tries| 노드 Settings  | 재시도 간격(ms, 예: 1000)         |
| Continue On Fail  | 노드 Settings  | 에러여도 다음 노드로 진행         |
| On Error          | 노드 Settings  | Stop / Continue / Continue(error) |

::: answer
💡 외부 API·HTTP·LLM 노드엔 Retry 3회 + 간격 1초가 무난한 기본값
:::

---

## Error Trigger 워크플로우 패턴

```mermaid
flowchart LR
    subgraph 메인 워크플로우
      M[Schedule] --> N[HTTP/LLM] --> O[Slack]
    end
    N -.실패 발생.-> ET
    subgraph 에러 워크플로우
      ET[Error Trigger] --> SL[Slack 실패 통지]
    end
```

::: points
* 별도 워크플로우에 **Error Trigger** 노드 1개만 두면
* 메인 워크플로우 실패 시 자동 호출됨
* 받은 데이터: 어떤 워크플로우·어떤 노드·에러 메시지
:::

---

## 📋 실행 로그 — Executions 모니터링

::: points
* 좌측 메뉴 **Executions** = 모든 실행 이력
* 각 실행마다: 시각 · 상태(성공/실패) · 소요시간 · 트리거 종류
* 실패 건 클릭 → 어느 노드에서 멈췄는지 빨간 표시
* 노드 클릭 → 입력/출력 JSON·에러 메시지 확인
:::

::: answer
💡 "왜 안 돌았지?" → 가장 먼저 볼 곳이 Executions
:::

---

## 🔔 실패 시 Slack 알림 패턴

```mermaid
sequenceDiagram
    participant W as 메인 워크플로우
    participant E as Error Trigger WF
    participant S as Slack
    W->>W: 노드 실행 중 에러
    W->>E: 에러 데이터 전달
    E->>S: "❌ {워크플로우}<br/>{노드} 실패: {메시지}"
    S-->>E: 채널에 알림 표시
```

::: points
* Slack 메시지에 표현식으로 에러 정보 삽입
    - `{{ $json.execution.error.message }}`
    - `{{ $json.workflow.name }}`
:::

---

## 🔒 Credential 관리·시크릿 보안

::: points
* API 키·토큰은 노드에 직접 쓰지 말 것 ❌
* **Credentials** 에 저장 → 노드는 이름만 참조 ✅
* n8n 이 암호화 저장, 화면엔 마스킹 표시
:::

> ⚠️ 시크릿 보안 규칙
> * JSON 내보내기엔 Credential 값 **미포함** (이름만)
> * 워크플로우 화면 공유·캡처 시 키 노출 주의
> * 키 유출 의심 시 즉시 발급처에서 폐기·재발급

---

## 환경 분리 — 개발과 운영을 나누기

::: points
* 같은 키·같은 시트로 테스트하면 운영 데이터 오염 위험
* 분리 전략
:::

| 구분        | 개발(dev)         | 운영(prod)        |
| :---------- | :---------------- | :---------------- |
| Credential  | 테스트 키         | 실제 키           |
| 대상 데이터 | 테스트 시트/채널  | 실제 시트/채널    |
| 인스턴스    | 로컬 n8n          | 운영 n8n          |

::: answer
💡 검증 끝난 워크플로우만 운영 인스턴스로 가져오기(import)
:::

---

## 워크플로우 내보내기·가져오기 (JSON)

::: points
* 메뉴 ⋯ → **Download** = 워크플로우 전체를 JSON 파일로 저장
* 다른 인스턴스에서 **Import from File/URL** 로 복원
* JSON = 노드·연결·설정 전부 (단, Credential 값은 제외)
:::

::: points
* 버전 관리 활용
    - JSON 파일을 git 에 커밋 → 변경 이력·롤백 가능
    - 공유: 파일 전달 또는 git 저장소로
:::

::: answer
⚡ "코드처럼" 워크플로우도 파일로 백업·버전 관리
:::

---

## 🐳 로컬 n8n 지속 운영 (docker compose)

```yaml
services:
  n8n:
    image: docker.n8n.io/n8nio/n8n
    restart: unless-stopped        # 재부팅·크래시 시 자동 재시작
    ports:
      - "5678:5678"
    volumes:
      - n8n_data:/home/node/.n8n   # 데이터 영속
volumes:
  n8n_data:
```

::: points
* `restart: unless-stopped` = 꺼져도 다시 켜짐
* 볼륨으로 워크플로우·Credential 보존
* `docker compose up -d` 로 백그라운드 상시 운영
:::

---

## 💰 비용·사용량 관찰 (LLM 토큰)

::: points
* 🤖LLM 노드는 **입력+출력 토큰**으로 과금됨
* 자동 스케줄 = 의도치 않은 호출 폭증 위험 ⚠️
:::

| 관찰 포인트       | 방법                                  |
| :---------------- | :------------------------------------ |
| 실행 빈도         | Schedule 주기 점검 (너무 잦지 않게)   |
| 호출 건수         | Executions 개수 모니터링              |
| 토큰·비용         | OpenAI/Anthropic 대시보드에서 확인    |
| 비용 0            | 🦙 로컬 Ollama 로 전환 (무료·폐쇄망)  |

::: answer
💡 프롬프트·입력 길이를 줄이면 토큰=비용 절감
:::

---

## 🙋 실습 — 스케줄 + 실패 알림 붙이기

::: points
* 목표: 기존 워크플로우를 "자동 실행 + 실패 감지"로 운영화
* 단계
    - 1) 트리거를 Schedule 로 교체, Cron `*/10 * * * *` (10분마다)
    - 2) HTTP/LLM 노드 Settings → Retry On Fail, Max Tries 3
    - 3) 새 워크플로우에 Error Trigger → Slack 노드 연결
    - 4) 일부러 잘못된 URL 넣어 실패 유발 → Slack 알림 확인
    - 5) 메인 워크플로우 **Active** 전환
* ⏱️ 시간: 20분
* ✅ 완료조건: Slack 채널에 ❌ 실패 알림 1건 수신 + Executions 에 자동 실행 기록
:::

---

## 정리 — 운영·배포 체크리스트

* ✅ **Active** 전환해야 프로덕션 트리거 동작
* ⚡ Schedule(Cron)으로 주기 자동 실행
* 🔁 Retry·Continue On Fail·Error Trigger 로 실패 대응
* 📋 Executions 로 실행 이력·원인 추적
* 🔔 실패 시 Slack 자동 알림 패턴
* 🔒 Credential 분리 저장 + 환경(dev/prod) 분리
* 🐳 docker compose `restart: unless-stopped` 상시 운영
* 💰 토큰=비용, 스케줄 빈도·호출 건수 관찰

> 다음 — 만든 것들을 모아 **실제 서비스로 엮는** 최종 단계로