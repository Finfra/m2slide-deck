# 8. Day2 오프닝·복습

## 👋 Day2에 오신 것을 환영합니다

::: points
* 어제: n8n의 기본 개념과 노드를 익혔습니다
* 오늘: **직접 손으로 동작하는 LLM 서비스를 완성**합니다
:::

::: answer
오늘의 한 줄: "보는 강의"에서 "만드는 강의"로
:::

::: points
* 진행 방식: 짧은 설명 → 함께 만들기 → 각자 실습 반복
:::

---

## 🎯 오늘의 목표

::: points
* 핸즈온 중심 — 슬라이드보다 화면 앞에서 더 많은 시간
* 끝나면 각자 **돌아가는 워크플로우 5종**을 손에 넣습니다
:::

| 목표        | 결과물                          |
| :---------- | :------------------------------ |
| 챗봇        | 질문하면 LLM이 답하는 대화 흐름 |
| 지식 Q&A    | 내 문서 기반으로 답하는 흐름    |
| 에이전트    | 스스로 도구를 쓰는 AI Agent     |
| 바이브코딩  | 코드를 부려 기능 확장           |
| 배포        | 남이 쓸 수 있게 띄우기          |

---

## ⏪ Day1 5분 복습

```mermaid
flowchart LR
    T[⚡Trigger<br/>Manual·Webhook·Chat] --> C[Core 노드<br/>HTTP·Code·Set·IF]
    C --> L[🤖LLM 노드<br/>OpenAI·Claude·Ollama]
    L --> A[App 연동<br/>Sheets·Slack·Notion]
    A --> O[결과 반환]
```

::: points
* 노드를 **선으로 잇는** 비주얼 자동화 — 그것이 n8n
* 노드 사이를 흐르는 데이터 = **JSON items 배열**
:::

---

## ⏪ Day1 복습 (계속) — 데이터와 인증

::: points
* 표현식으로 앞 노드 값을 꺼낸다
    - `{{ $json.field }}` — 현재 items의 필드
    - `{{ $node["노드명"].json }}` — 특정 노드 결과
:::

::: points
* **Credentials** = 저장해 둔 인증정보를 노드가 참조
    - API 키를 워크플로우에 직접 쓰지 않음
:::

::: points
* LLM = 시스템 + 유저 프롬프트, **토큰**이 비용 단위 (입력+출력 과금)
:::

::: answer
어제의 핵심: 노드 + 데이터 흐름 + LLM 호출
:::

---

## 🔭 오늘 만들 것 미리보기

```mermaid
flowchart TD
    subgraph 오늘의_여정
    S1[1. 챗봇<br/>Chat Trigger → LLM] --> S2[2. 지식그래프 Q&A<br/>🕸️graphify wiki → LLM]
    S2 --> S3[3. AI Agent<br/>Tools로 자율 추론]
    S3 --> S4[4. 🪄바이브코딩<br/>Claude로 기능 확장]
    S4 --> S5[5. 배포<br/>남이 쓰게 띄우기]
    end
```

::: points
* 뒤로 갈수록 한 단계씩 쌓입니다 — 앞 결과가 다음 재료
* 한 챕터라도 막히면 손 들어 주세요 ✋
:::

---

## 🖥️ 시연 — 로컬 n8n 다시 기동

::: points
* 어제 띄운 n8n을 다시 살립니다 (데이터는 그대로 보존)
:::

```bash
docker run -it --rm -p 5678:5678 \
  -v n8n_data:/home/node/.n8n \
  docker.n8n.io/n8nio/n8n
```

::: points
* 브라우저에서 접속: http://localhost:5678
* 어제 만든 워크플로우 목록이 보이면 ✅
* 안 보이면 ❌ — `-v n8n_data` 볼륨 이름 확인
:::

::: answer
🐳 `-v n8n_data` 덕분에 컨테이너를 지워도 작업물은 남습니다
:::

---

## 🙋 실습 — 환경 점검 (10분)

::: points
* 단계
    - n8n 컨테이너 기동 → http://localhost:5678 접속
    - 어제 만든 워크플로우 1개 열어 Manual 실행
    - LLM 노드 Credentials(OpenAI/Claude/Ollama) 정상 확인
    - Ollama 사용자는 `ollama list`로 모델 떠 있는지 확인
:::

::: points
* 시간: 10분
* ✅ 완료조건: 워크플로우가 끝까지 초록불로 실행됨
:::

---

## 🤝 진행 방식 · 준비 체크리스트

::: points
* **페어로 진행** — 옆 사람과 2인 1조, 막히면 먼저 짝과 상의
* 막힌 화면은 그대로 두고 손 들기 (스크린샷보다 화면 공유가 빠름)
:::

::: points
* 준비 체크리스트
    - 🐳 Docker 실행 중 + n8n 컨테이너 기동
    - 🔑 LLM API 키(또는 로컬 Ollama 모델) 준비
    - 💻 Claude Code 사용 가능 (바이브코딩 챕터용)
    - 📄 Q&A 실습용 내 문서 1~2개 준비
:::

::: answer
준비됐으면 다음 챕터 — 첫 챗봇부터 만들어 봅니다 🚀
:::