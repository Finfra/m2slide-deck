# {덱 제목}

* 저자: {이름}
* 카테고리: {tech / ai / agentic-ai / app / business / education / misc}
* 요약: {한두 문장으로 이 덱이 무엇을 다루는지}

## 빌드

```bash
# m2slide 저장소에서
./m2slide.sh /경로/m2slide-deck/decks/{카테고리}/{덱이름}
```

빌드 결과는 `slide/index.html` (git 미추적, 로컬 생성). EPUB 은 `--epub` 옵션.

## 구성

* `markdown/` — 슬라이드 소스 (`AGENDA.md` + 섹션 `.md` 또는 단일 `.md`)
* `img/` — 이미지 자산 (`./img/...` 로 참조)
* `_config.yml` — `m2slide_version`(필수)·theme·layout 등 m2slide 설정 (`./m2slide.sh --stamp-version <덱경로>` 로 버전 갱신 가능)

## 라이선스

{비워 두면 저장소 기본값 CC BY-NC-SA 4.0 적용 — [LICENSE.md](../../../LICENSE.md). 다르게 하려면 여기에 명시 (ex: CC BY 4.0 / MIT)}
