## d3-cover
<!-- 3일차 — 시나리오 ① 초기 이관 -->
* 시작 — 🙋 실습 노트 0부 «0-9 아침»: `de-<학번>` 접속 → `scenario` 열기 → `echo "$PREFIX" "$REST_BASE"` 확인. 어제 Claude 대화를 이으려면 `cd ~/scenario && claude -c`
* ⏭ 뒤 실습(3일차 1~4절) — P3-1-1 에서 P3-4-2 까지 실습 9장이 이어짐

## d3-mg
<!-- 초기 이관 — 건수가 두 배가 되는 고장 -->
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(3일차 3절) — P3-3-2 에서 건수 두 배 고장을 직접 만들고 잡아냄

## d3-0-open
<!-- 3-0. 여는 절 — 시나리오 ① 브리핑 -->
* 용어 — Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)
* ⏭ 뒤 실습(3일차 1~4절) — 절별 완료 기준은 CP3-1 ~ CP3-5(발행 → 소비 → 적재 → 정합성 → ELT 순)

## d3-0-open-2
<!-- 3-0. 여는 절 — 시나리오 ① 브리핑 (2/2) -->
* 이 절의 약속 두 개 — 깨졌을 때의 지시문(디버깅 프로토콜)과 에러 일지를 먼저 정하고 시작함
* ⏭ 뒤 실습(3일차 1절) — 에러 일지는 P3-1-2 고장 내기부터 쓰기 시작함

## d3-0-link
<!-- 🔗 2일차에서 이어받음 — REST → Kafka → Iceberg 한 줄 구조 -->
* 용어 — 페이지네이션 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / S3 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21) / 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 한 줄로 말하기 — 받아 와서(REST) → 우편함에 넣고(Kafka) → 꺼내 파일로 쓰고 → 창고에 올리고(S3) → 장부에 옮겨 적음(Iceberg)

## d3-0-scenario-zoom
<!-- 시나리오 그림 — 3일차 초기 이관의 다섯 단계 -->
**말할 것** — 단계 수를 외우게 하지 말고 «막히면 앞 단계 체크포인트로 돌아간다» 는 길 안내로 설명함

* ⏭ 뒤 실습(3일차 1~4절) — P3-1-1 부터 P3-4-1 까지가 이 다섯 단계 구간임

## d3-0-api
<!-- REST API 명세 리뷰 — 명세만 주어지고 서버 내부는 비공개 -->
* 용어 — cursor · Retry-After → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* 짚을 것 — `is_deleted` 는 행을 지우지 않고 표시만 함(오늘은 적재에서 뺌) · 결측 `-1` 과 이상치가 섞여 있음(3-4 에서 다룸)
* ⏭ 뒤 실습(3일차 1절) — P3-1-1 에서 `limit`·`cursor` 로 전량을 읽음

## d3-0-demo
<!-- 🖥️ 시연 D3-0-1 — 완성본 실행 결과와 요약 출력 형식 -->
**시연 절차**(약 10분 목표 — 출력은 자르지 않고 화면에 그대로 띄움)

1. 완성본 `producer.py --mode full` 실행 → 요약 JSON 에서 `rows` = `delivered`, `failed`·`dlq` 0 을 짚음 · 끝의 `hwm` 은 4일차 증분의 출발점이라 `hwm.json` 에도 남는다는 것만 한 줄로 짚음
2. `consumer.py` 실행 → `messages` 가 방금 `delivered` 와 같은지 봄
3. `stage_upload.py` 로 업로드 → 파일이 `loaded/` 로 옮겨지는 것 확인
4. 적재 SQL 실행 → `count(*)` 가 소스 건수와 같은지 봄
5. 대조 쿼리로 건수·id 합 확인 → «검증 = 숫자를 나란히 놓기»를 한 번 말로 정리

* 3 의 `stage_upload.py` 끝줄에 버킷 이름이 찍힘 — 바로 `clear`
* 리허설 실측(2026.11.28 s00) — `rows`·`delivered`·`messages` 10000 · 대조 10000 · 10000 · 50005000 · 802990.72. 소스 건수는 시연 직전에 다시 확인해 그 숫자를 가리킴
* 4일차 D4-4-1 까지 리허설했다면 S3 staging 에 `generate` 로 생긴 id 가 남아 대조가 소스와 어긋남(2026.11.29 실측 10002 · 50025003) — 본 시연 전에 staging 을 비우고 다시 돌림(`demo/03-day3-demo.md` «D3-0-1» 원래대로)

* 용어 — 체크포인트 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* 코드 세부는 3-1 이후에서 TODO 단위로 다룬다고 미리 말해 질문을 늦춤
* 🖥️ 시연 노트 — `demo/03-day3-demo.md` «D3-0-1»

## d3-0-files
<!-- 미완성 스크립트 구조 — 파일 표와 TODO 위치 -->
* 위치 확인 — `producer.py`(`fetch-retry`·`full-paginate`·`publish`) · `consumer.py`(`consume-write`) · `sql/20_initial_load.sql`(`initial-insert`) · `sql/60_consistency.sql`(`verify-queries`) · `sql/50_elt_ctas_view.sql`(`elt-ctas-view`)
* `consumer.py` 의 판정·DLQ 전송·시한·커밋 확인은 완성돼 있으니 «그대로 호출»하라고 알려 줌
* ⏭ 뒤 실습(3일차 1~4절) — TODO 는 P3-1-1 · P3-2-1 · P3-2-2 · P3-3-1 · P3-4-1 에서 하나씩 채움

## d3-0-order
<!-- 순서와 체크포인트 — 6단계, CP3-1~5 -->
* 3번(업로드)과 3-1번(DDL·뷰)에는 CP 가 없음 — 건너뛰는 것이 아니라 CP 없이 실행만 하는 단계임
* ⏭ 뒤 실습(3일차 1~4절) — 1번 P3-1-1 · 2~3번 P3-2-1·P3-2-2 · 4번 P3-2-2 · 5번 P3-3-1 · 6번 P3-4-1

## d3-0-agent
<!-- 에이전트에게 줄 것 — 규칙·도구·검증 루프 -->
**말할 것** — 지시문의 완료 기준(CP 숫자)이 루프의 출구임. 그림 ④ CP 대조에서 숫자가 맞아야 루프를 나감.

* «TODO 마다 `/clear`» 를 말로 한 번 더 강조 — 3일차 막힘의 상당수는 긴 대화에서 앞 시행착오를 끌고 가는 것임
* 하단 «VS Code · Markdown · Git» #/14 «대화 한 개 vs 기능별 세션 분리» — A·B 수준에게 권함
* «규칙» 의 실례 — 실습 폴더의 `~/scenario/CLAUDE.md`. `day4/` 에 3일차 빈칸의 완성본이 있어 «`TODO[id]` 가 남은 파일만 보고 다른 일차 폴더는 열지 않는다» 를 적어 둠. 규칙이 없으면 Claude 가 `day4` 를 열어 그대로 베낀다(2026.11.29 실측) — 2일차 «규칙 파일» 장이 여기서 쓰임
* 용어 — 검증 루프 → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)
* ⏭ 뒤 실습(3일차 1절) — P3-1-1 에서 이 지시문 형식을 그대로 씀

## d3-0-constraints
<!-- 에이전트가 어기기 쉬운 제약 -->
* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(3일차 1~3절) — 재시도 상한(P3-1-2) · 커밋 순서·파일 이름(P3-2-3) · 중복 적재(P3-3-2)가 이 표와 대응함

## d3-0-debug-protocol
<!-- Claude 디버깅 프로토콜 — 깨졌을 때 줄 것 -->
**말할 것** — 다섯 요소를 외우게 하지 말고, 고장 내기 때 이 틀을 그대로 복사해 쓰게 함.

* 왜 가설을 먼저 받는가 — 증상만 덮는 수정(예외를 삼키는 코드)을 걸러 내기 위함. 이 장 마지막 불릿이 핵심임
* 출력에 자격 증명·키 값이 보이면 그 값만 지우고 붙이도록 안내함
* ⏭ 뒤 실습(3일차 1~4절) — P3-1-2 · P3-2-3 · P3-3-2 · P3-4-2 고장 내기 4번 모두 이 지시문으로 진단을 맡김
* 🙋 실습 노트 — `lab/03-day3-lab.md` «시작 전 — 깨졌을 때 Claude 에게 줄 지시문» · `lab/90-appendix.md` «D» (지시문 틀을 복사해 쓰게 함)

## d3-0-error-log
<!-- 에러 일지 — 3~4일차 동안 남기는 산출물 -->
* 예시 행은 `PREFIX` 가 발행과 소비에서 달랐던 경우임 — 3-2 의 `파티션 할당 실패` 와 연결됨
* 4-4 회고에서 1건씩 공유한다고 미리 알려 둠
* ⏭ 뒤 실습(3일차 1절) — 작업 디렉터리의 `error-log.md` 에 쓰며, 첫 행 후보는 P3-1-2 고장 내기
* 🙋 실습 노트 — `lab/03-day3-lab.md` «시작 전 — 에러 일지 쓰는 법»

## d3-0-git-savepoint
<!-- git 저장 지점 — 고치기 전 상태를 남겨 언제든 되돌림 -->
**말할 것** — 게임의 저장 지점과 같음 — 고치기 전에 남겨 두면 언제든 되돌아올 수 있다고 비유함.

* 이 장 명령은 **전원이 실제로 실행**함(약 3분) — 고장 내기 원복(P3-4-2 · P4-2-3 · P4-3-2)과 P4-0 출발 상태 확인이 이 커밋에 기댐
* `~/scenario` 는 S3 에서 한 번 받아 놓여 `.git` 이 없음. 서버를 껐다 켜도 다시 받지 않으므로 커밋이 유지됨
* `git config --global` 을 빠뜨리면 첫 커밋이 «Please tell me who you are» 로 멈춤 — 순회 때 이 화면부터 봄
* `.gitignore` 의 `hwm.json` 은 4일차 HWM 상태 파일 — git 으로 되돌리면 안 되는 운영 상태임을 한 줄로 짚음
* 링크 — 하단 «VS Code · Markdown · Git» #/36 «저장 지점(커밋)» · #/37 «되돌리기»는 git 이 처음인 A·B 수준에게 이 장을 실행하기 전 1분씩 보여 줌
* 🙋 실습 노트 — `lab/03-day3-lab.md` «시작 전 — 출발 상태 저장 지점 만들기» · 되돌리기 요약은 `lab/90-appendix.md` «D»

## d3-0-demo-restore
<!-- 🖥️ 시연 D3-0-2 — 저장 지점 → 고장 → 원복 -->
시연 절차(약 4분)

1. `git log --oneline` → «출발 상태» 1줄
2. `day3/producer.py` 의 주석 한 줄을 편집기로 바꿔 저장 → `git status`
3. `git diff` → `-`·`+` 줄을 짚음
4. `git restore day3/producer.py` → `git status` 깨끗함
5. 같은 줄(`day3/producer.py` 30행 `# TODO[fetch-retry]` 주석이 쉬움)을 다시 바꾼 뒤 Claude 에 «방금 바꾼 것을 git 으로 되돌려 줘» — **먼저 `Shift+Tab` 1회로 manual**(시작이 auto mode 라 그대로면 허락 없이 실행됨). 허락 화면에 되돌리는 명령이 뜨는 것을 보이고 `1`(1일차 허락 고르기 복습)
    * 리허설에서는 `git restore` 가 아니라 `git checkout -- day3/producer.py` 가 뜸. Bash 허락이라 «아니오» 는 `4`

* 하단 «VS Code · Markdown · Git» #/46 은 같은 흐름을 VS Code 화면(소스 제어 패널)으로 보여 줌 — 명령이 낯선 수강생에게 권함
* ⏭ 뒤 실습(3일차 4절) — P3-4-2 에서 `git restore` 로 원복함
* 🖥️ 시연 노트 — `demo/03-day3-demo.md` «D3-0-2»

## d3-1-open
<!-- 3-1. 수집과 발행 — producer -->
* 용어 — Kafka · 토픽 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / cursor → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* 비유 — 책을 한 쪽씩 넘기며 «끝 페이지» 표시가 나올 때까지 읽는 것
* ⏭ 뒤 실습(이 절 끝) — P3-1-1(전량 발행) → P3-1-2(고장 내기)

## d3-1-open-2
<!-- 3-1. 수집과 발행 — producer (2/2) -->
* 증상 1 — Traceback 끝이 `RuntimeError`(읽기 쪽) · 증상 2 — `전달 실패:` 줄과 `failed` > 0(발행 쪽)
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 · P3-1-2 에서 만나게 됨

## d3-1-cursor
<!-- offset 과 cursor — 수집 중에 데이터가 바뀌면 갈림 -->
* 용어 — cursor · 페이지네이션 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* offset 방식은 수집 중 데이터가 늘거나 줄면 경계가 밀려 중복·누락이 생김. cursor 는 이전 응답이 가리킨 위치를 그대로 따라감
* 같은 쪽을 두 번 읽으면 건수가 어긋남 — 불일치할 때 보는 순서 1번이 이 자리임
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 의 `TODO[full-paginate]`

## d3-1-retry
<!-- 재시도 — 기다릴 것과 포기할 것을 나눔 -->
* 용어 — 백오프 · Retry-After → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* 두 가지 기다림 — 429 는 `Retry-After` 초만큼, 5xx·연결 오류는 0.5초에서 시작해 두 배씩(상한 8초)
* 상한이 있어야 장애가 길어져도 실행이 끝남(`--max-retries`). 무한 재시도는 가장 흔한 실수임
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 의 `TODO[fetch-retry]` · P3-1-2 에서 상한이 실제로 끝내는지 확인

## d3-1-publish
<!-- 발행 — 키는 장비 번호, 전달 확인까지 기다림 -->
* 용어 — 파티션 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / acks → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* 비유 — 등기 우편: 우체통에 넣은 것(보냄)과 수취 확인(받음)은 다름. `acks=all` 이 수취 확인까지 기다리는 설정임
* 전달 판정 상한은 `--delivery-timeout` 기본 120초 — 장애 때 판정이 너무 늦지 않게 줄여 둔 값임
* 빠진 레코드는 요약의 `failed_keys` 로 찾음
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 의 `TODO[publish]`

## d3-1-dlq
<!-- 필수 필드가 없는 레코드 — 발행하지 않고 DLQ 로 보냄 -->
* 용어 — DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* 필수 필드 5개 — `id`·`device_id`·`time`·`updated_at`·`is_deleted`
* 요약의 `dlq` 가 0 이 아니면 CP3-1 은 불일치임 — 원천 데이터를 먼저 봄
* 토픽 안의 깨진 메시지(poison pill)는 여기가 아니라 3-2 consumer 에서 다룬다고 구분해 줌
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 의 `TODO[publish]`(필수 필드 검사)

## d3-1-fault
<!-- 🔴 장애가 켜진 뒤 실패를 성공으로 끝내면 안 됨 -->
* **강사 조작** — 순서 1 첫 실행으로 CP3-1 을 통과한 직후 소스에 장애를 켬(호출 제한 + 일정 확률 500·503). 3-1 실습이 끝날 때 끔. 켜고 끄는 시점을 놓치지 않도록 칠판에 적어 둠
* **짧은 이야기** — ex) 장애 중 재시도가 모두 실패했는데 예외를 삼켜 `rows` 0 요약이 종료 코드 0 으로 나옴 → 다음 단계가 빈 토픽을 소비하고, 이상은 검증 때 건수가 안 맞아서야 드러남
* 수강생이 보게 될 것 — 성공한 재시도는 `rows`·`delivered` 는 같고 `elapsed_sec` 만 늘어남. 두 번 발행했으므로 3-2 의 `messages` 는 두 실행 `delivered` 의 합이 됨
* 용어 — 백오프 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 의 마지막 단계(장애 중 한 번 더 실행)

## d3-1-sym-runtime
<!-- 🧰 Traceback 끝이 `RuntimeError` — REST 재시도 상한을 넘김 -->
* 첫 마디 — «`echo $?` 가 1 인지, `REST_BASE` 값이 맞는지부터 봅시다»
* 확인 명령은 `curl -s "$REST_BASE/health"` — `status` 가 `ok` 인지 봄
* 마지막 줄이 `송신 큐가 20초 동안 비지 않음` 이면 읽기가 아니라 발행 쪽이므로 `KAFKA_BOOTSTRAP` 부터 봄
* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53)
* ⏭ 뒤 실습(이 절 끝) — P3-1-2 고장 내기에서 일부러 이 화면을 만듦

## d3-1-sym-delivery
<!-- 🧰 `전달 실패:` 줄이 이어지고 요약 `failed` > 0 — 브로커가 받지 못함 -->
* 첫 마디 — «첫 `전달 실패:` 줄과 요약 JSON 을 같이 붙여서 Claude 에 물어보세요»
* stderr 앞쪽에 `%3|…|FAIL|` 로 시작하는 줄이 있으면 브로커 접속 자체가 실패한 것 → `KAFKA_BOOTSTRAP` 을 안내받은 주소와 대조
* 토픽 이름은 `<접두사>.readings` 이므로 `PREFIX` 도 같이 확인
* 용어 — acks → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(이 절 끝) — P3-1-1 실행 중 만날 수 있음

## d3-1-ex1-producer
<!-- 🙋 실습 P3-1-1 — producer 전량 수집·발행 완성 -->
* 준비 — VS Code Remote-SSH 로 접속한 실습 호스트의 `~/scenario/day3` 터미널 · 환경변수 `REST_BASE`·`KAFKA_BOOTSTRAP`·`PREFIX` 가 들어 있는지 · 앞 장 git 저장 지점(출발 상태)을 만들었는지
* 단계 — 시간 45분
    - 환경변수 확인(`echo $REST_BASE $KAFKA_BOOTSTRAP $PREFIX`) → `TODO[fetch-retry]`·`TODO[full-paginate]`·`TODO[publish]` 위치와 아래 요구 사항 읽기
    - 에이전트에 규칙·명세(`day3-scenario.md`·`api-spec.md`)와 완료 기준 전달 → 하나 끝날 때마다 `/clear`
    - `python3 producer.py --mode full` 실행 → 요약 확인
    - 강사가 장애를 켜면 한 번 더 실행해 두 요약을 비교(🔴 장)
* 확인 — 요약의 `rows` = `delivered` = 소스 건수, `failed`·`dlq` 0. 장애 중 재실행은 `elapsed_sec` 만 늘고 `rows`·`delivered` 는 같음
* 막힘 — 환경변수가 비어 있음(첫 마디 «`echo $PREFIX` 부터 보세요») · `rows` 가 소스보다 적음(첫 마디 «`next_cursor` 가 null 일 때만 끝내는지 봅시다») · 요약이 안 나오고 Traceback(→ 🧰 `RuntimeError` 장) · 에이전트가 자격 증명을 코드에 적음
* 파일 — `bigdata_src/scenario/day3/producer.py` · `bigdata_src/scenario/docs/day3-scenario.md` · `bigdata_src/scenario/docs/api-spec.md` · `bigdata_src/scenario/checkpoints/day3.md`(CP3-1)

**숙련자(C 수준) 대기 대책**

숙련자(C 수준) 대기 대책 — 에이전트는 3일차 TODO 를 리허설에서 약 2분 23초에 채웠음. 일찍 끝낸 수강생에게 개별로 권함

* «Agentic Coding Part2» #/29~#/33 Superpowers · #/34~#/45 nPTiR 사이클 — 3일차 시나리오에 PRD·tasks 를 붙여 보게 함
* «graphify» 덱 — `~/scenario` 에 그래프를 만들어 «HWM 을 누가 쓰나» 를 물어보게 함(선택)
* 단, 고장 내기·CP 대조는 건너뛰지 않게 함 — 3~4일차 평가의 실체임
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-1-1»

## d3-1-verify
<!-- ✅ 검증 P3-1 — 전량 발행 건수 대조 (CP3-1) -->
* 통과 기준 — `rows` = `delivered` = 소스 건수, `failed` = 0, `dlq` = 0
* 실패 시 되돌아갈 곳 — ① `next_cursor` 가 null 일 때만 끝내는지(`d3-1-cursor`) ② 재시도 중 같은 쪽을 두 번 읽지 않았는지(`d3-1-retry`)
* 통과하면 `git add -A && git commit -m "CP3-1"` 로 저장 지점을 남기게 함
* 용어 — 체크포인트 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d3-1-ex2-break
<!-- 🙋 실습 P3-1-2 — 고장 내기: 닿지 않는 소스 주소 -->
* 준비 — P3-1-1 이 CP3-1 통과 상태(커밋 완료) · 장애는 이 실습이 끝날 때 강사가 끔(그 전까지 켜져 있어도 주소 고장 실험에는 영향 없음, 검증 필요) · 에러 일지(`error-log.md`) 열어 두기
* 단계 — 시간 15분
    - `python3 producer.py --mode full --rest-base http://127.0.0.1:1` 실행 → 약 15초 백오프 뒤 종료 확인
    - `echo $?` 로 종료 코드 확인 → 디버깅 지시문(다섯 요소)으로 Claude 에 진단 요청
    - 옵션을 빼서 원복 → `curl -s "$REST_BASE/health"` 로 `status` 가 `ok` 인지 확인
* 확인 — `RuntimeError` 와 종료 코드 1, 발행 0건 · Claude 가 소스 주소를 원인으로 지목 · 원복 후 `/health` 가 `ok`
* 막힘 — 종료 코드 0 에 `rows` 0 인 요약이 나옴 → `TODO[fetch-retry]` 가 예외를 삼킨 것(첫 마디 «진짜 고장은 이쪽이니 그 구간을 고칩시다») · 원복 후 `--mode full` 을 또 돌려 토픽에 한 벌이 더 쌓임(CP3-1 은 이미 통과) · 에러 일지에 가설을 적지 않고 실행함
* 파일 — `bigdata_src/scenario/day3/producer.py`(`get_json`·`TODO[fetch-retry]`) · `bigdata_src/scenario/checkpoints/day3.md`(CP3-1)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-1-2»

## d3-2-open
<!-- 3-2. 소비와 적재 — consumer · 업로드 · INSERT -->
* 용어 — 컨슈머 그룹 · 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / 커밋 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 스테이징 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* 앞 절(3-1)이 우편함에 넣기였다면, 여기는 꺼내서 파일로 쓰고 장부에 적는 쪽임
* 다섯 단계 중 재실행 안전의 핵심은 «파일을 다 쓴 뒤에 커밋»과 «같은 구간은 같은 파일 이름»임
* ⏭ 뒤 실습(이 절 끝) — P3-2-1(소비) → P3-2-2(업로드·적재) → P3-2-3(고장 내기)
* 막힘 증상 두 개는 뒤의 🧰 장에 있음

## d3-2-batch
<!-- 배치 소비 — 시작 시점의 끝 오프셋까지만 읽고 종료 -->
* 용어 — 오프셋 · 컨슈머 그룹 · 파티션 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 비유 — 우편함에 지금 들어 있는 편지만 꺼내 가고, 이후에 오는 것은 다음 번에 가져가는 것
* 시한이 두 개 — 파티션 할당 대기 `--idle-timeout`, 전체 실행 상한 `--max-seconds`. 넘으면 커밋 없이 실패
* 정상 레코드에 `_batch`·`_partition`·`_offset` 을 덧붙여 씀 — 스테이징 뷰가 최신 한 건을 고를 때 씀
* ⏭ 뒤 실습(이 절 끝) — P3-2-1 의 `TODO[consume-write]`
* 🪜 — 오프셋·그룹이 낯설어 P3-2 가 막힌 수강생에게는 `easy/05-kafka.md` 를 권함(쉬는 시간·방과 후). 실습 토픽과 섞이지 않게 토픽 `<접두사>.easy` 를 따로 씀

## d3-2-poison
<!-- poison pill — 깨진 메시지는 DLQ 로 넘기고 계속 읽음 -->
**말할 것** — 판정·DLQ 전송은 완성본이 해 주므로 «DLQ 로 넘기고 계속 읽는다»는 흐름만 이해시키고 코드 세부로 들어가지 않음.

* 용어 — DLQ · poison pill → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* 가장 중요한 규칙 — DLQ 전달이 확인되기 전에는 커밋하지 않음. 커밋해 버리면 깨진 메시지가 어디에도 남지 않음
* DLQ 헤더에 원래 토픽·파티션·오프셋·사유가 남음 → 원래 위치를 찾아갈 수 있음
* ⏭ 뒤 실습(이 절 끝) — P3-2-1 에서 `decode`·`DeadLetters` 를 «그대로 호출»함

## d3-2-commit-order
<!-- 🔴 커밋이 파일 쓰기보다 먼저 가면 행이 사라짐 -->
* **짧은 이야기** — 택배를 «받았다»고 먼저 서명하고 창고에 넣다가 사고가 나면, 기록상 받은 물건이 창고에 없음. 커밋 = 서명, 파일 쓰기 = 창고에 넣기
* 커밋 후 죽으면 다음 실행이 그 구간을 건너뜀 → CP3-3 에서 건수가 모자람. 커밋 전에 죽으면 다시 읽고 같은 이름으로 덮어쓰므로 안전함
* 건수가 소비 쪽에서 모자라면 커밋 순서부터 봄(불일치 순서 2번)
* 용어 — 커밋 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / fsync → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(이 절 끝) — P3-2-1 의 `TODO[consume-write]` · P3-2-3 에서 커밋 전에 끊긴 소비를 겪음

## d3-2-filename
<!-- 같은 구간은 같은 파일 이름 — 재실행 안전의 바탕 -->
* 시각을 이름에 넣으면 재실행마다 새 파일이 생겨 스테이징에 같은 데이터가 쌓임
* `stage_upload.py` 도 같은 키로 덮어써서 멱등임. 올린 파일은 `loaded/` 로 옮겨짐
* 그래도 중복 행이 남으면 스테이징 뷰가 id 별 한 건으로 흡수함 — 이중 안전장치임
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(이 절 끝) — P3-2-3 에서 `.part` 이름과 새 `.jsonl` 이름을 비교해 확인

## d3-2-staging-view
<!-- 스테이징 뷰 — id 별로 가장 늦게 도착한 한 건만 남김 -->
* 용어 — 스테이징 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / 뷰 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* `updated_at` 을 안 쓰는 이유 — 과거 시각으로 반영된 늦은 변경이 있으면 새 값의 시각이 오히려 작음
* offset 만으로는 못 고름 — Kafka 를 지웠다 다시 만들면 0 부터 다시 세어 이전 값이 이김. 건수는 맞아서 놓치기 쉬움
* 시각 열은 ms 까지 맞춤(Athena 의 Iceberg timestamp 가 ms 까지만 받음) — 3-3 🔴 장과 이어짐
* 이 뷰(`10_staging_latest.sql`)는 완성본이라 실행만 함. 설명할 수 있어야 하는 것은 «왜 id 별 한 건만 남기나»
* ⏭ 뒤 실습(이 절 끝) — P3-2-2 에서 `00_ddl.sql` → `10_staging_latest.sql` 을 한 번 실행

## d3-2-initial
<!-- 초기 적재 — 비우고 채우는 두 문장 -->
* 용어 — Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38) / Athena → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* 열 순서는 적재 테이블 정의를 따름. 시각 변환은 뷰가 이미 했으므로 여기서 다시 하지 않음
* 문장을 따로 떼어 INSERT 만 다시 돌리면 건수가 두 배가 됨 — 3-3 고장 내기의 씨앗임
* ⏭ 뒤 실습(3일차 2~3절) — P3-2-2 의 `TODO[initial-insert]` · P3-3-2 에서 비우지 않은 재적재를 겪음

## d3-2-sym-assign
<!-- 🧰 `파티션 할당 실패` 로 끝남 — 구독한 토픽이 없음 -->
* 첫 마디 — «producer 를 돌린 터미널과 같은 값인지 `echo $PREFIX $KAFKA_BOOTSTRAP` 로 대조해 봅시다»
* 에러 일지 예시 행(`d3-0-error-log` 장)이 바로 이 경우임 — 내 가설과 실제 원인이 다른 전형
* 용어 — 컨슈머 그룹 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(이 절 끝) — P3-2-1 실행 중 만날 수 있음

## d3-2-sym-empty
<!-- 🧰 다시 돌리니 `messages` 0, `file` null — 이미 커밋한 구간이라 정상 -->
* 첫 마디 — «고쳐 달라고 하지 말고 정상인지 판정해 달라고 물어보세요»
* 확인 — producer 를 한 번 더 돌린 뒤 소비하면 그 `delivered` 만큼 `messages` 가 나옴
* 위험 신호 — 에이전트가 그룹 이름을 바꾸거나 오프셋을 되돌리자고 하면 멈추게 함. 처음부터 다시 읽어 같은 데이터가 한 벌 더 쌓임
* 용어 — 컨슈머 그룹 · 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(이 절 끝) — P3-2-1 의 마지막 단계(한 번 더 실행해 `messages` 0 확인)

## d3-2-ex1-consumer
<!-- 🙋 실습 P3-2-1 — consumer 소비와 파일 쓰기 완성 -->
* 준비 — P3-1-1 의 CP3-1 통과 · 환경변수(`PREFIX`·`KAFKA_BOOTSTRAP`) 그대로 · `staging/` 폴더가 비어 있거나 없음
* 단계 — 시간 75분
    - 완성본 함수 `decode`·`DeadLetters`·`next_message`·`commit` 위치 확인 → `TODO[consume-write]` 아래 요구 사항을 에이전트에 전달
    - `python3 consumer.py --prefix <접두사> --out-dir staging` 실행 → 요약 확인
    - 한 번 더 실행해 `messages` 0 이 나오는지 확인(🧰 장)
* 확인 — 첫 실행 요약의 `messages` = 두 번 발행한 `delivered` 의 합(장애 중 재실행분 포함), `dlq` 0 · 재실행은 `messages` 0, `file` null · `staging/` 에 `.jsonl` 파일이 생김
* 막힘 — `파티션 할당 실패`(첫 마디 «발행 때와 같은 `PREFIX` 인가요?») · 에이전트가 커밋을 먼저 하는 코드를 씀(첫 마디 «파일 확정 뒤에 커밋하도록 순서를 다시 읽어 봅시다») · 파일 이름에 시각을 넣음 · 재실행 때 `messages` 0 을 보고 고장이라 오해
* 파일 — `bigdata_src/scenario/day3/consumer.py`(`TODO[consume-write]`) · `bigdata_src/scenario/checkpoints/day3.md`(CP3-2)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-2-1»

## d3-2-ex2-load
<!-- 🙋 실습 P3-2-2 — 업로드와 초기 적재 실행 -->
* 준비 — P3-2-1 의 `staging/` 파일 · 환경변수 `STAGING_BUCKET`·`LAKE_BUCKET`·`GLUE_DB`·`ATHENA_WORKGROUP` 이 들어 있는지 · `~/scenario/day3` 에서 실행
* 단계 — 시간 50분
    - `python3 stage_upload.py --dir staging` → 파일이 `loaded/` 로 이동했는지 확인
    - `python3 run_sql.py sql/00_ddl.sql` → `python3 run_sql.py sql/10_staging_latest.sql` 를 **한 번만** 실행
    - `sql/20_initial_load.sql` 의 `TODO[initial-insert]` 를 채워 실행(`--dry` 로 치환된 문장 먼저 확인 가능)
    - `python3 run_sql.py -e "SELECT count(*) FROM lake.readings"` 로 건수 확인 → 적재 SQL 재실행 후 건수 재확인
* 확인 — 적재 건수 = 소스 건수(CP3-3) · 재실행 후에도 같은 건수 · 올린 파일이 `loaded/` 로 이동
* 막힘 — DDL·뷰를 두 번 실행했다고 걱정함 → 오류 없이 끝나는 것이 정상(`IF NOT EXISTS`·`OR REPLACE`, 리허설 확인) · `DELETE FROM` 을 건너뛰고 INSERT 만 실행해 건수가 두 배(→ P3-3-2 에서 다룸) · 삭제 표시 행 제외 조건을 빠뜨림 · 환경변수가 비어 `${…}` 가 안 채워짐
* 파일 — `bigdata_src/scenario/day3/stage_upload.py` · `bigdata_src/scenario/day3/run_sql.py` · `bigdata_src/scenario/day3/sql/00_ddl.sql` · `sql/10_staging_latest.sql` · `sql/20_initial_load.sql`(`TODO[initial-insert]`) · `bigdata_src/scenario/checkpoints/day3.md`(CP3-3)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-2-2»
* 🪜 — 오류가 아니라 S3·Glue·Athena 자체가 낯설어 멈춘 수강생에게는 `easy/01-s3.md`~`easy/03-athena.md` 를 권함(쉬는 시간·방과 후). 예제는 `easy/` 접두사와 `easy_raw`·`easy_ice` 표만 쓰므로 실습 표 `lake.readings` 와 섞이지 않고, README «지우기» 를 돌리면 원상으로 돌아옴(2026.11.30 `s00` 실측)

## d3-2-ex3-break
<!-- 🙋 실습 P3-2-3 — 고장 내기: 커밋 전에 끊긴 소비 -->
* 준비 — P3-2-2 가 CP3-3 통과 상태(커밋 완료) · `staging/` 상태를 기록해 둠
* 단계 — 시간 15분
    - `python3 producer.py --mode full` 로 새 구간 발행 → `delivered` 기록
    - `python3 consumer.py --prefix <접두사> --out-dir staging --max-seconds 0` 실행 → 시한 초과 확인
    - `ls staging` 으로 남은 `.part` 이름 기록 → 디버깅 지시문으로 Claude 에 진단 요청
    - 상한 옵션을 뺀 `python3 consumer.py --prefix <접두사> --out-dir staging` 재실행
* 확인 — 고장 실행이 `시한 초과 — 오프셋을 커밋하지 않았다: --max-seconds 초과` 로 끝남 · 원복 실행의 `messages` = 직전 `delivered` · 새 `.jsonl` 이름 = 남았던 `.part` 에서 확장자만 뺀 이름
* 막힘 — 고장 실행 요약이 «정상»처럼 보임(종료 코드 확인) · 원복 전에 `.part` 이름을 기록하지 않아 비교 불가 · 새 파일을 올려도 CP3-3 건수가 그대로인지 걱정함(첫 마디 «스테이징 뷰가 id 별 1건으로 흡수합니다») · 원복 소비가 `파티션 할당 실패` 로 끝남 — 고장 실행을 강제로 끊었을 때(터미널 닫기·`kill -9`)만 끊긴 소비가 약 45초 그룹을 떠나지 않음(리허설 재현, Issue55). 이때는 **약 1분 기다린 뒤 같은 명령**. 시한 초과로 끝난 고장 실행은 그룹을 떠나므로 곧바로 원복해도 됨(2026.11.29 실측)
* 파일 — `bigdata_src/scenario/day3/consumer.py` · `bigdata_src/scenario/day3/producer.py` · `bigdata_src/scenario/checkpoints/day3.md`(CP3-2·CP3-3)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-2-3»

## d3-2-verify
<!-- ✅ 검증 P3-2 — 소비 건수와 적재 건수 대조 (CP3-2·CP3-3) -->
* 재실행이면 CP3-2 는 `messages` 만 봄 — 끝 오프셋 합은 첫 실행에만 기준이 됨(슬라이드 3번 항목의 괄호 설명). 3-3 정합성 표의 «토픽 오프셋 (첫 실행)» 행과 같은 말임
* 통과 기준 — `messages` = 발행 수, `dlq` 0 · 적재 `count(*)` = 소스 건수
* 실패 시 순서 — ① 끝 오프셋 전에 멈춤 ② 커밋이 파일 쓰기보다 먼저 ③ `dlq` > 0 이면 DLQ 헤더 `src_offset`·`error` ④ 적재가 많으면 같은 파일 중복 업로드 ⑤ 적재가 적으면 삭제 제외 조건·시각 변환
* 통과하면 `git add -A && git commit -m "CP3-3"` 로 저장 지점을 남기게 함

## d3-3-open
<!-- 3-3. 정합성 검증 -->
* 비유 — 이삿짐을 옮긴 뒤 상자 수와 목록을 대조하는 것
* 용어 — 정합성 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(이 절 끝) — P3-3-1 에서 대조 쿼리를 쓰고 P3-3-2 에서 고장을 잡아냄

## d3-3-open-2
<!-- 3-3. 정합성 검증 (2/2) -->
* 합계 대조인 이유 — 건수만 맞고 값이 틀린 경우를 잡기 위함. sensor1 합은 소수 둘째 자리까지 같아야 함
* 이 절의 증상 — `count(*)` 가 소스의 두 배·중복 id 가 전부 나옴(🧰 장) · 건수는 맞는데 값이 다르면 오진 사례 장
* 용어 — Athena → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* ⏭ 뒤 실습(이 절 끝) — P3-3-1 의 `TODO[verify-queries]`

## d3-3-source
<!-- 기대값은 고정하지 않고 소스에서 구함 -->
* 대조 쪽도 전량 조회 규칙(cursor 끝까지)을 그대로 써야 함 — 대조 쪽이 누락되면 대조가 무의미함
* 삭제 표시 행은 적재에서 빠지는 게 맞으므로 소스 쪽 대조도 삭제 표시 행을 뺀 기준으로 맞춤
* 시각은 ms 까지만 비교함(원본 µs 와 스테이징 ms 의 자리를 맞춤)
* ⏭ 뒤 실습(이 절 끝) — P3-3-1 의 첫 단계(소스 전량 응답 모으기)

## d3-3-ms-trap
<!-- 🔴 시각을 ms 로 자르는 방식이 다르면 최신 시각이 어긋남 -->
* **짧은 이야기** — 건수와 id 합은 다 맞는데 `updated_at` 비교만 틀림. 변환 함수가 반올림해서 ms 가 한 칸 달라졌고, 비교 로직을 의심하다 시간만 보냄
* 뷰 파일 주석에 같은 함정이 실측으로 적혀 있음
* 건수 위주의 체크포인트로는 안 잡히는 종류라는 점이 포인트임(P3-4-2 와 같은 교훈)
* 용어 — 타임스탬프 → [부록 A-3 «값·시각·분석»](05-appendix.html#/6)

## d3-3-misdiag
<!-- 오진 사례 — 비교 로직을 의심했으나 비교값이 이미 달랐음 -->
* 실측 경로 — 증분 MERGE 시험에서 소스와 값이 다른 행 50건 → 조건 로직 의심 → 사실은 µs 가 ms 로 잘림(`…55.883691Z` → `…55.883`)
* Claude 에도 불일치 행 하나의 소스 값·적재 값 두 줄을 먼저 주라고 안내함
* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(이 절 끝) — P3-3-1 에서 불일치가 나오면 이 순서로 진단

## d3-3-offset
<!-- 토픽 오프셋 — 소비 건수와 발행 건수를 잇는 고리 -->
* 재실행이면 토픽에 이전 분이 남아 `end_offsets` 합은 기준이 안 됨 — `messages` 만 봄
* 발행과 소비 수가 다르면 소비가 끝 오프셋 전에 멈췄거나 DLQ 로 빠진 건을 먼저 봄
* 용어 — 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ↩ 앞 검증(3일차 2절) — d3-2-verify 장 3번 항목과 같은 말임

## d3-3-order
<!-- 불일치할 때 보는 순서 — 위에서부터 봄 -->
* ① CP3-1 ≠ 소스 · ② CP3-2 < CP3-1 · ③ `dlq` > 0 · ④ CP3-3 > 소스 · ⑤ CP3-3 < 소스 · ⑥ 중복 id·삭제 행 잔존
* 이 순서는 체크포인트 문서(`checkpoints/day3.md`)의 «불일치할 때 보는 순서»와 같음
* Claude 에 물을 때도 «몇 번인지 먼저 말하라»고 시키면 진단이 정돈됨
* ⏭ 뒤 실습(이 절 끝) — P3-3-1 · P3-3-2 에서 직접 번호를 지목함

## d3-3-ex1-verify
<!-- 🙋 실습 P3-3-1 — 대조 쿼리 작성과 검증 자동화 -->
* 준비 — P3-2-2 가 CP3-3 통과 상태 · 소스 응답을 모을 스크립트나 작업 폴더 · `python3 run_sql.py` 사용 가능
* 단계 — 시간 55분
    - 소스 전량 응답을 모아 건수·고유 id 수·id 합·sensor1 합 계산(삭제 표시 행 제외 기준)
    - `sql/60_consistency.sql` 의 `TODO[verify-queries]` 작성 — 건수·고유 id·id 합·sensor1 합·최대 `updated_at`·중복 id 목록·삭제 표시 잔존 수
    - `python3 run_sql.py sql/60_consistency.sql` 실행 → 두 숫자를 나란히 대조
    - 대조 스크립트를 에이전트에 맡김
* 확인 — 건수·id 합 일치 · sensor1 합 소수 둘째 자리까지 일치 · 중복 id 0행 · 삭제 표시 잔존 0
* 막힘 — 소스 쪽을 한 쪽만 읽어 건수 불일치(첫 마디 «소스를 모을 때도 cursor 끝까지 읽었나요») · 삭제 표시 행을 한쪽만 빼서 어긋남 · sensor1 합의 반올림 자리 차이
* 파일 — `bigdata_src/scenario/day3/sql/60_consistency.sql`(`TODO[verify-queries]`) · `bigdata_src/scenario/checkpoints/day3.md`(CP3-4)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-3-1»

## d3-3-verify
<!-- ✅ 검증 P3-3 — 네 숫자가 소스와 같은가 (CP3-4) -->
* 통과 기준 — 건수·id 합 일치, sensor1 합 소수 둘째 자리까지 일치, 중복 id 0행, 삭제 행 잔존 0
* 실패 시 — 중복 id 가 나오면 ④(같은 파일 중복 업로드나 비우지 않은 재적재), 삭제 행이 남으면 적재 조건과 스테이징 뷰 확인
* 통과하면 `git add -A && git commit -m "CP3-4"`

## d3-3-sym-double
<!-- 🧰 `count(*)` 가 소스의 두 배 — 비우지 않고 다시 적재함 -->
* 원인 — 문장을 하나씩 따로 실행하다 `DELETE FROM` 을 건너뛰고 INSERT 만 다시 돌린 경우가 흔함 → 불일치 순서 ④
* 첫 마디 — «실행한 SQL 문장을 순서대로 적어서 Claude 에게 보여 주세요»
* 확인 — `20_initial_load.sql` 을 첫 문장 `DELETE FROM lake.readings;` 부터 다시 실행하고 건수를 봄
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(이 절 끝) — P3-3-2 에서 이 화면을 일부러 만듦

## d3-3-ex2-break
<!-- 🙋 실습 P3-3-2 — 고장 내기: 비우지 않은 재적재 -->
* 준비 — P3-3-1 이 CP3-4 통과 상태(커밋 완료) · 고장 전 건수 기록
* 단계 — 시간 15분
    - `20_initial_load.sql` 의 INSERT 문장만 한 번 더 실행(`DELETE FROM` 은 건너뜀)
    - `python3 run_sql.py sql/60_consistency.sql` 실행 → 건수 두 배·중복 id 확인
    - 디버깅 지시문으로 Claude 에 진단 요청 — 「불일치할 때 보는 순서」 몇 번인지와 가설 3개를 먼저 말하게 하고 테이블은 아직 고치지 않게 함
    - `20_initial_load.sql` 을 `DELETE FROM` 부터 다시 실행해 원복
* 확인 — 고장 상태에서 건수 두 배·중복 id 가 모든 id 에 대해 나옴 · Claude 가 불일치 순서 ④를 지목 · 원복 후 CP3-3·CP3-4 가 다시 일치
* 막힘 — 고장을 만들지 못함(INSERT 를 실행 안 함·`DELETE FROM` 까지 같이 실행) · Claude 가 «테이블을 고치겠다»며 바로 수정에 들어감(첫 마디 «고치기 전에 가설부터 받기로 했습니다») · 원복 후 건수 재확인을 빠뜨림
* 파일 — `bigdata_src/scenario/day3/sql/20_initial_load.sql` · `bigdata_src/scenario/day3/sql/60_consistency.sql` · `bigdata_src/scenario/checkpoints/day3.md`(CP3-3·CP3-4, 불일치 순서 4번)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-3-2»

## d3-4-open
<!-- 3-4. ELT 변환 -->
* 용어 — ELT → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / CTAS → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* 비유 — 원본 사진은 보관하고, 보정본은 사본으로 만드는 것. 원본이 남아 있어 언제든 다시 만들 수 있음
* 변환은 Athena SQL(CTAS·View)로 하고 dbt 는 이 과정에서 쓰지 않음
* ⏭ 뒤 실습(이 절 끝) — P3-4-1 · P3-4-2

## d3-4-open-2
<!-- 3-4. ELT 변환 (2/2) -->
* 뒤의 🧰 장(이미 있음 오류) · 🔴 장(0 으로 채움)이 각각 대응함
* ⏭ 뒤 실습(이 절 끝) — P3-4-1(만들기) · P3-4-2(결측을 0 으로 해 보기)

## d3-4-missing
<!-- 결측 `-1` 과 이상치 — 지우지 않고 NULL 로 바꿔 평균에서 뺌 -->
* 용어 — 결측 · NULL → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* 이상치는 이 단계에서 지우지 않음 — 처리 방침을 정하고 판단이 필요한 값은 표시만 함
* 결측 행 정의 — 센서·모터 6개 중 하나라도 `-1` 인 행. 그 수를 `missing_rows` 로 따로 셈
* ⏭ 뒤 실습(이 절 끝) — P3-4-1 의 `TODO[elt-ctas-view]`

## d3-4-zero-trap
<!-- 🔴 결측을 0 으로 채우면 평균이 낮아짐 -->
* **짧은 이야기** — ex) 한 장비의 평균 센서값이 어느 날 갑자기 낮아져 «장비 이상»으로 보고되는데, 사실은 결측을 0 으로 채웠을 뿐임. 건수 검증은 전부 통과함
* 평균만 보면 결측 비율이 보이지 않음 — `missing_rows` 를 함께 봐야 함
* 같은 장비의 평균을 0 치환과 NULL 치환으로 나란히 계산하면 차이가 바로 보임
* 용어 — NULL · 결측 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(이 절 끝) — P3-4-2 에서 이 고장을 직접 만들고 CP3-5 가 못 잡음을 확인

## d3-4-ctas
<!-- 원본에서 갈라지는 두 산출물 — 굳힌 테이블과 계산하는 뷰 -->
* 용어 — CTAS · 뷰 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* 비유 — 계산해 둔 요약표(테이블)와 계산식만 적어 둔 메모(뷰)
* 이번 산출물은 테이블 `device_daily_stats` 와 뷰 `v_device_latest` 두 개
* 통계 테이블은 적재 테이블이 원본이므로 원본을 다시 적재하면 통계도 다시 만들어야 함
* ⏭ 뒤 실습(이 절 끝) — P3-4-1 에서 둘 다 만듦

## d3-4-ex1-elt
<!-- 🙋 실습 P3-4-1 — 일별 통계 CTAS 와 최신 위치 뷰 만들기 -->
* 준비 — P3-3-1 이 CP3-4 통과 상태(커밋 완료) · `sql/50_elt_ctas_view.sql` 의 TODO 텍스트를 읽을 수 있음 · `LAKE_BUCKET` 환경변수
* 단계 — 시간 30분
    - TODO 텍스트의 열 정의 확인 — `device_id`·`day`·`records`·`sensor1_avg`·`sensor2_avg`·`sensor3_avg`·`missing_rows`·`fail_rows`
    - 결측 `-1` 을 NULL 로 바꾸는 규칙을 에이전트에 전달 → CTAS 작성·실행(`DROP TABLE IF EXISTS` 후 CTAS)
    - 뷰 `v_device_latest`(`device_id`·`latest_id`·`latest_time`) 작성·실행
    - 통계 `records` 합과 적재 건수 대조
* 확인 — 일별 통계 `records` 합 = 적재 건수(CP3-5) · 뷰는 장비 번호 1~5 만큼의 행을 냄
* 막힘 — CTAS 를 다시 돌려 «이미 있음» 오류(첫 마디 «CTAS 는 덮어쓰지 않으니 DROP 먼저입니다») · 날짜 기준을 `time` 이 아닌 다른 열로 잡아 합이 어긋남 · 에이전트가 적재 원본까지 DROP 하려 함(즉시 중단)
* 파일 — `bigdata_src/scenario/day3/sql/50_elt_ctas_view.sql`(`TODO[elt-ctas-view]`) · `bigdata_src/scenario/checkpoints/day3.md`(CP3-5)
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-4-1»
* 🪜 — CTAS 가 낯선 수강생에게는 `easy/04-iceberg.md` 를 권함(20행 표를 CTAS 로 Iceberg 표로 만드는 것부터 봄)

## d3-4-verify
<!-- ✅ 검증 P3-4 — 일별 통계 건수 합이 적재 건수와 같은가 (CP3-5) -->
**말할 것** — CP3-5 는 건수만 보는 검증임. 값이 맞는지는 이어지는 P3-4-2 고장 내기에서 확인한다고 예고함.

* 통과 기준 — 통계 `sum(records)` = 적재 `count(*)` · 뷰의 장비 행 수 1~5 · NULL 처리로 행이 빠지지 않음
* 실패 시 순서 — 적재 건수 자체(CP3-3 ④·⑤)를 먼저 → 그다음 집계 열의 날짜 기준(`time` 의 날짜)
* 통과하면 `git add -A && git commit -m "CP3-5"` — P3-4-2 원복의 기준점이 됨

## d3-4-sym-exists
<!-- 🧰 CTAS 재실행이 «이미 있음» 오류 — 같은 이름 테이블이 남음 -->
* 해결 — `DROP TABLE IF EXISTS lake.device_daily_stats` 뒤에 CTAS 를 다시 실행, 뷰는 `CREATE OR REPLACE VIEW`
* 지워도 되는 것은 적재 원본에서 다시 만드는 파생 테이블뿐임. 적재 원본 `lake.readings` 는 지우지 않음 — 에이전트가 DROP 대상을 넓히면 멈추게 함
* Claude 에 줄 것 — 실행한 SQL · 오류 메시지 전체 · 지워도 되는 테이블인지
* 용어 — CTAS → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ↩ 앞 실습(이 절 앞) — P3-4-1 의 재실행에서 만남
* ⏭ 뒤 실습(이 절 끝) — P3-4-2 의 재실행에서도 만남

## d3-4-ex2-break
<!-- 🙋 실습 P3-4-2 — 고장 내기: 결측을 0 으로 -->
* 준비 — P3-4-1 이 CP3-5 통과 상태 · 고장 전 평균을 기록할 곳
* 단계 — 시간 10분
    - `SELECT avg(sensor1_avg) FROM lake.device_daily_stats;` 로 고장 전 평균 기록
    - 변환식에서 `-1` 을 NULL 대신 0 으로 한 곳 바꿈 → 통계 테이블을 지우고 CTAS 재실행
    - CP3-5 대조 → 기록한 평균과 비교 → Claude 에 진단 요청
    - `git restore` 로 원복 후 재생성
* 확인 — 고장 상태에서 CP3-5 는 통과하고 평균만 낮아짐 · 원복 후 평균이 고장 전 기록과 같음 · 내려간 폭은 대략 «결측 비율 × 평균값»
* 막힘 — 고장 전 평균을 기록하지 않아 비교 불가 · CTAS 를 지우지 않고 재실행해 «이미 있음» 오류 · 원복 전에 P3-4-1 결과를 커밋하지 않음
* 파일 — `bigdata_src/scenario/day3/sql/50_elt_ctas_view.sql` · `bigdata_src/scenario/checkpoints/day3.md`(CP3-5)
* 원복 파일은 `sql/50_elt_ctas_view.sql` — 고장 전에 P3-4-1 결과를 커밋했는지(`git status` 깨끗함) 먼저 확인시킴. 안 했으면 고장 전에 `git add -A && git commit -m "CP3-5"`
* 🙋 실습 노트 — `lab/03-day3-lab.md` «P3-4-2»

## d3-5-open
<!-- 3-5. 닫는 절 — 3일차 정리 -->
* 다섯 단계 복습 — 발행 · 소비·업로드 · 적재 · 검증 · ELT
* 체크포인트 CP3-1 ~ CP3-5 가 모두 통과인지 수강생과 확인함
* 적재 결과가 4일차 증분 이관이 이어받는 기준선이 됨

## d3-5-wrap
<!-- 3일차 산출물 — 4일차에 이어받는 것 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* `hwm.json` 은 3-1 전량 실행이 남기고, `.gitignore` 에 있어 git 으로 되돌리지 않는 운영 상태임
* 4일차 쓰임 — 증분 수집·배치 Task 의 바탕 · MERGE 입력 · 증분 MERGE 의 대상 · end-to-end 점검의 대상
* ⏭ 뒤 실습(4일차) — P4-0 에서 출발 상태를 확인함

## d3-5-day4-preview
<!-- 🎬 4일차 예고 — 변경분만 옮기는 증분 이관 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* 4일차는 삭제 표시까지 반영하는 MERGE 와 Airflow DAG 로 자동화함
* 오늘의 에러 일지는 4-4 회고에서 1건씩 공유하니 가져오라고 안내함
* 마무리 — 🙋 실습 노트 0부 «0-9 끝날 때»: 오늘 통과한 체크포인트까지 저장 지점을 남겼는지(`git status` 가 깨끗한지) 보고 → Claude `/exit` → VS Code 창 닫기
