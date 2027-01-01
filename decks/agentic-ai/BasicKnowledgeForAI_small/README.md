# AI과정 부록 - 기초 지식편

* 저자: 남중구 (핀프라)
* 카테고리: agentic-ai (Agentic AI)
* 요약: AI 활용을 위한 기초 지식
* 발행본: https://finfra.github.io/m2slide/BasicKnowledgeForAI_small/
* 원고 이력: 2026-09-28 이전 이력은 [Finfra/m2slide](https://github.com/Finfra/m2slide) 저장소 `Projects/BasicKnowledgeForAI_small/` 에 있음

## 빌드

```bash
# m2slide 저장소에서
./m2slide.sh /경로/m2slide-deck/decks/agentic-ai/BasicKnowledgeForAI_small

# 이 저장소를 m2slide 안 Projects_deck/ 로 clone 했다면 덱 이름만으로 된다
./m2slide.sh BasicKnowledgeForAI_small
```

빌드 결과는 `slide/index.html` (git 미추적, 로컬 생성).

## 구성

* `markdown/` — 슬라이드 소스 (chapter mode — `AGENDA.md` + 챕터 `.md`)
* `mg/` — 모션그래픽 3장 (`00-flow`·`01-markdown`·`02-path`, 원본 `mg/_src/`)
* `_config.yml` — theme·layout 등 m2slide 설정
* `Info.md` — 기획 메타 (청중·분량·빌드 옵션 등)

## 라이선스

저장소 기본값 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — [LICENSE.md](../../../LICENSE.md). 상업적 이용은 별도 허락(`finfra@gmail.com`).
