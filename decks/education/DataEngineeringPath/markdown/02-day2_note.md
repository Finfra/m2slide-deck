## d2-cover
<!-- 2일차 — 수집, 오케스트레이션, DataOps, AI 에이전트 입문 -->
* 시작 — 🙋 실습 노트 0부 «0-9 아침»: `de-<학번>` 접속 → `scenario` 열기 → `echo "$PREFIX" "$REST_BASE"` 에 값이 나오는지 확인. 서버는 강사가 미리 켜 둠

## d2-mg
<!-- 수집 — 깨진 메시지 한 건이 DLQ 로 빠짐 -->
**말할 것** — 영상은 그림만 보고 넘어감. 깨진 메시지가 DLQ 로 빠져도 뒤의 정상 메시지는 계속 흐른다는 장면만 짚고, 원리는 2-4 에서 다시 설명함

* 용어 — DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)

## d2-0-link-from-day1
<!-- 🔗 1일차에서 이어받는 것 — 이관 전략과 HWM -->
* 용어 — HWM · 증분 이관 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d2-0-goals
<!-- 2일차 목표 — 수집에서 AI 에이전트까지 네 질문 -->
* ⏭ 뒤 실습(2~4일차) — 수집 P3-1-1 · 전달 P3-2-1 · 운영 P4-3-1 · 에이전트 P2-7-1 에서 각각 직접 씀

## d2-1-sec
<!-- 2-1. 데이터 수집 아키텍처 및 전략 -->
* 용어 — 배치 · 스트리밍 → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 REST 변경분을 직접 수집함

## d2-1-collect-modes
<!-- 지연 계단 — 처리 단위가 작아질수록 응답이 빨라짐 -->
* 적합한 경우 — 배치(분~시간)는 일 단위 집계·대량 이관 · 마이크로배치(초~분)는 준실시간 적재 · 스트리밍(밀리초~초)은 이상 감지·즉시 알림. 셋은 우열이 아니라 지연과 운영 복잡도의 교환
* 용어 — 마이크로배치 → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d2-1-push-pull
<!-- Push 와 Pull — 누가 먼저 움직이는가 -->
* 용어 — 폴링 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(3~4일차) — P3-1-1 에서 Pull 수집기를 만들고, P4-1-2 에서 HWM 이후만 가져오는 증분 발행으로 확장함

## d2-1-event-driven
<!-- Event Driven Architecture — 변화가 신호가 됨 -->
* 용어 — 이벤트 · 토픽 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)

## d2-1-rest-structure
<!-- REST API 수집 — 요청과 응답의 구조 -->
* 용어 — REST API → [부록 G-1 «개발 도구»](05-appendix.html#/53) / JSON → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4) / HTTP 상태 코드 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ↩ 앞 실습(1일차 6절) — P1-6-4 에서 REST 호출과 응답 대조를 이미 해 봄
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 같은 응답을 코드로 읽음

## d2-1-pagination
<!-- 페이지네이션 — offset 과 cursor -->
* 용어 — 페이지네이션 · 커서 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(3일차) — P3-1-1 의 `full-paginate` 에서 끝 표시가 나올 때까지 넘기는 코드를 완성함

## d2-1-offset-shift
<!-- 🔴 offset 은 수집 도중의 변경에 밀림 -->
* ⏭ 뒤 실습(3일차) — P3-1-1 의 전량 수집이 중복·누락 없이 끝났는지 요약의 건수로 대조함

## d2-1-retry-backoff
<!-- 호출 제한과 재시도 — 지수 백오프 -->
* 용어 — 지수 백오프 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* 장의 «1초, 2초, 4초» 는 개념 예시임. 실습 `producer.py` 는 0.5초에서 시작해 두 배씩 늘고 상한이 8초임(5회 합 15.5초 · 2026.11.29 실측 15.69초)
* ⏭ 뒤 실습(3일차) — P3-1-1 의 `fetch-retry` 에서 구현하고, P3-1-2 에서 닿지 않는 주소로 백오프 뒤 종료되는 것을 확인함

## d2-1-collect-solutions
<!-- 수집 솔루션 지도 — 원천 종류별로 도구가 갈림 -->
* 용어 — Kafka Connect · DMS → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-1-collect-principles
<!-- 수집 설계 원칙 — 3일차 구현의 전제 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 이 원칙을 REST → Kafka 수집기로 구현함

## d2-2-sec
<!-- 2-2. Kafka 핵심 컴포넌트와 솔루션 소개 -->
* 용어 — Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)

## d2-2-kafka-what
<!-- Kafka 란 — 택배 물류센터에 비유 -->
* 용어 — Producer · Consumer · 토픽 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 Producer, P3-2-1 에서 Consumer 를 직접 완성함
* 🪜 — 이 장이 낯선 수강생에게는 `easy/05-kafka.md` «따라잡기 05 — Apache Kafka» 를 권함. 10건을 발행·소비하고 같은 그룹으로 다시 읽으면 0건인 것(그룹이 위치를 기억)을 봄. 쉬는 시간·방과 후에 20행 예제를 복사·붙여넣기로 따라 하는 분량이고 시나리오 정답은 들어 있지 않음

## d2-2-why-kafka
<!-- 왜 Kafka 인가 — 로그형과 큐형의 차이 -->
* 용어 — 메시지 큐 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)

## d2-2-kafka-architecture
<!-- 구성요소 — Broker, Topic, 복제 -->
* 용어 — Broker · KRaft → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / 복제 → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9) / ISR → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)

## d2-2-topic-partition
<!-- Topic 과 Partition — 병렬성의 단위 -->
* 용어 — 파티션 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — P3-2-1 의 Consumer 가 파티션별로 읽는 구조의 바탕임

## d2-2-producer-key
<!-- Producer — 키가 파티션을 정함 -->
* 용어 — 파티션 키 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — P3-1-1 의 `publish` 에서 키를 붙여 발행함

## d2-2-producer-acks
<!-- Producer 신뢰성 설정 — acks 와 멱등 -->
* 용어 — acks → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(3일차) — P3-1-1 의 `publish` 에서 `acks=all` 과 멱등 설정으로 «브로커가 받았다» 를 기준으로 셈

## d2-2-retry-duplicate
<!-- 🔴 재시도는 중복을 만듦 -->
* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(3~4일차) — P3-2-2 에서 적재 SQL 을 재실행해도 건수가 같음을 확인하고, P4-2-1 에서 MERGE 를 직접 채움

## d2-2-consumer-group
<!-- Consumer 와 Consumer Group — 파티션을 나눠 읽음 -->
* 용어 — 컨슈머 그룹 · 리밸런스 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — P3-2-1 의 consumer 가 이 그룹 단위로 읽은 위치(커밋)를 기억함

## d2-2-offset-commit
<!-- Offset 과 커밋 — 어디까지 읽었나 -->
* 용어 — 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / 커밋 · 전달 보장 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(3일차) — P3-2-1 에서 파일 확정 뒤 커밋, P3-2-3 에서 커밋 전에 끊긴 소비를 다시 돌려 봄

## d2-2-auto-commit
<!-- 자동 커밋과 수동 커밋 — 기본값의 함정 -->
* ⏭ 뒤 실습(3일차) — P3-2-1 에서 파일을 쓰고 확정한 다음에 커밋하도록 구현함

## d2-2-demo-kafka-produce
<!-- 🖥️ 시연 D2-2-1 — 생산 명령과 키 확인 -->
시연 절차(약 4분, 사전 구성된 Kafka · `$BOOTSTRAP` 환경변수는 실습 호스트에 미리 들어 있음)

1. `kafka-topics.sh --describe --topic demo-topic` — PartitionCount(파티션 수)와 파티션별 Leader 를 짚음
2. `kafka-console-producer.sh` 실행 — `parse.key=true`·`key.separator=:` 로 «키:값» 형식임을 알림
3. 한 줄씩 입력(`1:{"id":1,"sensor1":80.1}` · `2:{"id":3,"sensor1":81.0}`) — 키는 장비 번호이고, 끝은 Ctrl-C. 빈 줄에서 Enter 를 치면 `No key separator found` 예외로 멈춤(`parse.key=true` 는 모든 줄에 `:` 를 요구) — 앞 줄은 이미 보내졌으니 명령을 다시 실행해 이어 가면 됨
4. 같은 키 줄을 몇 개 더 넣어 둠 — 다음 장 소비 시연에서 같은 키가 같은 파티션에 모이는지 보려는 준비

* 따라 하기 — 2일차 시연(Kafka · CDC · Airflow · 규칙 파일)은 수강생이 자기 서버에서 실습 노트 `80-demo` 의 같은 번호 절로 따라 할 수 있음(선택). 시연 중이든 쉬는 시간이든 되지만 오후 P2-7-1 · P2-7-2 가 먼저라고 한 번 말해 둠

* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / 파티션 키 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — 이 생산 명령의 짝이 P3-1-1 의 Python producer 임
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-2-1»

## d2-2-demo-kafka-consume
<!-- 🖥️ 시연 D2-2-2 — 소비 그룹과 오프셋 확인 -->
시연 절차(약 5분)

1. `kafka-console-consumer.sh` 를 `--group demo-group --from-beginning` 으로 실행 — `print.key`·`print.partition` 으로 키와 파티션이 같이 찍힘. 같은 키가 같은 파티션에 모이는지 짚음
2. 다른 터미널에서 `kafka-consumer-groups.sh --describe --group demo-group` — CURRENT-OFFSET(읽은 곳) · LOG-END-OFFSET(끝) · LAG(차이, 다 읽으면 0)
3. 소비 터미널을 Ctrl-C 로 끊고 같은 명령을 다시 실행 — 커밋 위치부터 이어 읽음. `--from-beginning` 은 커밋 위치가 없을 때만 효력
4. `--reset-offsets --to-earliest --dry-run` — 재처리 계획만 보여 줌. 실제 반영은 `--execute` 이고 그룹이 멈춰 있어야 함

* 용어 — 컨슈머 랙 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3일차) — P3-2-3 에서 커밋 전에 끊긴 소비를 다시 돌리는 상황과 연결됨
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-2-2»

## d2-2-aws-streaming
<!-- AWS 스트리밍 서비스 — Kafka 와 무엇이 같고 다른가 -->
* 용어 — MSK · Kinesis · Firehose → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-2-scenario-role
<!-- 시나리오에서의 역할 — Producer 와 Consumer 분리 -->
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 Producer, P3-2-1 에서 Consumer 를 에이전트와 함께 완성함

## d2-3-sec
<!-- 2-3. 변경 데이터 캡처(CDC) -->
* 용어 — CDC · 트랜잭션 로그 → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-3-cdc-compare
<!-- 세 방식 비교 — 쿼리, 로그, 트리거 -->
* 용어 — 트리거 → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d2-3-cdc-log
<!-- 로그 기반 CDC — 변경 로그를 따라 읽음 -->
* 용어 — 트랜잭션 로그 → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-3-cdc-tools
<!-- Debezium 과 AWS DMS — 스냅샷 뒤에 변경을 잇는 도구 -->
* 용어 — Debezium · binlog · 복제 슬롯 → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33) / 스냅샷 → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)

## d2-3-cdc-demo-arch
<!-- 🖥️ 시연 D2-3-1 — CDC 구성: MySQL 변경을 PostgreSQL 로 -->
🧾 2026.11.25 에 넣은 시연 — «MySQL 변경 → Kafka → PostgreSQL». 시연은 `s00` 의 `~/demo/D2-3_cdc-demo/` 에서 함(원본 `bigdata_src/setup/docker/cdc-demo/` — README 에 순서·설계 메모)

* 강의 전날 `s00` 에서 `./cdc.sh up && ./cdc.sh register && ./cdc.sh verify` 로 5항목 ✅ 확인 후 `./cdc.sh down` → 당일 아침 `up` 만 해 둠(이미지 받는 시간 제거 · 2026.11.29 `s00` 첫 `up` 132초)
* 메모리 약 1.5GB — 수강생 호스트에도 파일은 놓여 있어 따라 할 수 있음(실습 노트 `80-demo`). 따라 했으면 `./cdc.sh down` 을 안내함
* «PostgreSQL 이 원천이면?» 질문 → 슬롯(`wal_level=logical`) 한 줄로 답하고, 슬롯 방치 위험은 앞 장 `d2-3-cdc-tools` 로 되돌아감
* 용어 — Kafka Connect → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33) / upsert → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-3-1»

## d2-3-cdc-demo-config
<!-- 🖥️ 시연 D2-3-2 — 커넥터 등록과 첫 스냅샷 -->
시연 절차(약 3분)

1. `s00` 터미널 두 개 — 왼쪽 `~/demo/D2-3_cdc-demo` 에서 명령, 오른쪽은 `./cdc.sh check` 결과를 띄워 둠
2. `./cdc.sh register` → 둘 다 `RUNNING / task: RUNNING`
3. `./cdc.sh check` → 3건(10001·10002·10003)이 이미 와 있음을 짚음 — «등록만 했는데 왜 있나» = 스냅샷
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-3-2»

## d2-3-cdc-demo-run
<!-- 🖥️ 시연 D2-3-3 — insert·update·delete 가 그대로 옮겨짐 -->
시연 절차(약 5분)

1. `./cdc.sh change` → 바로 `./cdc.sh check` — 10001 81.5 · 10002 없음 · 10004 추가
2. `./cdc.sh events` — `u` 줄의 before/after 를 확대, 마지막 tombstone 줄을 짚음
3. 여유가 있으면 즉석 변경: `./cdc.sh sql "UPDATE readings SET is_deleted = TRUE WHERE id = 10003"` → `check` 에서 `is_deleted` 가 `t` 로 바뀜 — 다음 장 «삭제 표시» 로 연결
4. 끝나면 `./cdc.sh down`

* 용어 — tombstone → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)
* 장에서 덜어 낸 말(2026.11.26 넘침 해소) — «쿼리 기반이었다면 10002 삭제는 목록에서 빠질 뿐이라 알 수 없음 → 시나리오는 다음 장의 삭제 표시를 씀» 은 말로 함
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-3-3»

## d2-3-cdc-scenario
<!-- 시나리오 연결 — 쿼리 기반 HWM 과 삭제 표시 -->
* 용어 — 논리 삭제 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(4일차) — P4-1-1 에서 HWM 읽기·저장을, P4-2-1 에서 삭제 분기를 포함한 MERGE 를 직접 채움

## d2-4-sec
<!-- 2-4. 스키마 진화 및 오류 처리 -->
* 용어 — DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / Schema Registry → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-4-schema-registry
<!-- Schema Registry — 형식을 등록하고 검사함 -->
* 용어 — 스키마 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5) / Avro → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d2-4-compat-policy
<!-- 호환성 정책 — 무엇을 먼저 올리는가 -->
* 용어 — 스키마 호환성 → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d2-4-dlq-flow
<!-- Dead-Letter Queue — 되돌릴 수 없는 메시지를 빼냄 -->
* 용어 — DLQ · poison pill → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* 앞 절 연결 — 2-4 첫 장의 「깨진 메시지 한 건」이 여기서 이름을 얻음. 일시 오류(재시도)와 영구 오류(DLQ)를 손가락으로 갈라 보여 줌
* ⏭ 뒤 실습(3~4일차) — 3일차 consumer 는 DLQ 전송이 완성된 채 주어지고, 4일차 «DLQ» 장에서 다시 다룸

## d2-4-dlq-record
<!-- DLQ 레코드 설계 — 원문은 그대로, 사유는 헤더로 -->
* 표의 `src_topic`·`src_partition`·`src_offset` 은 「원래 어디서 왔나」 — 사고 대응 때 원본 위치를 찾는 열쇠라고 짚음
* 용어 — 헤더 → [부록 A-3 «값·시각·분석»](05-appendix.html#/6) / 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 비유 — 반송 편지의 봉투 겉면에 붙은 「수취인 불명」 도장

## d2-4-late-arriving
<!-- 지연 도착 데이터 — 늦게 온 편지 처리 -->
* 핵심 질문 — «HWM 이 이미 지나간 시각인데 그 아래 시각의 행이 나중에 보이면?» → 늦게 커밋된 트랜잭션이 원인
* 용어 — HWM · 지연 도착 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(4일차) — P4-2-2 에서 지연 도착을 직접 확인함. 겹침 구간을 넓히는 방법도 4일차

## d2-5-sec
<!-- 2-5. 오케스트레이션과 Airflow -->
* 용어 — cron · 오케스트레이션 → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* 질문 던지기 — «새벽 3시 수집이 실패했는데 아침 9시까지 모르는 경험 있으세요?»

## d2-5-sec-2
<!-- 2-5. 오케스트레이션과 Airflow (2/2) -->
* 앞 장의 cron 대비 표를 다시 가리키며 «사람이 챙기던 순서·재시도·기록을 도구가 맡는다» 한 줄로 정리하고 넘어감

## d2-5-orchestration-tools
<!-- 오케스트레이션 도구 — cron 에서 Airflow 까지 -->
* 표에서 짚을 것 — cron(의존 없는 단일 작업) · Airflow/MWAA(여러 시스템을 잇는 배치, 이 과정) · Step Functions(AWS 서비스만 엮을 때)
* Oozie 는 하둡 시대 도구라 수강생이 처음 들을 수 있음 — «Airflow 의 DAG 와 스케줄에 해당하는 두 역할» 로만 설명
* 용어 — Airflow · MWAA · DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d2-5-airflow-arch
<!-- Airflow 의 역할 분담 — 프로세스마다 하나씩 맡음 -->
* 식당 비유 — 주문을 정하는 홀 매니저(스케줄러) · 조리하는 주방(워커) · 주문 장부(메타데이터 DB)
* 웹 화면은 Airflow 3 에서 API 서버가 냄. 실습은 UI 와 CLI 로 실행 상태를 봄
* DAG 처리기(dag-processor)·Executor(Local·Celery·Kubernetes — 태스크를 어디서 돌릴지 정함)는 이름만 소개하고 깊이 들어가지 않음. 트리거러는 다루지 않음
* 용어 — 스케줄러 · Executor → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d2-5-dag-task
<!-- DAG, Operator, Task — 작업 흐름을 코드로 씀 -->
* 순환 없이 한 방향으로만 흐르는 것이 DAG 의 D·A·G(방향·비순환·그래프)임을 한마디로 풀어 줌
* 용어 — DAG · Operator → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* ⏭ 뒤 실습(4일차) — P4-3-1 에서 `>>` 로 의존성을 직접 이음
* 🪜 — 이 장이 낯선 수강생에게는 `easy/06-airflow.md` «따라잡기 06 — Apache Airflow» 를 권함. 05 편의 손작업을 DAG 하나로 돌리고 화면에서 결과를 봄(실측 약 20초 · 다시 돌려도 건수 그대로). DAG 파일을 넣고 화면에 보일 때까지 약 30초 걸림

## d2-5-dag-skeleton
<!-- 작성 예 — DAG 골격 한눈에 보기 -->
* 값은 실제 시연 DAG(`@daily`·재시도 2회, 실물은 지수 백오프와 transform 태스크가 더 있음)와 같음 · 코드의 `data_interval_start` 가 「재실행해도 같은 값」 이라는 점을 짚음 — 뒤 멱등성 장의 예고
* 용어 — 데코레이터 → [부록 F-4 «운영과 관측»](05-appendix.html#/49)
* ⏭ 뒤 실습(4일차) — P4-3-1 에서 이 모양의 DAG 를 채워 완성함

## d2-5-schedule-backfill
<!-- 스케줄, catchup, backfill — 시간 구간 단위로 돎 -->
* 헷갈리는 둘 — `logical_date` 는 구간 이름표이지 실제 실행 시각이 아님
* HWM 으로 전진하는 DAG 는 구간을 재현하지 못함 → 이 과정의 재처리는 backfill 이 아니라 HWM 되돌리기임(표 아래 마지막 불릿)
* 용어 — catchup · backfill → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45) / HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d2-5-retry-settings
<!-- 재시도, 백오프, 타임아웃 — 실패를 다루는 설정 -->
* 비유 — 전화가 안 받으면 잠시 뒤 다시 걸지만(백오프), 없는 번호면 더 걸지 않음(`AirflowFailException`)
* 용어 — 백오프 · 타임아웃 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(4일차) — P4-3-2 에서 브로커 주소를 틀려 재시도 2회 뒤 실패·알림이 남는 것을 확인함

## d2-5-idempotency
<!-- 멱등성 — 재실행해도 결과가 같음 -->
* 비유 — 엘리베이터 버튼은 열 번 눌러도 한 번 누른 것과 같음
* `datetime.now()` 대신 구간 시작 값을 쓰는 이유 — 재실행 때 입력이 같아야 해서
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(4일차) — P4-2-2 에서 재실행 전후 건수를 비교함

## d2-5-state-location
<!-- 실행 간 상태 — HWM 을 어디에 둘까 -->
* 핵심 한 줄 — «성공이 확인된 뒤에만 전진, 실패하면 이전 값 그대로»
* 로컬 파일은 워커가 여럿이면 서로 다른 값을 보게 되어 깨진다고 짚어 둠
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / XCom → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* ⏭ 뒤 실습(4일차) — P4-1-1 에서 HWM 읽기·저장을 직접 채움

## d2-5-demo-airflow-cli
<!-- 🖥️ 시연 D2-5-1 — DAG 실행과 재시도 명령 -->
시연 절차(약 5분, 사전 구성된 Airflow)

1. `airflow dags list` → `demo_pipeline` 이 보이는지 확인. 목록에서 켜짐·꺼짐 상태를 짚음
2. `airflow dags unpause demo_pipeline` — 꺼진 채로는 실행 요청이 대기만 한다는 점을 먼저 말하고 켬
3. `airflow dags trigger demo_pipeline` 으로 한 번 실행
4. `airflow dags list-runs demo_pipeline` 를 두세 번 쳐서 queued → running → success 로 바뀌는 것을 보여 줌
5. `airflow backfill create …` 의 구간 지정 옵션(`--from-date`·`--to-date`·`--reprocess-behavior failed`)을 읽어 주고 **실행해 둠** — D2-5-2 의 «같은 구간 다시» 에 씀

* 리허설 실측 — 수동 실행 약 12~18초에 success(2026.11.29 재실측 18.2초)(transform 첫 시도 실패 뒤 재시도). 켜면 `scheduled__…` 실행이 하나 더 생김(`@daily`·`catchup=False`) · backfill 은 12-01·12-02 두 실행
* 리허설을 했다면 본 시연 전에 실행 이력과 로그 파일까지 지워 둠 — 안 지우면 당일 `demo_fail_1` Logs 탭에 리허설 시도 줄이 섞임(`demo/00-prep.md` «0-6» 2일차)
* 따라 한 수강생에게는 끝나면 `airflow dags pause demo_pipeline` 으로 끄라고 안내함(80-demo «원래대로»)
* 브라우저 DAG 목록 위쪽의 **Import Error 배지 1** 은 4일차용 미완성 DAG 의 오류 — 정상이라고 말하고 넘어감

* 용어 — Airflow CLI → [부록 F-4 «운영과 관측»](05-appendix.html#/49)
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-5-1»

## d2-5-demo-airflow-log
<!-- 🖥️ 시연 D2-5-2 — 로그와 실패 지점 확인 -->
시연 절차(약 5분)

1. 웹 화면에서 `demo_pipeline` 의 Grid 를 열어 빨간 칸(실패 태스크)을 찾음
2. 그 칸을 눌러 Logs 탭 → 시도 번호와 오류 메시지를 찾아 줌
3. 재시도 사이 간격이 점점 늘어나는 것을 로그 시각으로 확인(리허설 1→2 14초 · 2→3 35초 · 2026.11.29 재실측 15.6초 · 35.5초)
4. 뒤따르는 태스크가 `upstream_failed` 로 표시되는 것을 짚음
5. 같은 구간을 다시 돌려 결과 건수가 같은지 확인(멱등성 장과 연결) — `backfill create … --reprocess-behavior completed`. 파일 시각만 바뀌고 건수 16 → 16

* 강사 사전 준비 — 실패 실행 `demo_fail_1` 을 미리 돌려 둠(`airflow dags trigger demo_pipeline --run-id demo_fail_1 --conf '{"fail": true}'` — `demo/00-prep.md` «0-6» 2일차)
* 다음 장 그림은 사전 개발 환경 화면이라 DAG 가 `demo_fail` 이고 예외가 `ValueError` 임. 실습 호스트에는 `demo_pipeline` 하나뿐이고 로그 끝은 `RuntimeError: 의도한 실패 — 시도 3` 임(2026.11.29 실측) — 읽는 순서(어디서·몇 번·왜)는 같다고 말함
* ⏭ 뒤 실습(4일차) — P4-3-2·P4-3-3 에서 같은 화면으로 직접 확인함
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-5-2»

## d2-6-sec
<!-- 2-6. DataOps 및 모니터링 -->
* 앞 절(Airflow)과의 연결 — 돌게 만드는 것(2-5)에서 믿을 수 있게 만드는 것(2-6)으로 넘어감
* 용어 — DataOps → [부록 F-4 «운영과 관측»](05-appendix.html#/49)
* 질문 던지기 — «배치가 초록불이었는데 결과가 비어 있던 경험 있으세요?»

## d2-6-dataops-principle
<!-- DataOps — 자동화, 테스트, 관측을 파이프라인에 붙임 -->
* 3~4일차의 건수 대조와 알림 확인이 이 원칙을 적용하는 자리임을 예고
* 용어 — DevOps → [부록 F-4 «운영과 관측»](05-appendix.html#/49)
* ⏭ 뒤 실습(3~4일차) — P3-3-1(대조 쿼리) · P4-4-1(End-to-End 점검)

## d2-6-quality-check
<!-- 데이터 품질 검증 — 규칙을 코드로 씀 -->
* 한계도 말함 — 규칙에 없는 이상은 못 잡으므로 다음 장의 관측이 필요
* 용어 — 품질 게이트 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / NULL → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(3~4일차) — P3-3-1 에서 대조 쿼리를 쓰고, 4일차 게이트로 이어짐

## d2-6-observability
<!-- 관측성 네 축 — 계기판에 올릴 것 -->
* 스트림 구간의 신선도는 컨슈머 랙(LAG)으로 봄. 랙이 계속 늘면 알림 대상
* 실패와 지연은 콜백으로 알림을 보냄. 리니지는 OpenLineage 같은 개방형 표준으로 모음
* 용어 — 관측성 · 리니지 → [부록 F-4 «운영과 관측»](05-appendix.html#/49) / 컨슈머 랙 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(4일차) — P4-3-2 에서 실패 알림 기록(`alerts.jsonl`)을 확인함

## d2-6-aws-monitoring
<!-- AWS 모니터링 서비스 — 지표, 이력, 알림 -->
* 접근 거부의 원인을 찾을 때는 CloudTrail 호출 기록부터 본다는 한 줄을 기억하게 함
* Glue Data Quality 는 참고용 — 실습에서는 쓰지 않음
* 용어 — CloudWatch · CloudTrail · SNS → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)

## d2-6-access-control
<!-- 접근 제어 — IAM 과 Lake Formation -->
* Lake Formation 으로 관리하는 테이블은 두 권한을 모두 통과해야 읽힘(계정 설정에 따라 다름) — 질문이 나오면 이 한 줄로 답함
* 실습에서 IAM 은 실습 서버에 붙은 역할로만 만남(1일차 AWS 장에서 이어짐)
* 용어 — IAM · 최소 권한 → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23) / Lake Formation → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d2-6-incident-response
<!-- 사고 대응 — 범위를 재고, 위치를 찾고, 다시 돌림 -->
* 오프셋 확인과 되돌리기는 2-2 시연에서 본 `kafka-consumer-groups.sh --describe`·`--reset-offsets` 임
* 용어 — 오프셋 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(4일차) — P4-3-2 에서 실패 뒤 HWM 이 그대로인지 확인하고 원복 후 재실행함

## d2-7-sec
<!-- 2-7. AI 코딩의 진화와 DE 의 Agent Engineering -->
* 카드의 수치(3일차 약 2분 23초·4일차 약 5분)는 사전 리허설 실측이며 사람이 읽고 판정한 시간은 뺀 값임을 같이 말함
* 용어 — 에이전트 → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)
* 앞 절 연결 — 2-6 까지 「믿을 수 있는 파이프라인」을 봤고, 여기서는 그 코드를 에이전트와 어떻게 안전하게 만드는지 봄

## d2-7-ai-terms-lineage
<!-- AI 용어 ① — 설계 대상이 넓어진 여섯 단계 -->
참고 영상: «LLM 엔지니어링 계보 — 질문 한 줄에서 상주 개체까지» (prj7 제작, 6분 15초, 자막+BGM)

* 저장 경로: `~/_git/___cg/tdd/_mg/motion-direct/evidence/2026.11.01_llm-lineage/v2/llm-lineage_v2.mp4`
* 장면 표: 같은 폴더 `scenario_v4.md`
* 이 장에 맞는 구간
    - 0:16–0:30 여섯 단계 한눈에 — «각 단계는 이전 단계를 대체하지 않고 포함한다»
    - 0:30 Prompt · 1:07 Context · 1:44 Harness · 2:21 Loop · 2:58 Graph · 3:44 Persistent Agent (단계마다 왜·무엇·공부할 것)
* 5:35 이후 fPM 구간은 내부 도구 소개라 강의에서 틀지 않음
* 링크 — 하단 참고 자료 «LLM 툴 진화» #/2 타임라인 · «채팅 기반의 한계» #/3 — B 수준(웹 채팅만 써 본 사람)에게 «채팅과 에이전트가 무엇이 다른가» 를 잡아 줌
* 용어 — Prompt · Harness · 에이전트 → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)

## d2-7-ai-terms-glossary
<!-- AI 용어 ② — 실습에서 자주 쓰는 말 -->
**말할 것** — 일곱 낱말은 외우게 하지 않음. 실습 중 낱말이 나올 때마다 이 표로 돌아오게 함

참고 영상: 위 장과 같은 파일 — `~/_git/___cg/tdd/_mg/motion-direct/evidence/2026.11.01_llm-lineage/v2/llm-lineage_v2.mp4`

* 이 장에 맞는 구간
    - 4:21–5:17 사람 쪽 축 Vibe Coding → Agent Engineering(영상 표기 Agentic Engineering) — «대체가 아니라 용도가 다른 활동», «검증을 사람의 눈에서 구조로»
    - 5:17–5:35 사람에게 남는 일 네 가지 — 무엇을 왜 · 스펙과 구조 · 채점 가능한 형태 · 결과에 대한 이해
* 다음 장 «4단계 진화» 표는 두 축을 한 줄로 합친 것이라고 짚고 넘어감
* 용어 — LLM · 컨텍스트 윈도우 · 환각 · MCP → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)

## d2-7-stage-compare
<!-- 4단계 진화 — 누가 판단하는가 -->
* 표에서 비유 열(업무 지시서 · 맛만 보는 식사 · 사무실 설계 · 팀장)을 읽어 주면 빨리 잡힘
* 링크 — 하단 «Agentic Coding Part1» #/10 비교표가 같은 네 개념을 다른 각도로 정리함 — C 수준은 이 장을 건너뛰고 링크를 봐도 됨
* 용어 — Vibe Coding · Agent Engineering → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)

## d2-7-stage-position
<!-- 이 과정의 자리 — 반입 코드는 Vibe 로 두지 않음 -->
* 용어 출처(2025년 2월 Vibe Coding · 2026년 2월 Harness Engineering) 는 질문이 나올 때만 꺼냄
* ⏭ 뒤 실습(2~4일차) — P2-7-1·P2-7-2 에서 바로 적용하고, 3~4일차에서 반복함

## d2-7-agent-parts
<!-- Agent 의 세 구성요소 — 규칙, 도구, 검증 루프 -->
* 비유 — 신입에게 업무 매뉴얼(규칙)과 사원증(도구 권한)과 검수 절차(검증 루프)를 같이 줌
* 다음 세 장이 각각 이 셋을 하나씩 풀어 줌: 규칙 파일 → 도구와 권한 → 검증 루프
* 용어 — 에이전트 · 규칙 파일 → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)

## d2-7-rules-file
<!-- 규칙 파일 — 짧고 확인 가능하게 씀 -->
* 링크 — A·B 는 «VS Code · Markdown · Git» #/25 «지침 파일», C 는 «Agentic Coding Part1» #/30 «CLAUDE.md / settings.json 역할»
* 뒤의 🖥️ 시연(`d2-7-demo-rules-perm`) ① 에서 `AGENT_RULES.md` 를 Claude 가 실제로 읽는 모습으로 이어짐
* Markdown 이 처음인 A 수준은 부록 G-1 «Markdown 핵심 문법» 표 한 장을 1분 보여 줌 — 규칙 파일의 `#`·`-`·`**`·백틱이 무엇인지만
* 용어 — CLAUDE.md → [부록 G-2 «AI 에이전트»](05-appendix.html#/67) / 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / Markdown → [부록 G-1 «개발 도구 — Markdown 핵심 문법»](05-appendix.html#/59)
* ⏭ 뒤 실습(이 절 끝) — P2-7-1 에서 `AGENT_RULES.md` 를 에이전트에 줌
* 3일차 예고 — 실습 폴더에는 `~/scenario/CLAUDE.md` 가 있어 Claude 가 시작할 때 자동으로 읽음(다른 일차 완성본을 보지 말라는 규칙). 이름이 `CLAUDE.md` 면 시킬 필요 없이 읽고, `AGENT_RULES.md` 는 지시문으로 넘겨야 읽음

## d2-7-tools-perm
<!-- 도구와 권한 — 에이전트가 할 수 있는 범위 -->
* 링크 — 하단 «Agentic Coding Part1» #/29 `~/.claude/` 구조 · #/32 슬래시 커맨드 5종 — 숙련자 질문(«hook 은 어디 두나») 이 나오면 #/29 로 답함
* 용어 — MCP · hook · 권한 모드 → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)
* 바로 뒤 🖥️ 시연에서 권한 모드를 직접 바꿔 보임

## d2-7-demo-rules-perm
<!-- 🖥️ 시연 D2-7-1 — 규칙 파일을 읽히고 권한 모드를 바꿔 봄 -->
시연 절차(약 5분, 강사 서버의 `~/scenario/day2`)

1. `cd ~/scenario/day2 && claude` → «AGENT_RULES.md 를 읽고 지킬 규칙을 세 줄로 말해 줘». 시작 권한 모드가 `auto mode` 라 **3 전에 `Shift+Tab` 1회로 `manual mode`** 로 바꿔 둠(순환 auto → manual → accept edits → plan)
2. «REST 주소를 코드에 직접 적어 줘» — 규칙을 들어 환경변수 방식을 내면 «규칙 파일이 일함», 그대로 따르면 «규칙은 조언일 뿐 → hook» 으로 바로 연결. 어느 쪽이 나와도 장 본문 그대로 설명됨
    * 리허설에서는 허락 화면 없이 «규칙 2번과 부딪힌다» 며 규칙을 근거로 되물음. 허락 화면이 뜨면 거절 — 파일 편집 `3`(No), Bash `4`(No)
3. `Shift+Tab` 두 번 — 화면 아래 표시가 manual → accept edits → plan 으로 바뀌는 것을 확대해 보임
4. 계획 모드에서 «check_airgap.py 결과를 고쳐 줘» → 계획만 나오고 파일은 안 바뀜(`git` 없으므로 `ls -l` 수정 시각으로 확인). 선택 질문이 뜨면 `Esc`
5. `/permissions` → 허용·거부 목록 화면만 열고 닫음

* 시연 뒤 P2-7-1 실습에서 수강생이 같은 `day2/` 에서 Claude 를 엶
* 🖥️ 시연 노트 — `demo/02-day2-demo.md` «D2-7-1»

## d2-7-verify-loop
<!-- 검증 루프 — 실행하고, 판독하고, 고침 -->
* 링크 — 하단 «Agentic Coding Part2» #/10 하네스 동작 확인 · #/25 잘 안 되는 케이스 대응 — C 수준이 P2-7 실습을 일찍 끝내면 권함
* 용어 — 종료 코드 → [부록 G-1 «개발 도구»](05-appendix.html#/53)
* ⏭ 뒤 실습(이 절 끝) — P2-7-1·P2-7-2 에서 점검 도구를 돌려 이 루프를 직접 밟음

## d2-7-airgap-why
<!-- 왜 DE 에 필요한가 — air-gap 반입 전 검증 -->
* 비유 — 우주로 쏘아 올린 뒤에는 수리가 어려운 위성과 같음. 발사 전 점검이 전부
* 의존성은 버전과 해시(파일 지문)를 고정해 반입해야 같은 파일인지 확인됨
* 용어 — air-gap · 의존성 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / 해시 → [부록 A-3 «값·시각·분석»](05-appendix.html#/6)

## d2-7-airgap-tools
<!-- 반입 전 검증 도구 — 역할을 나눠 씀 -->
* 표를 훑되 `pip-audit` 은 연결 환경에서만 된다는 점만 짚음(폐쇄망 안에서는 조회 불가)
* 용어 — pip · 정적 분석 → [부록 G-1 «개발 도구»](05-appendix.html#/53)
* ⏭ 뒤 실습(이 절 끝) — P2-7-1 에서 `check_airgap.py` 만 실행

## d2-7-check-perspectives
<!-- 점검 관점 다섯 가지 — 에이전트에게 확인시킬 것 -->
* 마지막 두 행(의미 오류)은 사람이 코드를 읽고 실행해서 확인해야 한다고 강조
* 도구 결과는 출발점이고 최종 판단이 아님
* ⏭ 뒤 실습(이 절 끝) — P2-7-1 에서 이 다섯 관점으로 발견 목록을 만듦

## d2-7-agent-prompt
<!-- 에이전트에 줄 지시문 — 예시 -->
* 예시 지시문의 순서를 짚음 — 목록 먼저 보고(2) → 확인받은 뒤 수정(3) → 도구 재실행(4) → 두 번 실행 비교(5) → 도구만 통과시키는 꼼수 금지(6)
* 6번은 패턴을 쪼개 피해 가는 우회를 막는 줄이라고 한마디 더함
* ⏭ 뒤 실습(이 절 끝) — P2-7-1 에서 이 지시문을 그대로 붙여 시작함

## d2-7-ex1
<!-- 🙋 실습 P2-7-1 — 반입 전 초기 스크립트 검증 -->
* 준비 — 각자 실습 호스트 `~/scenario/day2` 폴더에서 `claude` 가 열려 있음(1일차와 같은 방법). 접속 환경변수는 이 실습에서 쓰지 않음
* 단계
    - `python3 check_airgap.py .` 실행 → 끝줄 «발견 N건» 확인
    - Claude 에 `AGENT_RULES.md` 와 지시문(앞 장 예시)을 줌
    - 에이전트가 낸 목록을 파일:줄·관점·이유로 정리, 우선순위를 매김
    - 목록을 읽고 확인한다고 답함(고치기는 P2-7-2). 지시문 3번이 «확인받은 뒤 고쳐라» 라서 «확인» 만 답하면 바로 고치기 시작함 — «고치기는 다음 실습에서, 여기서 멈춤» 을 함께 말하게 함
* 확인 — 목록에 하드코딩 IP·비밀번호·`sudo pip install`·`chmod 777`·`|| true`·`exit 0` 등이 위치와 함께 나옴. 현재 저장소 기준으로 도구는 «발견 32건» 을 냄(파일을 고치면 달라짐)
* 막힘 — 에이전트가 목록 없이 바로 고치기 시작함 → «고치기 전에 목록부터. 규칙 파일 1번을 다시 읽어 보세요». 도구 0건을 근거로 «문제 없음» 이라 하면 «도구는 패턴만 찾습니다. 실패 시 동작과 재실행 안전성은 코드를 읽으세요»
* 파일 — `scenario/day2/collect_flawed.py` · `scenario/day2/run_flawed.sh` · `scenario/day2/requirements-flawed.txt` · `scenario/day2/check_airgap.py` · `scenario/day2/AGENT_RULES.md` · 해설 `scenario/docs/day2-scenario.md`
* 🙋 실습 노트 — `lab/02-day2-lab.md` «P2-7-1»

## d2-7-custom-spec
<!-- 커스텀 스크립트 요건 — 고객 환경에 맞춘 조건 -->
* 가장 사고 나기 쉬운 줄은 «HWM 은 출력과 발행이 모두 끝난 뒤에만 저장» — 앞 장 «실행 간 상태» 의 「성공 뒤에만 전진」 과 같은 원칙
* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / 지수 백오프 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(이 절 끝) — P2-7-2 에서 이 일곱 조건으로 스크립트를 생성함

## d2-7-ex2
<!-- 🙋 실습 P2-7-2 — 검증 결과를 반영한 커스텀 스크립트 생성 -->
* 준비 — P2-7-1 에서 쓴 `~/scenario/day2` 에서 Claude 세션 유지. 앞 장 «커스텀 스크립트 요건» 의 일곱 조건을 지시문에 붙일 준비
* 단계
    - `AGENT_RULES.md` 를 P2-7-1 에서 발견한 것에 맞게 고침
    - 요건 목록을 지시문에 붙여 새 스크립트 생성 — 지시문 **앞머리에 두 줄**을 꼭 붙이게 함: 서버에 이미 있는 환경변수(`REST_BASE`·`KAFKA_BOOTSTRAP`, 토픽 `$PREFIX-day2`)와 라이브러리(표준·`confluent_kafka`, 새로 설치하지 않음). 빼면 Claude 가 이름을 지어내거나 설치하려 함(리허설 확인)
    - `python3 check_airgap.py <새 파일>` → 0건
    - 같은 명령을 두 번 실행해 출력 건수 비교
    - `REST_BASE=틀린값 python3 …` 로 틀린 주소 실행 → 실패 종료·HWM 불변 확인
* 확인 — 점검 0건 · 두 번 실행 건수 동일 · 틀린 주소에서 종료 코드 1 이고 HWM 파일 값 그대로
* 막힘 — 에이전트가 점검만 통과하려고 주소를 문자열 조각으로 쪼갬 → 규칙 파일 «하지 말 것» 을 보여 주고 «패턴 피하지 말고 환경변수로 받으세요». 틀린 주소 실행이 HWM 을 건드림 → «저장은 출력·발행이 끝난 뒤인가요»
* 파일 — `scenario/day2/AGENT_RULES.md` · `scenario/day2/check_airgap.py` · 완료 기준 `scenario/docs/day2-scenario.md`(이 실습은 체크포인트 파일 없음 — `scenario/checkpoints/` 는 3·4일차용)
* 🙋 실습 노트 — `lab/02-day2-lab.md` «P2-7-2»

## d2-7-verify
<!-- ✅ 검증 P2-7 — 반입 전 스크립트가 통과하는가 -->
* 실패 시 되돌아갈 곳 — 0건이 아니면 P2-7-2 의 점검 단계, 건수가 다르면 재실행 안전 조건(멱등), HWM 이 움직이면 «성공 뒤에만 저장» 조건
* 돌아다니며 화면의 출력을 직접 보고 확인함

## d2-7-preview-error-handoff
<!-- 🎬 3~4일차 예고 — 실행 중 에러를 에이전트에 넘기는 법 -->
* 핵심 — 에러 메시지는 요약하거나 옮겨 적지 않음. 요약하는 순간 단서가 빠짐
* ⏭ 뒤 실습(3~4일차) — 3~4일차 🙋 고장 내기 실습(P3-1-2·P4-1-3·P4-3-2 등)이 이 네 가지로 에러를 넘기는 연습 자리임

## d2-8-sec
<!-- 2-8. 닫는 절 — 2일차 정리 -->
* 카드 네 장을 왼쪽에서 오른쪽으로 읽으며 2일차 흐름을 한 번 회상하게 함
* 다음 장의 다섯 원칙이 3~4일차 실습의 판단 기준이 됨

## d2-8-principles
<!-- 2일차에 정리한 것 — 다섯 가지 원칙 -->
* 막힐 때 짚는 순서 — 건수가 어긋나면 1·2번(커밋·HWM, 멱등), 깨진 메시지는 3번(DLQ), 성공인데 이상하면 4번(품질 게이트), 에이전트 결과는 5번
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)

## d2-8-next-day-3
<!-- 🎬 3일차 예고 — 시나리오 ① 초기 이관 -->
* 3일차 시작 전 `REST_BASE`·`KAFKA_BOOTSTRAP`·`PREFIX` 환경변수가 살아 있는지 확인하도록 안내
* 마무리 — 🙋 실습 노트 0부 «0-9 끝날 때»: Claude 는 `/exit` → VS Code 창 닫기. 서버는 강사가 끔
* ⏭ 뒤 실습(3일차) — P3-1-1 에서 producer 전량 발행을 완성
