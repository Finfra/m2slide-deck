## d4-cover
<!-- 4일차 — 시나리오 ② 증분 이관과 운영 자동화 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* 시작 — 🙋 실습 노트 0부 «0-9 아침»: `de-<학번>` 접속 → `scenario` 열기 → `echo "$PREFIX" "$REST_BASE"` 확인. 어제 Claude 대화를 이으려면 `cd ~/scenario && claude -c`
* ⏭ 뒤 실습(4일차 1~4절) — 4-1 HWM 저장(P4-1-x) → 4-2 MERGE(P4-2-x) → 4-3 Airflow(P4-3-x) → 4-4 통합 점검(P4-4-1)

## d4-mg
<!-- 증분 이관 — HWM 전진과 변경분 MERGE -->
* 재생하며 «책갈피가 언제 움직이는가» 를 짚게 함 — 발행이 전부 끝난 뒤에만 움직임(4-1 에서 이유를 다룸)
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)

## d4-0-open
<!-- 4-0. 여는 절 — 시나리오 ② 브리핑 -->
* 용어 — 스테이징 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / ack → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(4일차 1~4절) — 이 다섯 칸을 P4-1 ~ P4-4 가 순서대로 채움(HWM·발행은 4-1, MERGE 는 4-2, 자동화는 4-3)

## d4-0-link-day3
<!-- 🔗 3일차에서 이어받는 것 — 완성본과 미완성 3곳 -->
* 파일 표를 보며 빈칸 이름(`hwm-load`·`hwm-save`·`incremental-fetch`·`merge-into`·`dag-tasks`)이 곧 TODO 표식임을 알려 줌
* 기대값은 강사가 변경 도구를 돌려 알려 주는 id 와 소스 조회로 구함 — «삭제 요청 수 = 삭제 건수» 가 아닐 수 있다고 미리 말함(갱신과 대상이 겹치면 적게 표시됨)
* ⏭ 뒤 실습(4일차 1~3절) — P4-1-1(hwm-load·hwm-save)·P4-1-2(incremental-fetch)·P4-2-1(merge-into)·P4-3-1(dag-tasks)

## d4-0-scenario-zoom
<!-- 시나리오 그림 — 4일차 증분 이관의 네 단계 -->
**말할 것** — MERGE 는 «있으면 고치고 없으면 넣는 명령» 이라고만 소개하고 분기는 4-2 에서 다룸

* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(4일차 1~2절) — P4-1-1 에서 HWM, P4-2-1 에서 MERGE 분기를 채움

## d4-0-problems
<!-- 풀어야 할 문제 — 소스 변경을 적재에 맞추는 일곱 가지 -->
**말할 것** — 풀이는 뒤 장에 있으니 지금은 «이런 일이 실제로 생긴다» 만 느끼게 하고 넘어감. «늦게 도착한 변경» 과 «두 번 실행해도 같은 결과» 가 가장 헷갈리는 자리임
* 표를 위에서부터 읽되, 같은 시각 변경·지연 도착·삭제 세 줄에 시간을 더 씀(삭제는 소스가 행을 지우지 않고 표시만 한다는 점)
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(4일차 1~3절) — 문제 1~5 는 4-1·4-2(P4-1-2·P4-2-1·P4-2-2), 문제 6~7 은 4-3(P4-3-2·P4-3-3)에서 직접 만남

## d4-0-cp-table
<!-- 체크포인트 CP4-1~6 — 기대값은 소스에서 구함 -->
* CP4-1 HWM 저장 · CP4-2 증분 발행 · CP4-3 MERGE 반영 · CP4-4 멱등 · CP4-5 지연 도착 · CP4-6 자동화 순서를 외우게 하지 말고 «막히면 이 표로 돌아옴» 만 알려 줌
* 파일 — `scenario/checkpoints/day4.md` 에 같은 표와 «불일치할 때 보는 순서» 4항목이 있음

## d4-0-verify
<!-- ✅ 검증 P4-0 — 출발 상태 확인 (3일차 CP3-1~5 통과 상태) -->
* `git status` 가 깨끗하지 않은 수강생 — `git diff` 로 3일차에 커밋하지 않은 수정이 무엇인지 같이 보고, CP3 통과 상태면 `git add -A && git commit -m "CP3-5"` 로 맞춤
* `cp ~/scenario/day3/hwm.json …` 이 «No such file» — 3일차 전량 발행이 끝까지 성공하지 못했거나(요약 `hwm` 이 «갱신하지 않음(전달 실패)») 다른 폴더에서 돌린 경우임. 멈추지 않고 P4-1-1 을 마친 뒤 «HWM 파일 처음 만들기»(`--init-hwm`)로 만듦
* 3일차에 저장 지점을 만들지 않은 수강생 — 지금 `03-day3` «git 저장 지점» 장 명령을 실행하게 함(출발 상태 = 현재 상태)
* 파일 — `scenario/checkpoints/day3.md`(CP3-1~5 기준)

## d4-0-debug-protocol
<!-- 디버깅 지시문과 에러 일지 — 3일차 양식 그대로 -->
* 코드블록 지시문을 한 줄씩 읽어 줌 — «수정 범위: TODO 안만» 과 «두 번 고쳐도 같으면 멈춤» 이 에이전트가 엉뚱한 곳을 건드리는 것을 막는 줄임
* 에러 일지 다섯 칸(메시지·내 가설·Claude 제안·실제 원인·확인 증거)은 4-4 공유에서 쓰므로 이날 안에 최소 한 건은 적게 함
* ⏭ 뒤 실습(4일차 1~3절) — 4-1·4-2·4-3 의 🙋 고장 내기(P4-1-3·P4-2-3·P4-3-2)가 이 지시문을 직접 씀

## d4-1-overview
<!-- 4-1. HWM 저장과 증분 수집 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(이 절 끝) — P4-1-1(저장) → P4-1-2(증분 발행) → P4-1-3(고장 내기), 100분

## d4-1-hwm-pair
<!-- HWM 은 시각 하나가 아니라 (시각, id) 한 쌍 -->
* 응답의 `next` 를 그대로 HWM 으로 쓰면 된다고 알려 줌(직접 조합하지 않음)
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(이 절 끝) — P4-1-2 에서 `incremental-fetch` 가 이 `next` 를 새 HWM 으로 돌려줌

## d4-1-changes-feed
<!-- 변경 피드 — `has_more` 가 false 될 때까지 이어 읽음 -->
* 빈 응답의 `next` 를 저장하면 겹침을 뺀 시작점이 저장돼 책갈피가 뒤로 감 — P4-1-2 지시문 «빈 응답의 next 로 저장하지 마라» 와 4-2 오진 사례가 이 함정임
* 삭제는 `is_deleted: true` 로 옴. 목록 API 에서 사라진 것만 봐서는 삭제를 알 수 없음
* ⏭ 뒤 실습(이 절 끝) — P4-1-2

## d4-1-lookback
<!-- 겹침 구간 — 넓히면 재읽기는 늘고 놓침은 줄어듦 -->
* 기본 300초이고 그보다 오래 늦은 변경은 놓침 — 구간은 `--lookback-sec` 로 바꿔 다시 수집함
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(4일차 2절) — P4-2-2 에서 `--lookback-sec 0` 과 3700 을 비교해 CP4-5 를 확인함

## d4-1-hwm-after-ack
<!-- 증분 한 바퀴 — 발행이 모두 ack 된 뒤에만 HWM 을 저장함 -->
**말할 것** — Kafka ack 는 내구 버퍼에 기록됐다는 뜻이지 레이크 반영이 아님 — 레이크 반영은 4-2 의 MERGE 가 끝나야 확정됨

* HWM 은 임시 파일에 쓴 뒤 교체함 — 저장 도중에 멈춰도 반쯤 쓴 파일이 남지 않음
* 용어 — ack → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(4일차 1~3절) — P4-1-2(전진 확인) · P4-1-3·P4-3-2(브로커를 틀려 HWM 불변 확인)

## d4-1-atomic-write
<!-- 🔴 직접 쓰기는 중단되면 파일이 깨짐 — 임시 파일로 바꿔 씀 -->
* 사고 이야기(가정) — 저장하는 순간 서버가 꺼지면 HWM 파일이 `{"updated_si` 처럼 중간에서 끊기고, 다음 실행이 JSON 오류로 멈춰 어디서부터 읽을지 모르게 됨. 사전 실측은 강제 중단 150회 중 직접 쓰기 142회가 깨지고 임시 파일 교체는 0회
* 같은 디렉터리 안의 이름 바꾸기가 한 번에 끝난다는 점이 핵심임(`os.replace`)
* ⏭ 뒤 실습(이 절 끝) — P4-1-1 에서 직접 채우고 `kill -9` 로 시험함

## d4-1-sym-hwm-missing
<!-- 🧰 producer 가 바로 끝나고 종료 코드 2 — HWM 상태 파일이 없음 -->
* 읽는 순서 — stderr 의 `HWM 상태 파일이 없음(…)` → `--state` 값 → 그 폴더의 파일 목록
* 정말 파일이 없으면 `--mode full` 이나 `--init-hwm <updated_since>,<after_id>` 로 시작점을 정함
* ⏭ 뒤 실습(이 절 끝) — P4-1-3 · 4-3 에서는 같은 증상이 Task 의 «재시도 없이 바로 실패» 로 나타남(d4-3-sym-rc2-no-retry)

## d4-1-sym-hwm-not-saved
<!-- 🧰 `hwm` 이 «갱신하지 않음(전달 실패)» — 일부 발행이 ack 안 됨 -->
* 실행 전후 HWM 파일이 같은지 비교하는 것이 확인의 첫 단계임
* ⏭ 뒤 실습(4일차 3절) — P4-3-2 에서 `--bootstrap localhost:1` 로 일부러 재현함

## d4-1-ex1
<!-- 🙋 실습 P4-1-1 — HWM 읽기·저장을 깨지지 않게 채움 -->
* 준비 — 3일차 완성본이 커밋된 깨끗한 작업 폴더(P4-0 통과) · `~/scenario/day4` 에서 `producer.py` 열림 · 터미널 2개(시험 실행용·`kill -9` 용)
* 단계
    - `producer.py` 에서 `TODO[hwm-load]`(145행 부근)·`TODO[hwm-save]`(151행 부근) 위치 확인
    - 지시문을 에이전트에 전달 — load 는 «없으면 None», save 는 «임시 파일에 다 쓴 뒤 교체»
    - 저장을 계속 반복 호출하는 중단 시험 스크립트를 에이전트에 만들게 함
    - 시험 실행 중 `kill -9` 로 강제 종료 → HWM 파일을 JSON 으로 읽기를 여러 차례 반복 → CP4-1 확인
* 확인 — 중단 뒤마다 HWM 파일이 유효한 JSON 이고 이전 값이나 새 값 중 하나임. 임시 파일(`.tmp`)이 남아 있어도 본 파일은 멀쩡해야 함
* 막힘 — 에이전트가 `open(path, "w")` 로 직접 쓰면 반복 시험에서 깨짐 → «임시 파일에 먼저 다 쓰고 `os.replace` 로 바꾸라고 했는데 코드가 그렇게 돼 있는지 보세요». 한 번만 죽여 보고 «안 깨졌다» 고 넘기는 수강생에게는 «여러 번 반복해야 보입니다» 라고 말함. 에이전트가 `producer.py` 의 다른 함수까지 고쳤으면 `git diff` 로 범위부터 확인시킴
* 파일 — `scenario/day4/producer.py`(`TODO[hwm-load]`·`TODO[hwm-save]`) · `scenario/checkpoints/day4.md` CP4-1
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-1-1»

## d4-1-ex2
<!-- 🙋 실습 P4-1-2 — 증분 발행 완성과 HWM 전진 확인 -->
* 준비 — P4-1-1 완료 · 환경변수(`REST_BASE`·`KAFKA_BOOTSTRAP`·`PREFIX`) 들어 있음 · HWM 파일 있음 · 강사가 변경 도구를 돌릴 준비
* 단계
    - `TODO[incremental-fetch]`(161행 부근) 위치 확인 후 지시문 전달 — 시작점 = HWM 의 `updated_since` − `--lookback-sec`, `has_more` 가 false 일 때까지, 새 HWM 은 데이터가 있던 마지막 응답의 `next`
    - 강사가 변경 도구로 신규·변경·삭제를 만들고 id 를 공유 → 수강생이 id 를 적어 둠
    - `python3 producer.py --mode incremental` 실행 → 요약의 `rows`·`failed`·`hwm` 확인
    - `python3 consumer.py --prefix <접두사> --out-dir staging` → `python3 stage_upload.py --dir staging` → 스테이징에서 공유된 id 가 모두 있는지 확인
* 확인 — 요약 JSON 의 `failed` 가 0, `hwm` 이 실행 전보다 앞섬, 공유된 id 가 스테이징에 모두 있음(CP4-2)
* 막힘 — `rows` 가 변경 건수보다 많다고 놀라는 경우 → «겹침 구간이 같은 행을 다시 받아서 그렇습니다, 기준은 rows 가 아니라 id 가 들어 있는지입니다». 변경 id 가 스테이징에 없으면 «빈 응답의 next 를 HWM 으로 저장하지 않았는지 보세요» 가 첫 마디(4-2 오진 사례와 같은 함정). 환경변수가 비어 접속이 안 되면 «환경변수부터 확인하세요»
* 파일 — `scenario/day4/producer.py`(`TODO[incremental-fetch]`) · `scenario/day4/consumer.py` · `scenario/day4/stage_upload.py` · `scenario/checkpoints/day4.md` CP4-2
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-1-2»

## d4-1-ex3
<!-- 🙋 실습 P4-1-3 — 고장 내기: HWM 경로를 틀려 설정 오류 읽기 -->
* 준비 — P4-1-2 통과 상태(CP4-2) · 원복 전 `git status` 로 작업이 커밋돼 있는지 확인 · 디버깅 지시문(코드블록) 복사해 둠
* 단계
    - 실행 명령의 `--state` 를 없는 경로로 한 줄 변경
    - `producer.py --mode incremental` 실행 → stderr 와 종료 코드(`echo $?`) 확인
    - 지시문에 명령·stderr 전체·기대값(CP4-2)을 채워 에이전트에 보내고 가설 3개를 받음
    - 확인 명령으로 가설을 가린 뒤 경로를 원래대로 되돌려 재실행
* 확인 — 종료 코드 2 · stderr 에 `HWM 상태 파일이 없음(…)` · 원복 후 재실행에서 CP4-2 통과. 원인을 «지정 경로에 HWM 파일 없음» 으로 말할 수 있어야 함
* 막힘 — 에이전트가 «HWM 코드를 고치자» 고 하면 «이 지시문은 코드를 고치지 말라고 했습니다, 실행 명령과 파일 위치만 보세요» 로 되돌림. stderr 를 줄여 붙이는 수강생에게는 «전체를 붙이라고 했습니다»
* 파일 — `scenario/day4/producer.py`(`run_incremental` 의 종료 코드 2 분기) · `scenario/checkpoints/day4.md` CP4-2
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-1-3»

## d4-1-verify
<!-- ✅ 검증 P4-1 — HWM 무결성과 증분 발행 (CP4-1·CP4-2) -->
* 통과 — 중단 시험 뒤 HWM JSON 유효(CP4-1) · 변경 id 전부 스테이징에 있음 · `failed` 0 일 때만 HWM 전진(CP4-2)
* 실패 시 — HWM 이 깨지면 P4-1-1 의 `hwm-save`, id 가 빠지면 P4-1-2 의 `incremental-fetch`(빈 응답 `next`·겹침 시작점)로 돌아감
* ↩ 앞 실습(이 절 앞) — P4-1-1 ~ P4-1-3 의 결과를 합쳐 확인

## d4-2-overview
<!-- 4-2. MERGE 반영 · 멱등 · 지연 도착 -->
* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)
* ⏭ 뒤 실습(이 절 끝) — P4-2-1(분기 채움) → P4-2-2(재실행·지연 도착) → P4-2-3(고장 내기), 125분

## d4-2-merge-branches
<!-- MERGE 분기 지도 — 키가 맞으면 삭제·갱신, 아니면 삽입 -->
**말할 것** — 소스는 행을 지우지 않음 — 삭제 표시가 변경으로 들어온 것을 적재 테이블에서 DELETE 로 옮기는 것이라, 목록 조회만으로는 삭제를 알 수 없음

* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(이 절 끝) — P4-2-1 에서 세 분기를 직접 채움
* 분기 순서가 결과를 바꾼다는 예고만 하고 근거는 다음 장에서 봄

## d4-2-merge-skeleton
<!-- MERGE 골격 — 분기 순서와 조건 자리만 보임 -->
* 삭제를 뒤에 두면 삭제 표시 행이 갱신에 먼저 걸림 — P4-2-3 에서 일부러 뒤집어 확인함
* ⏭ 뒤 실습(이 절 끝) — P4-2-1(`TODO[merge-into]`)

## d4-2-late-compare
<!-- 🔴 지연 도착 변경은 시각이 더 작음 — 대소 비교로 쓰면 놓침 -->
* 사고 이야기 — 편지로 비유함: 3일 전 날짜가 찍힌 정정 편지가 방금 도착했는데, «가장 최근 날짜의 편지만 믿는다» 로 거르면 이 정정을 버리게 됨. 실제 증상은 «지연 변경한 id 만 소스와 값이 다름» 임
* 해법은 `<>`(다르면 갱신) — 이미 같은 값인 행은 다시 쓰지 않음
* ⏭ 뒤 실습(이 절 끝) — P4-2-2 에서 과거 시각 변경을 직접 만들어 확인함

## d4-2-idempotent
<!-- 멱등 세 단계 — 여러 번 와도 한 번 쓴 결과로 모임 -->
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 토픽이 새로 만들어지면 offset 이 0 부터 다시 세므로 회차(`_batch`)를 먼저 보고 같은 회차 안에서 `_offset` 을 봄 — 이 설명이 어려우면 «뒤에 온 회차가 항상 이긴다» 로 요약함
* 시각은 ms 단위로 저장되므로 소스와 대조할 때도 ms 까지만 비교함
* ⏭ 뒤 실습(이 절 끝) — P4-2-2 의 재실행 전후 비교(CP4-4)

## d4-2-error-table
<!-- 오류 응답 — 다시 할 것과 고칠 것을 가름 -->
* 4일차 `producer.py` 의 `get_json` 이 이미 이 규칙을 구현해 둠(429 는 `Retry-After`, 5xx·연결 오류는 지수 백오프) — 직접 채우지는 않고 읽기만 함
* 4-3 의 Airflow 재시도 정책(일시 오류만 재시도)과 같은 원칙임

## d4-2-dlq
<!-- DLQ — 깨진 메시지를 옆으로 빼고 계속 감 -->
* 용어 — DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* 발행 쪽도 필수 필드가 없는 레코드를 `<prefix>.readings.dlq` 로 보냄(`producer.py` 완성본에 이미 들어 있음)
* 전달이 확인된 뒤에만 오프셋을 커밋한다는 순서가 핵심임

## d4-2-sym-late-not-applied
<!-- 🧰 지연 변경한 id 만 소스와 값이 다름 — 갱신 조건이 크기 비교(`>`) -->
* 읽는 순서 — 불일치 id 목록 → 그 id 의 소스 값·적재 값·스테이징 행 → 행이 있으면 갱신 조건이 `<>` 인지 봄
* ⏭ 뒤 실습(이 절 끝) — P4-2-2 에서 `--lookback-sec 0` 일 때 이 증상이 나옴(의도된 CP4-5 상태)

## d4-2-sym-delete-left
<!-- 🧰 삭제 표시 id 가 적재 테이블에 남음 — 삭제 분기가 갱신 분기보다 뒤 -->
* DAG 로 돌리면 품질 게이트가 `deleted_rows_left` 로 실패함 — 4-3 과 연결됨
* 확인 — 분기 순서를 DELETE → UPDATE → INSERT 로 두고 다시 실행해 `is_deleted` 참인 행이 0건인지 조회
* ⏭ 뒤 실습(이 절 끝) — P4-2-3 에서 일부러 순서를 뒤집어 재현함

## d4-2-misdiag-empty-next
<!-- 오진 사례 — 고쳤는데 같은 불일치면 입력부터 봄 -->
* 확정은 스테이징에서 그 id 를 직접 조회해 행이 없음을 본 것으로 함
* 4-1 d4-1-changes-feed 와 P4-1-2 지시문의 «빈 응답의 next 로 저장하지 마라» 와 같은 함정임
* 이 사례는 4-4 에러 일지 공유(d4-4-error-log-share)의 예시 줄로 다시 쓰임

## d4-2-ex1
<!-- 🙋 실습 P4-2-1 — MERGE 분기 3개를 채움 -->
* 준비 — P4-1-2 통과(증분 변경이 스테이징에 올라가 있음) · `run_sql.py` 실행 가능 · `10_staging_latest.sql`(최신 1건 뷰)이 이미 만들어져 있음
* 단계
    - `sql/30_merge_incremental.sql` 의 `TODO[merge-into]` 위치 확인
    - 지시문 전달 — 키는 id, DELETE 분기를 UPDATE 보다 먼저, UPDATE 는 `updated_at` 이 달라졌을 때 모든 열, INSERT 는 삭제 표시가 아닐 때
    - `python3 run_sql.py sql/30_merge_incremental.sql` 로 실행
    - 적재 테이블 전량을 소스 전량과 대조 — 건수·모든 값·`updated_at`(ms)·삭제 id 부재
* 확인 — 건수·값·`updated_at`(ms 까지)이 소스와 같고, 삭제 표시 id 가 적재 테이블에 없음(CP4-3). `sql/60_consistency.sql` 의 건수·중복 id·삭제 잔존 조회로 거들 수 있음
* 막힘 — 에이전트가 `updated_at > ` 로 쓰면 «지연 도착이 시각이 더 작을 수 있다고 했습니다, 다르면(`<>`) 갱신입니다» 가 첫 마디. 소스와 시각이 µs 만큼 어긋나면 «적재 테이블은 ms 로 저장합니다, ms 까지만 비교하세요». `${…}` 가 치환되지 않는다고 하면 환경변수 확인, `run_sql.py --dry` 로 치환된 문장을 보게 함
* 파일 — `scenario/day4/sql/30_merge_incremental.sql`(`TODO[merge-into]`) · `scenario/day4/sql/10_staging_latest.sql` · `scenario/day4/sql/60_consistency.sql` · `scenario/day4/run_sql.py` · `scenario/checkpoints/day4.md` CP4-3
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-2-1»

## d4-2-ex2
<!-- 🙋 실습 P4-2-2 — 재실행 비교와 지연 도착 확인 -->
* 준비 — P4-2-1 통과(CP4-3) · 강사가 «과거 시각에 반영되는 변경» 을 만들 수 있는 변경 도구 준비 · `10_staging_latest.sql` 로 최신 1건 뷰 존재
* 단계
    - MERGE 를 한 번 더 실행하고 재실행 전후 행 수·값 합계를 비교(CP4-4) — 같아야 함
    - 강사가 과거 시각(ex) 1시간 전)으로 반영되는 변경을 만들고 id 공유 → 수강생이 기록
    - `--lookback-sec 0` 으로 `producer.py --mode incremental` → `consumer.py` → `stage_upload.py` → MERGE → 소스와 대조: 지연 변경이 빠져 있어야 함
    - `--lookback-sec` 를 지연 폭보다 넓혀(ex) 3700) 다시 반영 → 소스와 대조: 일치(CP4-5)
* 확인 — 재실행 전후 같음 · 겹침 0초에서는 지연 변경 id 가 소스와 다르고, 넓힌 뒤에는 소스와 일치
* 막힘 — «0초인데도 반영됐다» 면 변경 도구가 만든 시각이 정말 HWM 보다 과거인지, 지연 폭(ex) 1시간)이 맞는지 id 로 확인시킴. 넓혔는데도 다르면 «스테이징에서 그 id 를 먼저 직접 조회하세요»(오진 사례와 같은 자리). 한 단계씩(발행 → 소비 → 업로드 → MERGE) 빼먹지 않았는지 명령 순서를 보게 함
* 파일 — `scenario/day4/producer.py`(`--lookback-sec`) · `scenario/day4/consumer.py` · `scenario/day4/stage_upload.py` · `scenario/day4/sql/30_merge_incremental.sql` · `scenario/checkpoints/day4.md` CP4-4·CP4-5
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-2-2»

## d4-2-ex3
<!-- 🙋 실습 P4-2-3 — 고장 내기: 분기 순서를 바꿔 삭제 잔존 보기 -->
* 원복은 `git restore sql/30_merge_incremental.sql` — 고장 전에 P4-2-1 결과를 커밋했는지 먼저 확인시킴(안 했으면 고장 전에 커밋)
* 준비 — P4-2-1 결과가 커밋돼 있음(원복이 이 커밋으로 돌아감) · 강사가 삭제를 일으킬 변경 도구 준비
* 단계
    - MERGE 의 DELETE 분기와 UPDATE 분기 순서를 맞바꿈
    - 강사가 삭제를 만들고 id 공유 → 증분 반영(발행 → 소비 → 업로드 → MERGE)
    - 삭제 id 가 적재 테이블에 남는 것을 확인 → 지시문에 MERGE 문 전체·남은 id 의 `is_deleted`·`updated_at` 을 붙여 가설 3개를 받음
    - `git restore sql/30_merge_incremental.sql` 후 MERGE 재실행
* 확인 — 남은 행의 `is_deleted` 가 참이고 `updated_at` 이 갱신돼 있음 → 원인 «삭제 표시 행이 갱신 분기에 먼저 걸림» 확정. 원복 후 삭제 id 가 적재 테이블에 없음(CP4-3)
* 막힘 — 원복했는데도 삭제 id 가 남으면 «스테이징에 그 id 의 삭제 표시 행이 있는지 먼저 조회하세요». 고장 전에 커밋을 안 한 수강생은 `git restore` 가 P4-2-1 작업까지 날리므로 먼저 막음
* 파일 — `scenario/day4/sql/30_merge_incremental.sql` · `scenario/checkpoints/day4.md` CP4-3 및 «불일치할 때 보는 순서» 2번
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-2-3»

## d4-2-verify
<!-- ✅ 검증 P4-2 — 적재 일치·멱등·지연 도착 (CP4-3~5) -->
* 통과 — CP4-3 건수·값·`updated_at`(ms)·삭제 id 부재 · CP4-4 재실행 전후 동일 · CP4-5 겹침 0초는 놓치고 넓히면 일치
* 실패 시 — 갱신 비교 방향(`>` 인가) → 삭제 분기 순서 → 최신 1건 기준 순서 순으로 확인함(`scenario/checkpoints/day4.md` «불일치할 때 보는 순서»)
* 고쳤는데 같으면 스테이징에 그 id 가 들어 있는지부터 조회 — 오진 사례와 같은 자리

## d4-3-overview
<!-- 4-3. Airflow 로 파이프라인 자동화 -->
* 용어 — Airflow · DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* ⏭ 뒤 실습(이 절 끝) — P4-3-1(DAG 완성) → P4-3-2(고장 내기) → P4-3-3(잠금 확인), 120분. 설치·업로드는 없고 Airflow 가 `~/scenario/day4/dags` 를 바로 읽음

## d4-3-dag-two
<!-- 초기·증분 DAG 두 개 — 작업 순서는 같고 스케줄이 다름 -->
* 작업 종속성은 «앞 Task 가 성공해야 뒤 Task 가 시작되는 것» 이라고 한 문장으로 풀어 줌
* 같은 DAG 의 실행끼리는 겹치지 않음(`max_active_runs` 1)
* 용어 — DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* ⏭ 뒤 실습(이 절 끝) — P4-3-1(두 DAG 완성)

## d4-3-consumer-batch
<!-- Consumer 를 배치 Task 로 — 끝 오프셋까지만 읽음 -->
* 파일을 다 쓰고 fsync 한 뒤에만 오프셋을 커밋 — 커밋 전에 죽으면 다음 실행이 같은 이름의 파일을 다시 씀(멱등과 연결)
* 용어 — 오프셋 · 컨슈머 그룹 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 이름 혼동 주의 — Kafka 의 high watermark 와 이 과정의 HWM 은 다른 것임
* ⏭ 뒤 실습(이 절 끝) — P4-3-1 의 `consume` Task

## d4-3-retry-policy
<!-- 재시도는 일시 오류에만 — 영구 오류는 바로 실패 -->
* 발행 실패 뒤 재시도가 안전한 이유 — HWM 이 ack 뒤에만 움직여 같은 구간을 다시 읽기 때문(4-1 과 연결)
* 용어 — 백오프 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(이 절 끝) — P4-3-2(일시 오류로 재시도 2회 뒤 실패) · d4-3-sym-rc2-no-retry(영구 오류 즉시 실패)

## d4-3-hwm-local
<!-- 🔴 실행 간 HWM 을 로컬 파일에 둠 — 같은 서버에서만 유효함 -->
* 사고 이야기(가정) — 서버 A 에서 돌던 Task 가 다음 회차에 서버 B 에서 돌면 B 에는 HWM 파일이 없어 `HWM 상태 파일이 없음` 으로 멈춤. 같은 경로의 파일이 서버마다 따로 있다는 점이 함정임
* 옮길 방식(Airflow Variable·외부 저장소)은 호스팅 환경이 정해진 뒤 고른다고만 말함
* 용어 — Airflow → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d4-3-guard-lock
<!-- 잠금 — 초기 이관과 증분이 HWM 을 같이 쓰지 않게 함 -->
* 최종 실패해도 콜백에서 잠금이 풀려 실패가 잠금을 남기지 않음. 오래된 잠금(TTL 초과)은 죽은 실행이 남긴 것으로 보고 무시함
* 용어 — 컨슈머 그룹 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(이 절 끝) — P4-3-3 에서 초기 실행 중 증분이 skipped 되는 것을 직접 봄

## d4-3-quality-gate
<!-- 품질 게이트 — 중복 id·삭제 잔존이 있으면 실패 -->
* 게이트는 아는 문제만 잡음 — 건수·값 대조는 사람이 CP 로 직접 확인함(4-4 DataOps 장에서 다시 말함)
* 통과해야 잠금이 풀림
* ↩ 앞 실습(4일차 2절) — P4-2-3 에서 만든 삭제 잔존이 DAG 에서는 이 게이트에 걸림

## d4-3-sym-dag-skipped
<!-- 🧰 증분 DAG 가 skipped 로 끝남 — 다른 실행이 잠금을 쥐고 있음 -->
* 읽는 순서 — `guard` Task 로그의 `다른 실행이 잠금을 쥐고 있음: <소유자>` → 그 소유자가 지금 도는 실행인지 Airflow 실행 목록과 대조
* ⏭ 뒤 실습(이 절 끝) — P4-3-3

## d4-3-sym-rc2-no-retry
<!-- 🧰 Task 가 재시도 없이 바로 실패 — 하위 프로세스 종료 코드 2 -->
* 읽는 순서 — Task 로그의 `설정 오류(rc=2) — 재시도하지 않음` · `alerts.jsonl` 마지막 줄 · DAG 가 넘긴 `--state` 경로
* 확인 — 같은 명령을 Task 밖 셸에서 실행해 같은 stderr 가 나오는지 보고, 설정을 고친 뒤 DAG 를 다시 실행
* ↩ 앞 실습(4일차 1절) — 4-1 P4-1-3 의 셸 증상이 DAG 안에서는 이렇게 보임

## d4-3-misdiag-dags-test
<!-- 오진 사례 — 경보에 원인이 비어 콜백 코드를 의심 -->
* 그래서 원인이 없으면 경보를 `원인 미전달 — Task 로그 참조` 로 남기게 했고, 이 문구를 보면 Task 로그에서 원인을 읽음
* 교훈 — 콜백·알림 동작은 `dags test` 만으로 판정하지 않고 스케줄 실행으로 한 번 더 확인함
* ⏭ 뒤 실습(이 절 끝) — P4-3-2 에서 `alerts.jsonl` 마지막 줄을 읽을 때 이 문구를 만날 수 있음

## d4-3-ex1
<!-- 🙋 실습 P4-3-1 — dag-tasks 를 채워 DAG 두 개를 완성 -->
* 준비 — P4-2 통과 · Airflow 웹(`http://localhost:8080`)을 PC 브라우저에서 열 수 있음 · `~/scenario/day4/dags` 가 Airflow 가 읽는 폴더임
* 단계
    - `dags/bd_pipeline.py` 의 `TODO[dag-tasks]`(89행 부근) 위치 확인
    - 지시문 전달 — produce·consume 은 `sh()` 로 `producer.py`·`consumer.py` 를 하위 프로세스로 실행(HWM 폴더 먼저 생성), load 는 적재 대상이 없으면 `"skipped"`, 있으면 `bd_load.upload_and_load` 를 직접 호출
    - 의존성 `guard >> produce >> consume >> load >> gate`
    - 저장 후 Airflow 화면에 DAG 두 개가 보일 때까지 대기(30초 안) → `bd_initial_load` 수동 실행 → 성공하면 `bd_incremental` 실행
* 확인 — 두 DAG 의 모든 Task 가 게이트까지 성공(초록) · 증분 실행 뒤 HWM 이 전진함
* HWM 확인 위치 — DAG 는 `$BD_STATE_DIR/<prefix>/hwm.json`(수강생 서버에서는 `/var/lib/bd/$PREFIX/hwm.json`)을 씀. P4-1·P4-2 에서 손으로 돌릴 때의 `day4/hwm.json` 은 DAG 를 돌려도 그대로이므로 «HWM 이 안 바뀐다» 는 질문이 나오면 두 파일을 구분해 줌. 이 파일은 초기 DAG 가 처음 만들므로 증분을 먼저 돌리면 `produce` 가 설정 오류(rc=2)로 바로 실패함
* 막힘 — 저장했는데 DAG 가 안 보이면 «30초 정도 걸립니다, 화면에 import 오류 배너가 없는지 보세요». `NotImplementedError` 가 남아 있으면 `TODO[dag-tasks]` 를 아직 안 채운 것. load 를 `sh()` 로 부르게 한 에이전트에게는 «load 는 파이썬 함수라 직접 호출하라고 했습니다»
* 파일 — `scenario/day4/dags/bd_pipeline.py`(`TODO[dag-tasks]`) · `scenario/day4/dags/bd_load.py`(완성) · `scenario/day4/sql/20_initial_load.sql` · `scenario/day4/sql/30_merge_incremental.sql` · `scenario/checkpoints/day4.md` CP4-6
* 강사 mac ↔ 수강생 Windows — Airflow 웹은 PC 브라우저로 보므로 조작은 같음. 안 열리는 사람은 1일차 P1-6-3 과 같은 고장(8080 포트 전달)이라 안내서 02-1 의 20~21(«Ports» 탭)을 보게 함. PuTTY 로 붙은 사람은 안내서 05 끝의 «Tunnels» 설정이 있어야 열림
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-3-1»
* 🪜 — DAG·Task 가 낯설어 멈춘 수강생에게는 `easy/06-airflow.md` 를 권함. 예제 DAG `easy_pipeline` 은 `~/scenario/day4/dags` 에 파일 하나를 더하는 것이라 `bd_pipeline.py` 를 건드리지 않음(2026.11.30 `s00` 실측 — 끝나고 README «지우기» 로 뺌)

## d4-3-ex2
<!-- 🙋 실습 P4-3-2 — 고장 내기: 브로커 주소를 틀려 HWM 불변 확인 -->
* Airflow 는 `~/scenario/day4/dags` 를 읽기 전용으로 바로 읽음 — `git restore dags/bd_pipeline.py` 직후 DAG 가 다시 읽히는 데 수십 초 걸릴 수 있음
* 준비 — P4-3-1 통과 · 실행 전 HWM 값을 적어 둠 · 강사가 변경 도구로 변경을 만들 준비 · 고장 전에 P4-3-1 결과를 커밋
* 단계
    - 실행 전 HWM 값 기록 → 강사가 변경 발생
    - `produce` 의 producer 호출에 `--bootstrap localhost:1` 과 짧은 `--delivery-timeout 10` 을 넣음
    - `bd_incremental` 실행 → 재시도 2회 뒤 실패 확인 → `alerts.jsonl` 마지막 줄 확인
    - HWM 비교 → 디버깅 지시문으로 진단 → `git restore dags/bd_pipeline.py` 후 재실행
* 확인 — `produce` 가 failed 이고 뒤 Task 는 실행되지 않음 · 요약 JSON 에 `failed`·`"hwm": "갱신하지 않음(전달 실패)"` · HWM 이 실행 전과 같음. 원복 후 성공하고 HWM 전진(CP4-6)
* 막힘 — 재시도 대기(30초부터 지수 백오프) 때문에 실패 표시까지 시간이 걸림 → «재시도 2회 뒤에 실패로 바뀝니다, 기다리는 동안 로그를 보세요». 즉시 실패(재시도 없음)가 나오면 브로커가 아니라 종료 코드 2(설정 오류) 쪽임. 경보 `error` 가 비어 있으면 «`원인 미전달 — Task 로그 참조` 이니 Task 로그를 보세요»
* 파일 — `scenario/day4/dags/bd_pipeline.py` · `scenario/day4/producer.py`(`--bootstrap`·`--delivery-timeout`) · `scenario/checkpoints/day4.md` CP4-6
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-3-2»

## d4-3-ex3
<!-- 🙋 실습 P4-3-3 — 초기 실행 중 증분이 건너뛰어지는지 확인 -->
**말할 것** — 증분 DAG 가 skipped 로 보여도 실패가 아니라 설계된 동작임을 말로 못 박음
* 준비 — P4-3-1 통과 · 두 DAG 가 Airflow 에 보임 · 초기 DAG 가 끝나기 전에 증분을 눌러야 하므로 두 화면을 나란히 둠
* 단계
    - `bd_initial_load` 수동 실행
    - 끝나기 전에 `bd_incremental` 실행
    - 증분의 `guard` Task 상태(skipped)와 로그 확인
    - 초기 실행이 끝난 뒤 증분을 다시 실행
* 확인 — 증분 DAG 가 skipped 로 표시되고 로그에 `다른 실행이 잠금을 쥐고 있음: bd_initial_load/<run_id>` · 초기가 끝난 뒤의 증분은 게이트까지 성공
* 막힘 — 초기 DAG 가 너무 빨리 끝나 건너뛰기를 못 보는 경우 → «초기를 시작하고 바로 증분을 누르세요». 증분이 skipped 가 아니라 실패하면 잠금 로직이 아니라 다른 오류이니 로그부터. 안 풀리는 잠금은 d4-3-sym-dag-skipped 장의 순서로 봄
* 파일 — `scenario/day4/dags/bd_pipeline.py`(`guard`) · `scenario/day4/dags/bd_load.py`(`acquire`·`release`) · `scenario/checkpoints/day4.md` CP4-6
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-3-3»

## d4-3-verify
<!-- ✅ 검증 P4-3 — 자동화 결과 (CP4-6) -->
* 실패 시 — 성공 실행에서 HWM 이 안 움직이면 P4-3-1 의 produce Task, 실패 뒤 HWM 이 앞서 나갔으면 4-1 의 «ack 뒤에만 저장» 로 돌아감
* 파일 — `scenario/checkpoints/day4.md` CP4-6 및 «불일치할 때 보는 순서» 4번

## d4-4-overview
<!-- 4-4. 통합 점검과 과정 마무리 -->
* 4일차 🧰 장을 새 증상 없이 «사고 대응표» 하나로 다시 묶는다고 알려 줌
* ⏭ 뒤 실습(이 절 끝) — P4-4-1(25분) 후 DataOps·시연·공유·회고 순서

## d4-4-ex1
<!-- 🙋 실습 P4-4-1 — 초기·증분 End-to-End 점검 -->
* 준비 — 두 DAG 정상 동작(P4-3 통과) · 강사의 변경 도구 · 소스 조회 방법(`REST_BASE`)과 `sql/60_consistency.sql` 준비
* 단계
    - 초기 DAG 성공 확인
    - 강사가 신규·변경·삭제를 만들고 id 공유 → 수강생이 기록
    - 증분 DAG 실행
    - 적재 테이블의 건수·값·삭제 id 를 소스 조회와 대조(`python3 run_sql.py sql/60_consistency.sql`)
    - 게이트 결과 기록(`alerts.jsonl` 에 경보가 없고 Task 가 모두 성공) 확인
* 확인 — 신규·변경·삭제가 모두 소스와 일치하고 게이트 통과가 기록됨(CP4-1~6 전체)
* 막힘 — 불일치하면 해당 CP 장으로 돌아가 «불일치할 때 보는 순서» 로 좁힘: 변경 안 됨(`>` 인가) → 삭제 안 됨(분기 순서) → 재실행 불일치(최신 1건 기준) → HWM 앞서 나감(ack 전에 저장). 데이터가 빠졌으면 고치기 전에 HWM·컨슈머 그룹 오프셋·스테이징 id 를 나란히 보게 함
* 파일 — `scenario/day4/dags/bd_pipeline.py` · `scenario/day4/sql/60_consistency.sql` · `scenario/day4/run_sql.py` · `scenario/checkpoints/day4.md` CP4-1~6
* 🙋 실습 노트 — `lab/04-day4-lab.md` «P4-4-1»

## d4-4-dataops-apply
<!-- DataOps 적용 — 품질 검증·알림·사고 순서 -->
* 아래 흐름(상태 확인 → 로그 판독 → 범위 특정 → 멱등 재실행 → 기록)을 사고 대응의 순서로 외우게 함
* 용어 — DataOps → [부록 F-4 «운영과 관측»](05-appendix.html#/49)
* ↩ 앞 실습(이 절 앞) — P4-4-1 · 에러 일지

## d4-4-incident-table
<!-- 4일차 사고 대응표 — 증상·원인·해결·예방 -->
* 앞 절의 🧰 장 내용이 한 줄씩 들어 있음 — 종료 코드 2 · 전달 실패 · skipped · `deleted_rows_left` · 지연 변경 · `원인 미전달` · 재시도 없는 실패
* 예방 열이 실제로 설계에 들어간 장치임(ack 뒤 저장·접두사별 잠금·게이트)

## d4-4-demo-e2e
<!-- 🖥️ 시연 D4-4-1 — 에러 일지 사례 1건 재현: 발행 실패에서 복구까지 -->
* 준비 — 증분 DAG 가 정상 상태 · 변경 도구로 변경을 하나 만들어 둠 · P4-3-2 와 같은 고장(브로커 주소)을 넣을 위치를 알고 있음
* 절차
    1. 실행 전 HWM(`cat /var/lib/bd/$PREFIX/hwm.json`)을 적어 둠 → 강사 PC `./admin.sh generate '{"inserts":2,"updates":2}'` → `dags/bd_pipeline.py` **92행**(produce 가 producer 를 부르는 줄)에 `--bootstrap localhost:1 --delivery-timeout 10` 을 붙여 저장 → `git diff` → **약 40초 기다린 뒤** `airflow dags trigger bd_incremental`
    2. ① Task 상태 — `produce` 가 3번 시도(재시도 2회) 끝에 **약 2분 10초~2분 40초 뒤** failed, 뒤 Task(`consume`·`load`·`gate`)는 `upstream_failed`
    3. ② Task 로그 — 요약 JSON 의 `"delivered": 0`·`failed`·`failed_keys`·`"hwm": "갱신하지 않음(전달 실패)"` · `Connection refused` 와 `RuntimeError`(92행) 줄이 «확인 증거»
        - `failed` 건수는 HWM 위치에 따라 달라짐 — producer 가 HWM 에서 `--lookback-sec`(기본 300초) 앞부터 다시 읽음. 당일(P4-1-2 등으로 HWM 이 앞선 상태)은 18 근처, REST `reset` 직후는 시드 전량이 겹쳐 10002(2026.11.29 새 `s00` 실측) → **숫자보다 `delivered 0` 과 hwm 미갱신을 짚음**
    4. ③ `alerts.jsonl` 마지막 줄과 ④ HWM 파일 — 실행 전 값 그대로
    5. `git restore dags/bd_pipeline.py` → 약 45초 뒤 재실행 → `gate` 까지 초록(약 25~50초) · HWM 전진 → `60_consistency.sql` 과 `./admin.sh stats` 대조(리허설 10003 · 50057930 · 803163.42 = 소스)
    6. 에러 일지 다섯 칸을 화면 앞에서 채움 — «확인 증거» 칸에 어느 화면이 들어가는지 짚음
* 재시도 대기 때문에 실패 화면까지 시간이 걸림 — 미리 한 번 돌려 두고 실패 직전·직후 화면을 번갈아 보여 줘도 됨
* ↩ 앞 실습(4일차 3절) — P4-3-2 와 같은 고장
* 🖥️ 시연 노트 — `demo/04-day4-demo.md` «D4-4-1»

## d4-4-verify
<!-- ✅ 검증 P4-4 — 4일 파이프라인 전체 대조 (CP4-1~6) -->
* 통과 — 세 항목 모두 확인되면 CP4-1~6 통과
* 실패 시 — 어긋난 항목이 가리키는 CP 장(P4-1·P4-2·P4-3 의 검증 장)으로 돌아가 같은 자리에서 다시 확인함
* 파일 — `scenario/checkpoints/day4.md`

## d4-4-error-log-share
<!-- 에러 일지 공유 — 한 건을 다섯 칸으로 -->
* 표의 예시 줄은 오진 사례(4-2 d4-2-misdiag-empty-next)를 다섯 칸에 옮긴 것임
* 시간이 모자라면 «가설이 빗나간 건» 을 가진 사람부터 시킴
* ↩ 앞 실습(3일차) — 3일차부터 이어 쓴 에러 일지를 그대로 씀

## d4-4-claude-retro
<!-- Claude 활용 회고 — 맡긴 것과 맡기지 않은 것 -->
* 하단 링크 — «LLM 툴 진화» 07 #/2 도입 단계별 가이드(팀 도입 관점) · «Agentic Coding Part2» #/49 자기 학습 로드맵(개인 관점)
* 회고 질문 3개를 먼저 받고, 마지막에 두 링크를 «과정 뒤 첫 2주» 자료로 소개함
* 링크 — B 수준(웹 채팅만 써 봄)에게는 «LLM 툴 진화» 도입 가이드를, C 수준(Claude Code 사용자)에게는 «Agentic Coding Part2» 로드맵을 먼저 권함

## d4-4-summary-4days
<!-- 4일 정리 — 개념에서 자동화까지 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) (4일간 쓴  ·  두 낱말로 요약하게 해도 됨)
* 이 두 원칙을 현장에 돌아가서도 쓸 수 있는 문장으로 가져가게 함

## d4-4-closing-refs
<!-- 과정 뒤에 볼 자료 — 수준별로 고름 -->
* 표를 수준 순서(위 → 아래)로 30초 안에 훑고 넘어감 — 각자 «먼저 볼 사람» 열에서 자기 행을 고르게 함
* 모든 주소는 공개 발행본(로그인 없음) — 과정 종료 뒤에도 열림
* 링크 — A 수준(터미널·Claude 처음)은 위 세 자료, B 수준은 «LLM 툴 진화», C 수준은 «Agentic Coding»·graphify, 문서 업무가 중심이면 «AI Prompt Engineering» 을 권함
* 에러 일지에서 «Claude 제안» 이 빗나간 건부터 해당 자료로 다시 보게 함

## d4-4-closing-qna
<!-- 마무리와 Q&A -->
* 자주 나오는 질문은 «운영에 올릴 때 달라지는 점»(HWM 보관 위치·다중 워커)임 — 답은 d4-3-hwm-local 장 «여러 워커면 Variable·외부 저장소, 방식은 호스팅 환경이 정해진 뒤 고름»
* 질문이 없으면 에러 일지에서 가장 인상 깊었던 건을 한 사람에게 묻고 끝냄
