# LlmFlow_v1.0

LLM Workflow with n8n 강의 자료 (2일 16시간 핸즈온).

도메인 전문가를 위한 AI 개발 입문 — n8n으로 만드는 LLM 서비스.

## 개요

* 강사: 남중구 (핀프라) · nowage@gmail.com
* 대상: 개발자 아닌 LLM·바이브 코딩 입문자·도메인 전문가 (코딩 경험 불필요)
* 총 슬라이드: 353장 (16챕터, Day1 8챕터 + Day2 8챕터)
* 테마: default_lec · 16:9 · cover/chapter/exercise/closing layout

## 챕터 구성

Day1 — 개념·환경·기본기·LLM 연동

* 00 강의 오프닝 (13) / 01 핵심 개념 4종 (24) / 02 환경 구성 클라우드·로컬 n8n (28)
* 03 n8n 기본기 (32) / 04 첫 워크플로우 (17) / 05 LLM 노드 입문 (26)
* 06 데이터 연동 (20) / 07 Day1 통합 실습·마무리 (13)

Day2 — 핸즈온 LLM 서비스 미니 프로젝트

* 08 Day2 오프닝·복습 (8) / 09 Webhook과 챗봇 (29) / 10 지식 그래프·위키 graphify·LLM Wiki (31)
* 11 AI Agent 워크플로우 (29) / 12 바이브 코딩 보조 트랙 (33) / 13 미니 서비스 완성 (22)
* 14 운영·배포 (17) / 15 마무리·회고·Q&A (11)

## 빌드

```bash
# m2slide 저장소에서
./m2slide.sh /경로/m2slide-deck/decks/agentic-ai/LlmFlow           # HTML
./m2slide.sh /경로/m2slide-deck/decks/agentic-ai/LlmFlow --epub    # HTML + EPUB
```

* 출력: `slide/index.html`

## 후속 작업 가이드

1. 슬라이드 내용 수정 → `markdown/*.md` 편집 → 재빌드
2. 이미지·스크린샷 필요 슬라이드는 현재 `🖥️ 시연` 텍스트 단계로 대체됨 — 캡처 추가 시 `img/` 배치
3. 실제 강의 시간 배분에 맞춰 슬라이드 가감 (현재 353장 = 16h 기준 ~22장/h)
