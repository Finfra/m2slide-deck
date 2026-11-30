## d1-cover
<!-- 1일차 — 아키텍처, 스토리지, 이관 전략 -->
**말할 것** — 경험이 제각각이어도 모르는 낱말은 부록에 있다고 알려 두면 질문 부담이 줄어듦

## d1-mg-flow
<!-- 4일 과정 흐름 — 수집에서 적재까지 -->
* 용어 — Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)

## d1-mg
<!-- 아키텍처 — 해법이 새 문제를 낳는 사슬 -->
* 용어 — DW · Data Lake · Lakehouse → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d1-0-flow
<!-- 1-0. 여는 절 — 4일 흐름과 시나리오 미리보기 -->
* 용어 — HWM → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d1-0-goal
<!-- 과정 목표 — 구조를 이해하고 이관을 직접 완성함 -->
**말할 것** — 목록을 읽어 주지 말고 «이 낱말을 지금 몰라도 정상, 4일 동안 하나씩 채워진다» 고 말함

## d1-0-structure
<!-- 전반부 개념, 후반부 구현 — 4일을 둘로 나눔 -->
* 용어 — 체크포인트 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(3일차) — 후반부 P3-1-1 에서 첫 빈칸 채우기를 함

## d1-0-scenario
<!-- 시나리오 미리보기 — REST → Kafka → Iceberg -->
**말할 것** — 세부는 다음 네 장에서 확대하므로 여기서는 이해를 확인하지 않아도 됨

* 용어 — REST → [부록 G-1 «개발 도구»](05-appendix.html#/53) / Kafka → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38) / Athena → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-0-scenario-notes
<!-- 시나리오 미리보기 — 구성 요소와 이관 방식 -->
* 용어 — JSON → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4) / S3 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-0-tool-map
<!-- 과정에서 쓰는 도구 — 4일 동안 만나는 열두 가지 -->
큐 — ▶ 지금 함: 열두 가지를 30초로 훑은 뒤 이 장을 띄워 둔 채 **🙋 실습 노트 0부를 0-1 부터 0-5 까지 순서대로** 진행함. ⏭ 서버 접속(0-6)은 여기서 하지 않고 뒤 P1-6-1(1일차 6절)에서 함

* 준비
    - PuTTY 테스트 꾸러미(`testuser.pem` · `putty-test.txt`)를 전원에게 전달 — 공용 연습 키라 한 번에 나눠 줘도 됨. 만드는 곳은 `bigdata_src/setup/restServer/aws/handout.sh`
    - REST 서버의 22번은 어디서든 열려 있음(2026.11.28 반영 — 교육장 IP 를 넣을 필요 없음)
    - 화면에는 안내서(`_howTo/README.md` 의 순서표)를 띄움
    - ▶ 안내서 PDF 는 지금 나눠 줌 — Google Drive `202612_de/_howTo` 폴더(링크 보기). 실습 노트(`lab/`)는 Drive 에 없음 — 서버 접속 뒤 `~/scenario/lab/` 에서 엶
* 진행 — 🙋 실습 노트 0부 순서 그대로
    1. **0-1 환경 한눈에** — 0부의 그림으로 «화면은 내 PC, 일은 서버» 를 1분. 다음 장(`d1-0-env`)에서 다시 정리함
    2. **0-2 받는 것** — 꾸러미 둘을 구분해 말함: PuTTY 테스트 꾸러미(공용) 는 지금 전원에게, 내 접속 꾸러미(1인용) 는 P1-6-1 직전에 1명씩. 둘 다 «다운로드» 폴더에 둠
    3. **0-3 VS Code 설치** — 안내서 01 `_howTo/01-vscode-install-win` 01~20. 이미 있는 사람은 19~20 만 · 끝: PowerShell `code --version` 에 버전
    4. **0-4 Claude Code 넣기** — 안내서 03 `_howTo/03-claude-setup-win` 01~15 (내 PC 의 VS Code 에 확장 설치·로그인·첫 질문) · 끝: Claude 패널 첫 질문에 답
    5. **0-5 PuTTY 설치와 접속 테스트** — 안내서 04 `_howTo/04-putty-install-win` 01~13 (세션 `rest-test`, 주소는 `putty-test.txt`, 포트 22) → 안내서 05 `_howTo/05-putty-key-connect-win` 01~27 (`testuser.pem` → `testuser.ppk`, 사용자 `testuser`, «Open») · 끝: «PuTTY 접속 성공» 안내, 비밀번호를 묻지 않음
* 막힘
    - PuTTY «Connection timed out» 이 여럿이면 교육장 방화벽이 바깥 22번을 막는 것 — 수강생 PC 가 아니라 교육장 네트워크 쪽 문제임. 강사 노트북 핫스폿으로 한 명 시험해 가름
    - «No supported authentication methods» 는 키 미연결 — 안내서 05 의 19~23 으로 되돌림
    - 그림 속 값(`keyuser` · `lab-fg1` · 포트 2222)을 그대로 넣는 사람이 나옴 — 각 안내서 머리의 «그림 속 값 ↔ 이 과정에서 넣는 값» 표를 먼저 짚어 줌
    - Claude 로그인 계정이 없는 사람은 여기서 붙잡지 않고 넘어감(계정 방식은 `d1-6-ex5-claude` 와 같이 📩)
* 강사 mac ↔ 수강생 Windows — 강사 PC 로 설치를 시연하지 않음(화면이 다름). 안내서의 Windows 캡처를 띄우고 단계 번호로 진행함
* `testuser` 로는 접속 확인만 됨(sudo 없음 · 밖으로 나가는 통신 차단). «여기서 실습하는 것 아님, 내 서버는 오후에 받음» 을 말해 둠
* 🙋 실습 노트 — ▶ 지금 `lab/00-prep.md` «0-1» → «0-5» (순서대로) · ⏭ «0-6» ~ «0-8» 은 뒤 P1-6-1(1일차 6절)
* 파일 — `_howTo/README.md` · `bigdata_src/setup/restServer/aws/README.md`(«PuTTY 접속 테스트 계정»)

## d1-0-env
<!-- 실습 환경 — 내 PC 의 VS Code 로 내 서버 한 대에 접속해 씀 -->
큐 — 수강생 Claude 경험 수준(A 처음 · B 웹 채팅만 · C Claude Code)을 순회하며 파악함. 손들기 장은 두지 않음(2026.11.24 결정)

* A 수준이 보이면 이 장 하단 «VS Code · Markdown · Git» 링크를 열어 «화면은 네 영역»(#/9)을 1분 보여 줌
* 이 장에서 수강생이 할 일은 없음 — ↩ 안내서 01·03·04·05(0부 0-1 ~ 0-5)는 앞 장(`d1-0-tool-map`)에서 이미 함 · ⏭ 안내서 02-1(0-6 내 서버 접속)은 뒤 P1-6-1(1일차 6절)에서 함
* 안내서 PDF 는 앞 장에서 Google Drive 로 나눠 줬음 — 슬라이드에는 링크하지 않음. 실습 노트는 Drive 가 아니라 서버 접속 뒤 `~/scenario/lab/` 에서 엶
* 강사 mac ↔ 수강생 Windows — 서버에 붙은 뒤의 터미널은 같고 PC 쪽 조작(단축키 `⌘` ↔ `Ctrl`, 내 PC 터미널 zsh ↔ PowerShell)만 다름. 대조표는 `lab/00-prep.md` «0-8»
* PuTTY 는 Remote-SSH 가 막힌 PC 의 예비 경로임 — 장의 «VS Code 와 Remote-SSH 확장만 있으면 됨» 은 주 경로 기준이라고 말로 덧붙임
* 링크 — 하단 «VS Code · Markdown · Git» #/9 «화면은 네 영역» 은 A 수준에게 1분 보여 주고, #/10 «웹 대화 대신 VS Code 를 쓰는 이유» 는 B 수준(웹 채팅만 써 본 사람)에게 권함
* 용어 — EC2 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21) / Remote-SSH · 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53)
* 부록 — ego (lite) 는 선택 설치. 내 PC 에서 에이전트에게 웹 작업을 맡길 사람에게만 [부록 G-1 «ego (lite) 설치»](05-appendix.html#/55) 를 안내함(설치 4장)
* ⏭ 뒤 실습(1일차 6절) — P1-6-1 에서 실제로 접속함
* ↩ 앞 실습 노트(앞 장) — `lab/00-prep.md` «0-1» 의 그림을 이 장으로 다시 정리함(0부 진행은 앞 장에서 끝남)

## d1-0-vscode-areas
<!-- VS Code 화면은 네 영역 — 접속하면 넷 다 서버 쪽을 봄 -->
**말할 것** — Remote-SSH 는 화면과 테마·UI 확장만 내 PC 에 두고, 소스 코드·터미널·실행·디버거는 모두 서버에서 돎. 구조가 궁금한 수강생에게는 [VS Code 문서 «Remote Development using SSH»](https://code.visualstudio.com/docs/remote/ssh) 의 구조 그림을 보여 줌

## d1-1-why
<!-- 1-1. 수명 주기와 아키텍처 진화 -->
* 용어 — ETL · ELT → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / 메타데이터 → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-1-why-2
<!-- 1-1. 수명 주기와 아키텍처 진화 (2/2) -->
* ⏭ 뒤 실습(3일차) — P3-4-1 에서 Athena SQL 로 변환(CTAS)함

## d1-1-bigdata-def
<!-- 빅데이터란 — 기존 도구로 감당하기 어려운 데이터 -->
* 용어 — 빅데이터 · 5V → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)
* ⏭ 뒤 실습(4일차) — P4-1-1 에서 변경을 놓치지 않는 HWM 을 다룸

## d1-1-data-types
<!-- 데이터 종류 — 정형, 반정형, 비정형 -->
* 용어 — 스키마 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5) / JSON · JSON Lines → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-1-scale
<!-- RDB 의 한계 — 한 대를 키우는 데는 끝이 있음 -->
* 용어 — RDB → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5) / scale-out → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)

## d1-1-nosql
<!-- NoSQL(Not Only SQL) — 조인을 내주고 수평 확장을 얻음 -->
* 용어 — NoSQL · 트랜잭션 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)

## d1-1-distributed
<!-- 분산 처리 원리 — 쪼개 두고, 계산을 데이터로 보냄 -->
* 용어 — 블록 · 복제 → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)

## d1-1-hdfs
<!-- HDFS 구조 — NameNode 는 위치, DataNode 는 블록 -->
* 용어 — HDFS · NameNode · DataNode → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)

## d1-1-mapreduce
<!-- MapReduce — 나눠 세고 모아서 더함 -->
* 용어 — MapReduce → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)

## d1-1-hadoop-eco
<!-- 하둡 생태계 — 역할별로 나뉜 오픈소스 묶음 -->
* 용어 — YARN · Hive · ZooKeeper → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d1-1-spark
<!-- Spark — 중간 결과를 메모리에 두고 이어 계산함 -->
* 용어 — Spark · DataFrame → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9)

## d1-1-sql-on-hadoop
<!-- SQL on Hadoop — 코드 대신 SQL 로 조회함 -->
* 용어 — 메타스토어 → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / Athena · Glue Data Catalog → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-1-hadoop-cost
<!-- 하둡의 대가 — 저장과 계산이 한 몸이라 생긴 비용 -->
* 용어 — 컴퓨트·스토리지 분리 → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d1-1-solution-map
<!-- 빅데이터 솔루션 지도 — 영역을 알면 제품이 바뀌어도 자리를 찾음 -->
* 용어 — 오케스트레이션 → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d1-1-etl-structure
<!-- 전통 ETL — 원천 DB, ETL 서버, DW 세 칸과 그 한계 -->
* 용어 — DW → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / 온프레미스 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19) / BI → [부록 A-3 «값·시각·분석»](05-appendix.html#/6)

## d1-1-data-lake
<!-- Data Lake — 원본을 형식 그대로 쌓는 호수 -->
* 용어 — Data Lake → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / schema-on-read → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-1-cloud-def
<!-- 클라우드 컴퓨팅 — 서버를 사지 않고 빌려 씀 -->
* 용어 — 클라우드 · 탄력성 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-1-onprem-cloud
<!-- 온프레미스와 클라우드 — 미리 사는가, 쓴 만큼 내는가 -->
* 용어 — CAPEX·OPEX · 온프레미스 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-1-service-models
<!-- 책임 층 — 계단을 오를수록 직접 맡는 층이 줄어듦 -->
**말할 것** — 서버리스는 서버 개념 없이 요청·처리량만큼 과금하는 방식(Athena·Lambda·Glue). 이 과정의 Athena 는 클러스터를 띄우거나 끌 일이 없음

* 피자 비유 — 온프레미스는 반죽부터 집에서 · IaaS(EC2)는 반조리 피자를 사서 구움 · PaaS·관리형(RDS·MSK·MWAA)은 배달 · SaaS 는 식당에서 먹음
* 용어 — IaaS·PaaS·SaaS · 서버리스 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-1-shared-resp
<!-- 책임 공유 모델 — 클라우드 «의» 보안과 클라우드 «안» 의 보안 -->
* 용어 — IAM → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23) / 버킷 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-1-two-tier
<!-- 2-tier 구조와 네 가지 문제 — 레이크와 DW 를 함께 씀 -->
* 용어 — 2-tier → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / TCO → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-1-swamp
<!-- 🔴 Data swamp — 정리 없이 쌓인 레이크는 늪이 됨 -->
* 용어 — Data swamp → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / 메타데이터 → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-1-lakehouse
<!-- Lakehouse — 열린 포맷 위에 트랜잭션 층을 얹음 -->
* 약자 — ACID = Atomicity·Consistency·Isolation·Durability(원자성·일관성·격리성·지속성) · DW = Data Warehouse · ETL = Extract·Transform·Load · ML = Machine Learning
* 용어 — Lakehouse → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38) / ACID → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(3일차) — P3-2-2 에서 Iceberg 표에 처음 적재함

## d1-1-lifecycle-questions
<!-- 수명 주기 — 생성에서 서빙까지 단계마다 따질 질문 -->
* 용어 — 데이터 수명 주기 → [부록 A-3 «값·시각·분석»](05-appendix.html#/6) / ELT → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d1-1-undercurrents
<!-- Undercurrents 6종 — 수명 주기 전체를 떠받치는 기반 -->
* 용어 — DataOps → [부록 F-4 «운영과 관측»](05-appendix.html#/49) / 오케스트레이션 → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d1-1-mds
<!-- Modern Data Stack — 구성요소를 역할별로 나눔 -->
* 용어 — Airflow → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)

## d1-1-component-map
<!-- 이번 과정의 컴포넌트 지도 — 무엇이 어디에 놓이나 -->
* 용어 — producer·consumer → [부록 D-1 «Kafka 기본»](05-appendix.html#/27) / staging → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / Glue Data Catalog → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* ⏭ 뒤 실습(3일차) — P3-1-1 부터 이 지도의 칸을 하나씩 채움

## d1-1-cloud-dw
<!-- 클라우드 DW 대조 — Redshift·Snowflake 는 1줄씩 -->
* 용어 — 서버리스 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-2-why
<!-- 1-2. 스토리지 계층화와 비용 최적화 -->
* 용어 — 스토리지 클래스 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21) / 파티션 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / 스캔 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)

## d1-2-why-2
<!-- 1-2. 스토리지 계층화와 비용 최적화 (2/2) -->
* 용어 — S3 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21) / 쿼리 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(3일차) — P3-2-2 에서 날짜 파티션 적재 테이블을 만듦

## d1-2-s3-classes
<!-- S3 클래스와 수명 주기 정책 — 기간이 지나면 자동으로 내림 -->
* 용어 — 수명 주기 정책 · Glacier → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-2-columnar
<!-- 행 지향과 열 지향 — 분석은 필요한 컬럼만 읽음 -->
* 용어 — Parquet · 열 지향 → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)
* ⏭ 뒤 실습(3일차) — P3-2-2 에서 JSON 을 Parquet 기반 Iceberg 표로 적재함
* 🪜 — 이 장이 낯선 수강생에게는 `easy/00-json-parquet.md` «따라잡기 00 — JSON ↔ Parquet» 를 권함. JSON 20행을 Parquet 으로 바꿔 크기·형식을 눈으로 봄. 쉬는 시간·방과 후에 20행 예제를 복사·붙여넣기로 따라 하는 분량이고 시나리오 정답은 들어 있지 않음

## d1-2-formats
<!-- 파일 포맷과 압축 — 용도에 맞춰 고름 -->
* 용어 — JSON Lines · 압축 코덱 → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-2-partition
<!-- 파티션 구조 — 날짜별 폴더로 나눠 필요한 폴더만 읽음 -->
**말할 것** — 날짜 단위는 DDL 에서 시각 컬럼에 `day()` 변환을 걸어 나눔. Iceberg 는 그 변환식을 테이블이 기억해 날짜 형식을 틀릴 위험이 줄어듦

* 용어 — 파티션 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / DDL → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(3일차) — P3-2-2 의 DDL 단계에서 파티션이 걸린 표를 만듦

## d1-2-file-size
<!-- 파일 크기 — 작은 파일이 많으면 조회가 느려짐 -->
* 용어 — Compaction → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)

## d1-2-lake-zones
<!-- 레이크 영역 — 원본, 정제, 집계로 나눠 쌓음 -->
* 용어 — Bronze·Silver·Gold → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(3일차) — P3-4-1 에서 집계 영역에 해당하는 통계 테이블을 만듦

## d1-3-why
<!-- 1-3. 레이크하우스 저장 계층 솔루션 소개 -->
* 용어 — Iceberg · 스냅샷 → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38) / commit → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)

## d1-3-why-2
<!-- 1-3. 레이크하우스 저장 계층 솔루션 소개 (2/2) -->
* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(3~4일차) — P3-2-2 에서 INSERT, P4-2-1 에서 MERGE 를 씀

## d1-3-aws-infra
<!-- AWS 글로벌 인프라 — 리전, 가용 영역, 엣지 -->
* 용어 — 리전 · 가용 영역 → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)
* 덜어 낸 내용(2026.11.26 장 축약) — 리전 하나가 통째로 멈추는 경우는 다른 리전 복제본으로 대비함. 복제 저장·전송 비용이 더 듦. 질문이 나오면 말로 보탬

## d1-3-aws-services
<!-- AWS 서비스 지도 — DE 가 자주 쓰는 것만 추림 -->
* 용어 — S3 · Glue · EC2 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 S3·Glue·Athena 접근을 직접 확인함

## d1-3-aws-pricing
<!-- 요금 원리 — 무엇에 과금되는가 -->
* 용어 — 온디맨드·예약·스팟 · Budgets → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)

## d1-3-console-screen
<!-- AWS 콘솔 — 검색창·리전·계정 메뉴의 실제 위치 -->
* 표에 있던 왼쪽 탐색 창 — 고른 서비스 안의 메뉴(버킷·테이블·쿼리 편집기)로 이동함. 시연 때 S3 버킷 목록에서 짚어 줌
* 용어 — CLI → [부록 G-1 «개발 도구»](05-appendix.html#/53) / SDK → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 CLI 로 같은 확인을 함

## d1-3-console-first
<!-- 🖥️ 시연 D1-3-1 — 콘솔 첫 3분: 로그인 직후 확인할 것 -->
시연 절차(약 3분, 강사 화면 공유)

1. 안내받은 주소·계정 ID·사용자 이름으로 로그인함
2. 오른쪽 위 리전이 서울(Asia Pacific (Seoul))인지 확인함
3. 계정 메뉴를 눌러 계정 ID 가 내 것인지 확인함 — **확인 뒤 바로 닫음**(화면 공유에 계정 번호가 보임)
4. 검색창에 Athena 를 입력해 화면으로 이동하고 즐겨찾기에 추가함
5. (선택) 권한이 없는 화면을 열면 «접근 거부» 메시지가 뜬다고 말함 — 무엇을 할 수 있는지는 다음 IAM 장의 권한이 정한다고 연결함

* 용어 — IAM → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 서버 안에서 같은 확인을 함
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-1»

## d1-3-aws-basics
<!-- AWS 기본 개념 — 계정·리전·IAM 역할 -->
* 용어 — IAM 역할 · 최소 권한 → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)
* ⏭ 뒤 실습(1일차 6절) — P1-6-1 에서 `aws sts get-caller-identity` 로 서버가 어떤 신원으로 일하는지 확인함

## d1-3-iam-parts
<!-- IAM 구성요소 — 사용자, 그룹, 정책, 역할 -->
* 용어 — IAM · MFA → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)

## d1-3-iam-user-screen
<!-- 🖥️ 시연 D1-3-2 — IAM 사용자 화면: 권한 탭과 보안 자격 탭 -->
* 시연 — 강사가 콘솔에서 IAM users → 사용자 → Permissions 탭 순으로 클릭해 보임(약 2분). 수강생은 따라 하지 않음
* 주의 — Security credentials 탭은 열어 보이기만 함. access key ID 가 보이면 바로 탭을 옮김
* 용어 — ARN → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-2»

## d1-3-iam-env
<!-- 자격 증명 — 코드에 넣지 않고 환경변수로 받음 -->
* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53) / IAM 역할 → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23)
* ⏭ 뒤 실습(1일차 6절) — P1-6-1 에서 `aws sts get-caller-identity` 와 `echo "$AWS_REGION" "$PREFIX"` 를 직접 침

## d1-3-s3-basics
<!-- S3 — 버킷, 객체, 키 -->
* 용어 — S3 · 버킷 · 접두사 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 `aws s3 ls "s3://$LAKE_BUCKET"` 로 내 버킷을 봄
* 🪜 — 이 장이 낯선 수강생에게는 `easy/01-s3.md` «따라잡기 01 — Amazon S3» 를 권함. 파일 하나를 올리고 내려받아 «키(이름)로 둔다» 를 확인함. 자료는 요청한 사람에게만 줌(`lab/90-appendix.md` 첫 절)

## d1-3-s3-protect
<!-- S3 보호 장치 — 공개 차단, 버전 관리, 암호화 -->
* 용어 — KMS → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23) / 버전 관리 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)

## d1-3-glue-basics
<!-- Data Catalog 가 중심 — 여러 엔진이 같은 장부를 봄 -->
**말할 것** — Data Catalog 는 하둡의 Hive Metastore 자리임 — 스키마는 Athena DDL 로 직접 정하고 변환은 Athena SQL 로 하므로 Crawler·ETL Job 을 쓰지 않음

* 용어 — 데이터 카탈로그 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21) / Hive Metastore → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 `aws glue get-database --name "$GLUE_DB"` 로 내 데이터베이스를 확인함
* 🪜 — 이 장이 낯선 수강생에게는 `easy/02-glue.md` «따라잡기 02 — AWS Glue (데이터 카탈로그)» 를 권함. S3 의 Parquet 을 표로 등록해 «데이터는 그대로, 설계도만 적는다» 를 확인함

## d1-3-athena-basics
<!-- Athena — 서버 없이 S3 를 SQL 로 조회함 -->
* 용어 — Athena · 워크그룹 → [부록 C-2 «AWS 저장·조회 서비스»](05-appendix.html#/21)
* ⏭ 뒤 실습(1일차 6절) — P1-6-2 에서 `run_sql.py` 로 Athena 에 `SHOW DATABASES` 를 보내고 워크그룹 엔진 버전을 확인함
* 🪜 — 이 장이 낯선 수강생에게는 `easy/03-athena.md` «따라잡기 03 — Amazon Athena» 를 권함. 열 하나만 고르면 스캔이 줄고(실측 1068 → 248바이트) 파일을 더하면 표가 바로 커지는 것(20 → 40행)을 봄

## d1-3-network
<!-- 네트워크 기초 — VPC, 서브넷, 보안 그룹 -->
* 용어 — VPC · 보안 그룹 → [부록 C-3 «AWS 보안·네트워크·감시»](05-appendix.html#/23) / AZ → [부록 C-1 «클라우드 기초»](05-appendix.html#/19)
* ⏭ 뒤 실습(1일차 6절) — P1-6-4 에서 REST 서버가 `forbidden` 으로 답하면 허용 위치(IP) 문제라는 점과 연결함

## d1-3-hive-compare
<!-- Hive 대비 — 파티션을 사람이 아니라 테이블이 관리함 -->
* 용어 — 파티션 → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / Iceberg → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)

## d1-3-mapping
<!-- 하둡과 AWS 대응표 — 1:1 이 아닌 항목 포함 -->
* 용어 — HDFS → [부록 B-1 «분산 처리 기초»](05-appendix.html#/9) / DMS → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33)

## d1-3-ledger
<!-- 장부 비유 — 서가를 훑지 않고 장부를 바꿔 끼움 -->
* 용어 — 낙관적 동시성 · 롤백 → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)
* 🪜 — 이 장이 낯선 수강생에게는 `easy/04-iceberg.md` «따라잡기 04 — Apache Iceberg» 를 권함. Hive 표에서는 막히는 UPDATE 가 Iceberg 표에서는 되고, 스냅샷으로 옛 시점을 다시 읽는 것을 봄(메타데이터 파일이 3개로 늘어남)

## d1-3-metadata-tree
<!-- Iceberg 메타데이터 계층 — 목록 파일이 한 단계씩 가리킴 -->
* 용어 — 메타데이터 · Parquet → [부록 A-1 «데이터 형태와 형식»](05-appendix.html#/4)

## d1-3-snapshot
<!-- 스냅샷 — 쓰기마다 생기는 버전 -->
* 용어 — 스냅샷 · Time Travel → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)
* ⏭ 뒤 시연(다음 장) — d1-3-demo-timetravel 에서 스냅샷 두 개로 건수가 달라지는 것을 봄

## d1-3-schema-evolution
<!-- 스키마 진화 — 메타데이터만 바꾸고 고유 ID 로 추적함 -->
* 용어 — 스키마 진화 → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)

## d1-3-load-path
<!-- Spark 없이 적재하는 경로 — S3 staging 에서 INSERT·MERGE -->
* 용어 — staging · MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(3~4일차) — 3일차에 INSERT 로 초기 적재, 4일차에 MERGE 로 증분 반영함

## d1-3-demo-intro
<!-- 🖥️ 시연 D1-3-3~5 — Iceberg 테이블을 만들고 조회함 -->
* 용어 — SQL → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* 진행 — `s00` 터미널에서 `~/demo/D1-3-3_create.sql` → `D1-3-4_evolve.sql` → `D1-3-5_tt1.sql` 을 `run_sql.py` 로 보냄. 꺾쇠 `<DB>`·`<BUCKET>` 은 `run_sql.py` 가 `lake_s00`·강사 버킷으로 바꿔 줌(콘솔로 할 때만 직접 바꿔 입력)
* 따라 하기 — 시연 자료는 모든 수강생 서버에도 있음. 따라 하고 싶은 수강생은 실습 노트 `80-demo` 의 같은 번호 절을 폄(선택 · 다 하면 «원래대로» 로 테이블 삭제). 하지 않아도 3일차 실습에 지장 없음
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-3» ~ «D1-3-5»

## d1-3-demo-create
<!-- 🖥️ 시연 D1-3-3 — 테이블 생성과 적재·조회 -->
시연 절차(약 3분)

1. `cd ~/demo && cat D1-3-3_create.sql` — 열 이름·종류와 날짜별 파티션(`PARTITIONED BY (day(\`time\`))`)을 짚음
2. `python3 ~/scenario/day3/run_sql.py --dry D1-3-3_create.sql` — `lake.` 가 `lake_s00.` 로 바뀌는 것만 말하고 **버킷 줄이 보이면 바로 `clear`**(계정 번호가 듦)
3. `python3 ~/scenario/day3/run_sql.py D1-3-3_create.sql` — CREATE → INSERT → SELECT 순서. `device_id 1, cnt 1` 한 줄이면 성공(리허설 s00·s01·s02 모두 1)

* 용어 — DDL → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* 주의 — Athena 의 timestamp 는 ms 까지만 담아 µs 값은 잘림. `time` 은 예약어라 DDL 에서 백틱으로 감쌈
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-3»

## d1-3-demo-evolution
<!-- 🖥️ 시연 D1-3-4 — 스키마 진화를 메타데이터 변경으로 확인함 -->
시연 절차(약 3분)

0. 실행은 파일 하나 — `cd ~/demo && python3 ~/scenario/day3/run_sql.py D1-3-4_evolve.sql` 이 아래 1~4 를 차례로 돌림
1. `ALTER TABLE … ADD COLUMNS (note string)` 실행
2. `ALTER TABLE … CHANGE note memo string` 실행
3. `DESCRIBE <DB>.readings_demo` — note 가 memo 로 바뀐 열 목록을 봄
4. `SELECT * FROM <DB>.readings_demo` — 기존 행의 memo 가 NULL 임을 봄
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-4»

## d1-3-demo-timetravel
<!-- 🖥️ 시연 D1-3-5 — Time Travel 로 옛 스냅샷을 조회함 -->
시연 절차(약 4분)

1. `cd ~/demo && python3 ~/scenario/day3/run_sql.py D1-3-5_tt1.sql` — `INSERT INTO … VALUES (2, 1, TIMESTAMP '2026-12-01 09:05:00', 80.31, false)` 뒤 스냅샷 목록까지 나옴. DML 은 백틱을 못 받아 `"time"` 으로 적음
2. `SELECT * FROM "<DB>"."readings_demo$snapshots"` — snapshot_id 와 committed_at 두 줄을 확인
3. `… FOR VERSION AS OF <SNAPSHOT_ID>` 로 옛 스냅샷 건수 = 1 — **위쪽(먼저 커밋된) snapshot_id** 를 씀. 2~5 는 `cd ~/scenario/day3 && python3 run_sql.py -e "…"` 로 침
4. `… FOR TIMESTAMP AS OF TIMESTAMP '<COMMITTED_AT> UTC'` — committed_at 두 값 사이 시각을 넣음(보존 기간 안에서만 읽힘)

* 용어 — Time Travel → [부록 E-1 «Iceberg 테이블»](05-appendix.html#/38)
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-3-5»

## d1-4-why
<!-- 1-4. ELT 와 데이터 업데이트 패턴 -->
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)

## d1-4-why-2
<!-- 1-4. ELT 와 데이터 업데이트 패턴 (2/2) -->
* ⏭ 뒤 실습(3~4일차) — 3일차 초기 적재, 4일차 증분 반영

## d1-4-etl-elt
<!-- ETL 과 ELT — 변환을 어디서 하나 -->
* 용어 — ETL · ELT → [부록 F-1 «이관과 변환»](05-appendix.html#/43) / DW → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d1-4-patterns
<!-- 갱신 패턴 4종 — 원본을 어떻게 반영하나 -->
* 용어 — Upsert → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)
* ⏭ 뒤 실습(3~4일차) — 3일차 INSERT, 4일차 MERGE INTO 로 두 패턴을 직접 씀

## d1-4-truncate-insert
<!-- Truncate-Reload 와 Insert-only — 언제 맞나 -->
* ⏭ 뒤 실습(3~4일차) — 3일차 초기 적재(INSERT) · 4일차 증분(MERGE)

## d1-4-merge-skeleton
<!-- Upsert — MERGE INTO 골격 -->
* 용어 — MERGE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41) / 키 → [부록 A-3 «값·시각·분석»](05-appendix.html#/6)
* ⏭ 뒤 실습(4일차) — 4일차 증분 이관에서 MERGE INTO 를 직접 씀

## d1-4-merge-duplicate
<!-- 🔴 MERGE 소스에 같은 키가 둘이면 실패함 -->
* ⏭ 뒤 실습(4일차) — 4일차 MERGE 실습의 스테이징 뷰가 이 규칙을 지킴

## d1-4-cow-mor
<!-- COW 와 MOR — 재인쇄와 정오표 -->
* 용어 — COW·MOR → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)

## d1-4-mor-reality
<!-- Athena 의 UPDATE·DELETE — 원본 대신 삭제 파일이 생김 -->
* 용어 — VACUUM → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)

## d1-4-compaction
<!-- Compaction 순환 — 쌓이면 합치고 지우고 다시 쌓음 -->
**말할 것** — 운영에서는 Glue Data Catalog 의 table optimizer(자동 compaction·스냅샷 보존·고아 파일 삭제)에 맡기기도 함 — 이 과정은 손으로 OPTIMIZE·VACUUM 을 돌림

* 용어 — Compaction · OPTIMIZE → [부록 E-2 «표 갱신과 관리»](05-appendix.html#/41)

## d1-4-ctas
<!-- Athena SQL — CTAS 와 View 로 변환함 -->
* 용어 — CTAS · View → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)

## d1-5-why
<!-- 1-5. 이관 전략·증분 이관(HWM)과 시나리오 소개 -->
* 용어 — HWM · 증분 이관 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d1-5-why-2
<!-- 1-5. 이관 전략·증분 이관(HWM)과 시나리오 소개 (2/2) -->
* ⏭ 뒤 실습(3~4일차) — 3일차 전량 이관 · 4일차 HWM 증분 이관

## d1-5-bigbang-phased
<!-- Big Bang 과 단계적 이관 — 한 번에 옮길지 나눠 옮길지 -->
* 용어 — Big Bang 이관 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d1-5-cutover
<!-- 컷오버 순서 — 입력을 멈추고 마지막 동기화 -->
* 용어 — 컷오버 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)

## d1-5-consistency
<!-- 정합성 검증 — 같은 시각의 소스와 대조함 -->
* 용어 — 체크포인트 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(3일차) — 3일차 CP3-4 에서 건수·고유 id·id 합·sensor1 합으로 대조함

## d1-5-hwm
<!-- HWM — 마지막으로 가져온 지점을 적어 둠 -->
* 용어 — HWM · 증분 이관 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(4일차) — 4일차 HWM 증분 이관

## d1-5-hwm-trap
<!-- 🔴 HWM 을 적재가 끝난 시점으로 잡으면 변경이 빠짐 -->
* ⏭ 뒤 실습(4일차) — 4일차 HWM 실습의 출발점

## d1-5-hwm-order
<!-- HWM 순환 — 배치마다 읽고 발행하고 확인한 뒤 저장함 -->
**말할 것** — ack 는 Kafka 도착일 뿐 레이크 반영이 아님 — 4일차 4-1 에서 다시 짚음

* 저장은 새 HWM 을 임시 파일에 쓴 뒤 원자적으로 교체(전부 바뀌거나 전혀 안 바뀜). 저장 위치는 파일·DB 테이블·오케스트레이터 변수 중 고르며 4일차는 파일
* 용어 — ack → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 원자적 교체 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(4일차) — 4일차 HWM 저장·갱신 빈칸(TODO)에서 이 순서를 코드로 씀

## d1-5-pair
<!-- (updated_at, id) 쌍 — 같은 시각 다건을 나누는 열쇠 -->
* ⏭ 뒤 실습(4일차) — 4일차 HWM 파일에 (updated_at, id) 쌍을 저장함

## d1-5-overlap
<!-- 겹침 구간 — 늦게 도착한 변경을 다시 읽음 -->
* 용어 — 폴링 → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / 트랜잭션 → [부록 A-2 «SQL 과 데이터베이스»](05-appendix.html#/5)
* ⏭ 뒤 실습(4일차) — 4일차 CP4-5

## d1-5-dedup
<!-- 중복 흡수 — 겹침 조회와 MERGE 를 한 쌍으로 씀 -->
* 용어 — 멱등 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44) / at-least-once → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31)
* ⏭ 뒤 실습(4일차) — 4일차 빈칸에서 조회·발행·HWM 저장 순서를 코드로 직접 씀

## d1-5-delete-flag
<!-- 삭제 플래그 — HWM 은 물리 삭제를 볼 수 없음 -->
* 용어 — 소프트 삭제 → [부록 F-1 «이관과 변환»](05-appendix.html#/43)
* ⏭ 뒤 실습(1일차 6절) — P1-6-4 에서 응답에 `is_deleted` 필드가 있는지 확인함

## d1-5-rewind
<!-- 재처리 시 HWM 되돌리기 — 과거 지점부터 다시 읽음 -->
* ⏭ 뒤 실습(4일차) — 4일차 CP4-6 에서 실패를 일으켜도 HWM 이 그대로인지 확인함

## d1-5-scenario
<!-- 후반부 시나리오 — REST → Kafka → Iceberg 구조 -->
* 용어 — Kafka · producer · consumer → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* ⏭ 뒤 실습(3~4일차) — 3일차 전량 이관 · 4일차 증분 이관

## d1-5-api-spec
<!-- API 명세 개요 — 요청 넷과 오류 처리 -->
**말할 것** — 서버 내부는 공개되지 않으므로 명세에 없는 동작은 직접 호출해서 확인하게 함

* 용어 — API → [부록 G-1 «개발 도구»](05-appendix.html#/53) / HTTP 상태 코드 → [부록 F-2 «실패에 견디기»](05-appendix.html#/44)
* ⏭ 뒤 실습(1일차 6절) — P1-6-4 에서 `/health`·목록·단건을 curl 로 호출함

## d1-5-materials
<!-- 시나리오 자료 — 명세·미완성 스크립트·체크포인트 -->
* 파일 — `bigdata_src/scenario/docs/api-spec.md` · `bigdata_src/scenario/docs/day3-scenario.md` · `bigdata_src/scenario/docs/day4-scenario.md` · `bigdata_src/scenario/checkpoints/day3.md` · `bigdata_src/scenario/checkpoints/day4.md`
* ⏭ 뒤 실습(3일차) — 3일차부터 TODO 를 채움

## d1-6-overview
<!-- 1-6. 인프라 배포 점검 — 3일차 구현 전 환경 확정 -->
* 용어 — Airflow → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
* ⏭ 뒤 실습(이 절 끝) — P1-6-1 ~ P1-6-5 를 차례로 하고 P1-6 검증으로 닫음

## d1-6-ex1-aws-login
<!-- 🙋 실습 P1-6-1 — 내 서버에 접속하고 신원 확인 -->
* 준비 — 안내서 02-1 `_howTo/02-1-remote-ssh-connect-win` · VS Code · 내 접속 꾸러미(학번 폴더 — `bigdata_src/setup/terraform/handout/sNN/`, 해당 수강생 1명에게만 전달) · 내 학번(`de-<학번>`)
* 진행 — 🙋 실습 노트 0부 이어서(앞 장 `d1-0-tool-map` 에서 0-5 까지 함)
    1. **0-2 의 내 접속 꾸러미 전달** — 학번 폴더를 1명씩, 폴더째 «다운로드» 에 두게 함
    2. **0-6 내 서버에 접속** — 안내서 02-1 `_howTo/02-1-remote-ssh-connect-win`: 01~03 Remote-SSH 설치 → 04~06 PowerShell 로 꾸러미 놓기 → 07~10 `de-<학번>` 접속 → 11~15 `scenario` 열고 터미널 → 16 `check_day1` · 끝: 왼쪽 아래 `SSH: de-<학번>`
    3. **0-7 PuTTY 로 내 서버에** — VS Code 로 끝내 안 붙는 사람만. 나머지는 건너뜀
    4. **0-8 mac ↔ Windows** — 붙은 뒤 대조표를 짚음: 서버 터미널은 강사와 같고, `⌘` 은 `Ctrl` 로 바꿔 누름
    5. **슬라이드 P1-6-1** — `aws sts get-caller-identity` → `echo "$AWS_REGION" "$PREFIX"`
* 확인 — 응답의 계정이 안내된 계정이고 `AWS_REGION` 이 `ap-northeast-2`, `PREFIX` 가 내 학번임
* 막힘 — 값이 비어 나오면 «내 PC 터미널이 아니라 서버 터미널에서 쳤는지부터 보세요» 로 시작함. 접속 자체가 안 되면 안내서 02-1 의 05(꾸러미 놓기 — `$id` 를 내 학번으로 바꿨는지)로 되돌림. VS Code 로 끝내 안 붙는 PC 는 안내서 05 끝 «내 실습 서버에 PuTTY 로 붙기» 로 보냄
* 강사 mac ↔ 수강생 Windows — 안내서 02-1 의 04~06 은 PowerShell 명령이라 강사 화면(zsh)으로 시연하지 않음. 안내서 캡처를 띄우고 `$id` 줄만 짚어 줌
* 파일 — `bigdata_src/scenario/README.md`(접속 정보 환경변수 표)
* 큐 — `cd`·`ls`·경로가 낯선 수강생은 하단 «기초 지식편» 링크 2개(#/4 명령어 리스트 · #/5 절대·상대경로)를 각자 열게 함
* 🙋 실습 노트 — `lab/00-prep.md` «0-6» (막히면 «0-7») · «0-8» → `lab/01-day1-lab.md` «P1-6-1»

## d1-6-ex2-storage
<!-- 🙋 실습 P1-6-2 — S3·Glue·Athena 접근 확인 -->
* 준비 — P1-6-1 의 서버 터미널 그대로(환경변수 `LAKE_BUCKET`·`GLUE_DB`·`ATHENA_WORKGROUP` 은 이미 설정되어 있음)
* 단계
    - `aws s3 ls "s3://$LAKE_BUCKET"` — 내 버킷 보기
    - `aws glue get-database --name "$GLUE_DB"` — 데이터베이스 확인
    - `python3 ~/scenario/day3/run_sql.py -e "SHOW DATABASES"` — Athena 로 SQL 을 보내 표로 확인
    - `aws athena get-work-group --work-group "$ATHENA_WORKGROUP" --query WorkGroup.Configuration.EngineVersion` — 엔진 버전 확인
* 확인 — 세 서비스 모두 오류 없이 응답하고 워크그룹이 엔진 v3 임
* 막힘 — 접근 거부가 나면 «`aws sts get-caller-identity` 로 지금 신원부터 봅시다»(IAM 문제인지 가름). 응답 없이 멈추면 네트워크 쪽을 의심함
* 파일 — `bigdata_src/scenario/day3/run_sql.py` · `bigdata_src/scenario/README.md`(SQL 실행 절)
* 🙋 실습 노트 — `lab/01-day1-lab.md` «P1-6-2»

## d1-6-ex3-kafka-airflow
<!-- 🙋 실습 P1-6-3 — Kafka·Airflow 접속 확인 -->
* 준비 — 서버 터미널과 내 PC 브라우저
* 단계
    - `echo "$KAFKA_BOOTSTRAP" "$PREFIX"` 로 값 확인
    - 내 PC 브라우저에서 `http://localhost:8080` 열기(서버의 Airflow 에 이어져 있고 로그인은 없음)
* 확인 — Airflow 화면이 열리고 Kafka 접속 주소(`localhost:9092`)와 접두사가 설정됨
* 막힘 — Airflow 가 안 열리면 «Remote-SSH 로 접속한 상태에서 내 PC 브라우저로 여는 것인지» 부터 물음. 값이 비면 환경변수 점검(🧰 d1-6-sym-env)으로 보냄
* 파일 — `bigdata_src/scenario/README.md`(접속 정보 표의 `KAFKA_BOOTSTRAP`·`AIRFLOW_URL`)
* 용어 — Kafka · 토픽 → [부록 D-1 «Kafka 기본»](05-appendix.html#/27)
* 🙋 실습 노트 — `lab/01-day1-lab.md` «P1-6-3»
* 강사 mac ↔ 수강생 Windows — 브라우저 조작은 같음. 안 열리는 사람은 안내서 02-1 의 20~21(«Ports» 탭의 8080)을 보게 함. PuTTY 로 붙은 사람은 안내서 05 끝의 «Tunnels» 설정이 있어야 열림

## d1-6-ex4-rest
<!-- 🙋 실습 P1-6-4 — REST 서버 호출과 응답 대조 -->
* 준비 — 서버 터미널, `REST_BASE` 설정됨
* 단계
    - `echo "$REST_BASE"` 로 값 확인
    - `curl -sS "$REST_BASE/health"` — 헬스 체크
    - `curl -sS "$REST_BASE/api/v1/readings?limit=1"` — 목록 한 건
    - `curl -sS "$REST_BASE/api/v1/readings/1"` — 단건
    - 응답 필드를 명세와 대조
* 확인 — `/health` 응답의 `status` 가 `ok` 이고 목록 응답에 `updated_at`·`is_deleted` 필드가 있음
* 막힘 — `forbidden`(403)이면 서버는 살아 있고 접속 위치가 허용 목록 밖이라는 뜻이므로 코드를 고치지 말고 강사에게 알리게 함(🧰 d1-6-sym-forbidden). 429 는 `Retry-After` 만큼 기다림
* 파일 — `bigdata_src/scenario/docs/api-spec.md`
* 🙋 실습 노트 — `lab/01-day1-lab.md` «P1-6-4»

## d1-6-ex5-claude
<!-- 🙋 실습 P1-6-5 — Claude 접속과 첫 질의 -->
* 준비 — 서버 터미널, 내 PC 브라우저(로그인 주소를 여는 곳)
* 단계
    - `cd ~/scenario` 후 `claude` 실행
    - 화면에 나온 주소를 내 PC 브라우저로 열어 로그인
    - 받은 코드를 터미널에 붙여 넣음
    - 지시문 «이 폴더의 파일 목록을 보고 README 의 첫 두 문장을 요약해 줘.» 입력
* 확인 — 응답이 나옴
* 막힘 — 로그인에서 막히면 손을 들게 하고 개별로 봄
* 파일 — `bigdata_src/scenario/README.md`
* 로그인 방식(개인 계정·과정 제공 계정)은 📩 — 회신 전까지 단계 문구를 바꾸지 않음
* 첫 질의가 끝난 수강생부터 하단 «첫 홈페이지» 링크(#/12 허락을 물을 때 · #/14 말로 고치기)를 열게 함
* 용어 — Claude Code → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)
* 🙋 실습 노트 — `lab/01-day1-lab.md` «P1-6-5»
* 강사 mac ↔ 수강생 Windows — 서버 쪽 첫 화면은 안내서 02-1 의 17~19, 브라우저 쪽은 안내서 03 의 10~13 과 같음. 오전에 PC 의 VS Code 에서 한 로그인은 서버로 넘어오지 않는다는 점을 먼저 말해 둠(«왜 또 로그인하나» 질문이 나옴)

## d1-6-claude-basics
<!-- Claude Code 조작 기초 — 허락·중단·비우기·되돌리기 -->
* 강조 1개 — «계속 허용(`2`)» 은 범위를 넓히는 선택임. 3~4일차 `rm`·`DELETE` 류 명령은 한 건씩 확인
* `/rewind` 는 Claude 가 고친 것만 되돌림. 손으로 고친 파일은 3일차의 git 저장 지점으로 되돌림
    - «git 저장 지점» 은 1일차에 아직 안 배운 말임 — «파일의 특정 시점 사본을 남겨 두는 기능이고 3일차에 직접 씀. 지금은 손으로 고친 건 `/rewind` 로 안 돌아온다는 것만 기억» 으로 한 줄 풀어 줌
* 링크 — 하단 «첫 홈페이지» #/12(허락을 물을 때)·#/14(말로 고치기)는 A 수준에게 권함. B·C 수준은 건너뜀
* 용어 — Claude Code → [부록 G-2 «AI 에이전트»](05-appendix.html#/67)
* ⏭ 뒤 실습(3일차) — 3일차 첫 TODO 에서 같은 조작을 씀

## d1-6-claude-demo
<!-- 🖥️ 시연 D1-6-1 — 허락 고르기·중단·되돌리기·비우기를 한 번씩 -->
시연 절차(약 5분, 강사 서버 화면 공유)

1. `cd ~/scenario && claude` → **시작 권한 모드가 `auto mode`** 라 그대로면 허락 화면 없이 실행됨. `Shift+Tab` 1회로 `manual mode` 로 바꾸고 시작(화면 아래 표시 확인). «Try the new fullscreen renderer?» 가 뜨면 `2`
2. «**Edit 도구로** README.md 끝에 접속 확인 한 줄을 추가해 줘» → 허락 화면의 diff 를 손가락으로 짚고 `1`. «Edit 도구로» 를 빼면 Bash `printf >>` 로 고쳐 4 의 `/rewind` 가 되돌리지 못함
    * 허락 번호 — 파일 편집 `1` Yes · `2` accept edits · `3` No / Bash 명령 `1` Yes · `2` don't ask again · `3` auto mode · **`4` No**
3. «폴더의 모든 파일을 하나씩 요약해 줘» → 2~3개 읽는 중 `Esc`
4. `/rewind` → «README.md +N»(추가된 줄 수 — 2026.11.29 실측 +4) 이 붙은 항목 → «1. Restore code and conversation» → 새 터미널에서 `tail -2 ~/scenario/README.md` 로 원래대로인지 확인(`git` 없음). 되살아난 지시문이 입력 칸에 있으면 `Ctrl+U`
5. `/clear` → «방금 무엇을 했지?» → 모른다고 답하는 것을 보임

* 수강생은 따라 하지 않아도 됨 — 3일차 첫 TODO 에서 같은 조작을 씀. 따라 하고 싶으면 자기 서버에서 실습 노트 `80-demo` 의 «D1-6-1» 을 펴게 함
* C 수준 수강생에게는 이 시간에 «Agentic Coding Part1» #/29~#/32(~/.claude 구조 · 슬래시 커맨드)를 권함
* 링크 — 하단 «첫 홈페이지 막히면 — 만들기 편» #/49 는 막힌 A 수준에게 열게 함
* 🖥️ 시연 노트 — `demo/01-day1-demo.md` «D1-6-1»

## d1-6-sym-forbidden
<!-- 🧰 `/health` 대신 `forbidden` 이 옴 — 허용되지 않은 위치에서 접속함 -->
* 확인 — `curl -sS -i "$REST_BASE/health"` 첫 줄의 상태 코드가 403 인지 봄. `-s` 만 쓰면 연결 오류도 숨으므로 `-sS` 를 씀
* ↩ 앞 실습(이 절 앞) — P1-6-4

## d1-6-sym-env
<!-- 🧰 오류 없이 엉뚱한 곳에 붙음 — 환경변수가 비어 기본값이 쓰임 -->
* 확인 — `env | grep -E 'REST_BASE|KAFKA_BOOTSTRAP|PREFIX'` 로 안내값과 같은지 봄
* 주의 — `PREFIX=s01 python3 …` 처럼 명령 앞에 붙인 값은 그 명령에만 적용됨. 세션 전체에 두려면 `export PREFIX=s01`(터미널을 닫기 전까지 유지)
* 용어 — 환경변수 → [부록 G-1 «개발 도구»](05-appendix.html#/53)
* ↩ 앞 실습(이 절 앞) — P1-6-3 · P1-6-4 에서 환경변수 값을 확인함

## d1-6-trap
<!-- 🔴 점검 실패를 3일차까지 미루면 구현이 멈춤 -->
* ⏭ 뒤 실습(다음 장) — P1-6 검증(d1-6-check)

## d1-6-check
<!-- ✅ 검증 P1-6 — 환경이 3일차 구현을 받을 수 있는지 -->
* 통과 기준 — 체크 항목 전부 ✅
* 실패 시 — 해당 항목의 실습으로 되돌아감: 서버·신원은 P1-6-1, S3·Glue·Athena 는 P1-6-2, Kafka·Airflow 는 P1-6-3, REST 는 P1-6-4, Claude 는 P1-6-5 및 조작 기초
* 파일 — `bigdata_src/setup/check/check_day1.py`(서버에서는 `~/check/check_day1.py`)

## d1-7-summary
<!-- 1-7. 닫는 절 — 1일차 정리 -->
* 용어 — Lakehouse → [부록 B-2 «하둡 생태계와 저장 구조»](05-appendix.html#/11)

## d1-7-preview-day2
<!-- 🎬 2일차 예고 — 수집·오케스트레이션·DataOps·AI 에이전트 -->
* ⏭ 뒤 실습(2일차) — 1-6 에서 확인한 Kafka·Airflow 접속을 2일차에 사용함
* 마무리 — 🙋 실습 노트 0부 «0-9 끝날 때»: Claude 는 `/exit` → VS Code 창 닫기. 서버는 강사가 끔
* 용어 — CDC → [부록 D-3 «CDC 와 AWS 관리형 스트림»](05-appendix.html#/33) / DLQ → [부록 D-2 «전달 보장과 실패 처리»](05-appendix.html#/31) / DAG → [부록 F-3 «오케스트레이션과 Airflow»](05-appendix.html#/45)
