# Data Engineering Path — 전통 ETL 에서 모던 레이크하우스로

* 저자: 남중구 (핀프라)
* 카테고리: education
* 요약: Hadoop·Spark 시대의 전통 ETL 에서 Kafka·Iceberg·Airflow 기반 모던 레이크하우스까지 이어지는 4일 28시간 강의 덱. 1~2일차는 개념·솔루션 소개, 3~4일차는 REST → Kafka → Iceberg 시나리오 구현(초기 이관 → HWM 증분 이관 + Airflow)이며, AI 코딩 도구(Claude)로 실습한다. 일차마다 흐름을 보여 주는 모션그래픽(mg) 장이 있다.
* 공개 방식: 갤러리(`docs/index.html`) «교육·강의» 카드로 공개한다(2026.12.04 과정 종료·실습 인스턴스 제거 확인 뒤 등재, prj42a#Req13).

## 빌드

```bash
# m2slide 저장소에서
./m2slide.sh /경로/m2slide-deck/decks/education/DataEngineeringPath
```

빌드 결과는 `slide/index.html`(표지)·`slide/agenda.html`(목차)이다. 이 덱은 웹으로 열기 위해 빌드본(`slide/`)까지 git 에 올린다.

## 구성

* `markdown/` — 슬라이드 소스(`AGENDA.md` + `01-day1.md` ~ `04-day4.md` · `05-appendix.md`)와 발표자 노트(`*_note.md`)
* `img/` — 이미지 자산(`img/...` 로 참조), `img/logo/` 는 솔루션 로고
* `mg/` — 모션그래픽 5장. `mg/_src/` 가 원본(공통 도구 + 장면), `node mg/_src/compose.js` 로 `mg/NN-*/scene.js` 생성
* `theme/lec_blue/` — 이 덱 전용 16:9 테마(덱 폴더 안 theme 으로 해석됨)
* `deck.css` — htmlart 색을 테마 색(파랑·코랄)에 맞추는 덱 전용 CSS(`_config.yml` 의 `extra_css`)
* `_config.yml` — theme·16:9·목차 카드 등 m2slide 설정

## 이미지 출처

* 공식 문서 그림 — Apache Kafka·Hadoop·Airflow·Iceberg·Parquet·Debezium 문서(Apache License 2.0), AWS Glue 문서(CC BY-SA 4.0). 투명 배경을 흰색으로 채우거나 확대·크롭만 했고, 각 그림 장 아래에 출처를 적었다
* 공식 사이트 첫 화면 — 각 프로젝트 사이트를 로그인하지 않은 상태로 캡처해 크롭
* 실측 그림 — Kafka 3.9.1·Airflow 3.1.8 실습 환경의 출력·화면을 캡처(계정 정보 없음), AWS 콘솔 화면은 계정 이름·ID 를 가린 크롭
* 로고(`img/logo/`) — 각 공식 배포처 원본을 색·비율을 바꾸지 않고 사용. 상표는 각 소유자의 것이며 해당 제품을 가리키는 용도로만 쓴다
* 일부 인포그래픽은 이 저장소의 VSCodeMarkdownGit·AgenticCoding 덱에서 가져와 크롭했다

## 라이선스

저장소 기본값 CC BY-NC-SA 4.0 — [LICENSE.md](../../../LICENSE.md). 위 외부 출처 그림은 각 원 라이선스를 따른다.
