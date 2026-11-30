## ap-cover
<!-- 부록 — 처음 듣는 용어와 개념 -->
**말할 것** — 부록은 수업 시간에 따로 진행하지 않음. 발표자 노트 «용어» 줄의 링크로 필요한 장만 열어 한두 행 짚고 돌아옴. 수강생에게는 «모르는 낱말은 부록부터» 라고 첫날 안내함

## ap-howto
<!-- 부록 사용법 — 어느 장을 펴면 되나 -->
* 링크 — 1~4일차 노트의 «용어» 줄이 `05-appendix.html#/N` 으로 이 덱의 장을 가리킴. 부록 장을 더하거나 빼면 번호가 밀리므로 노트 링크를 다시 대조함(AUTHORING «부록» 절)

## ap-a1
<!-- A-1. 데이터 형태와 형식 -->
**말할 것** — 이 과정에서는 «받는 쪽 JSON Lines, 분석 쪽 Parquet» 두 가지만 확실히 잡으면 됨

* 본문 — 자세한 설명은 교안 1-1 · 1-2 · 1-3 절

## ap-a2
<!-- A-2. SQL 과 데이터베이스 -->
* 본문 — 자세한 설명은 교안 1-1 · 1-2 · 1-3 · 1-4 · 3-4 절

## ap-a3
<!-- A-3. 값·시각·분석 -->
* 본문 — 자세한 설명은 교안 1-1 · 1-4 · 1-5 · 2-4 · 3-2 · 3-3 절

## ap-a4
<!-- A-4. 데이터 파일 형식 — 한눈에 비교 -->
* 본문 — 교안 1-1 «데이터 종류 — 정형, 반정형, 비정형», 1-2 «스토리지 계층화와 비용 최적화»(Parquet)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s107 «XML»·s108 «JSON»·s112 «CSV»·s113 «그밖의 Data file format»·s115 «yaml»·s117 «Json과 Yaml은 호환성이 있다»

## ap-a5
<!-- A-5. 데이터 크기 단위 — 1000배씩 오르는 계단 -->
* 본문 — 해당 장 없음(A-3 «값·시각·분석»의 ms·µs 와 짝을 이루는 단위 장)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s127 «단위»(그림 «Comparative scale of bytes», 출처 DATAGIF/CNRS)

## ap-b1-what
<!-- B-1. 분산 처리 기초 — 무엇이고 왜 쓰나 -->
* 본문 — 교안 1-1 «분산 처리 원리»·«HDFS 구조»·«MapReduce» 장이 자세히 다룸
* 참고 원천 — `___pt/_BigDataAndAnalytic/빅데이터 개요와 하둡 설치.pptx` s39 «HDFS 기초»(덩어리로 쪼갬·복제·장애 무영향) · `___pt/_BigDataAndAnalytic/BigData타인/장교수꺼/하둡완벽가이드_3장_HDFS_장형석.pptx`(블록·복제 — 128MB·3벌은 본문 1-1 과 같은 값)

## ap-b1
<!-- B-1. 분산 처리 기초 — 용어 -->
* 본문 — 자세한 설명은 교안 1-1 절

## ap-b2
<!-- B-2. 하둡 생태계와 저장 구조 -->
* 본문 — 자세한 설명은 교안 1-1 · 2-1 절

## ap-b3-nosql
<!-- B-3. NoSQL — 왜 나왔고 무엇이 다른가 -->
* 본문 — 교안 1-1 «NoSQL(Not Only SQL) — 조인을 내주고 수평 확장을 얻음»(4종 표·CAP 요약이 이미 있어 이 장은 «왜 나왔나·공통 특징» 만 보탬)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/NoSQL-All.pptx` s19 «NoSQL»·s20 «why NoSQL?»·s21 «why NoSQL? ( twitter의 문제 )»·s22 «NoSQL의 특징»

## ap-b4-cap
<!-- B-4. CAP 이론 — 셋 중 둘만 고름 -->
* 본문 — 교안 1-1 «NoSQL(Not Only SQL)» 의 두 번째 불릿(CAP 정리 요약)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/NoSQL-All.pptx` s32 «서비스 기업들의 Needs 변화»·s33 «CAP 이론 설명 전제 : 분산 데이터베이스»·s34 «CAP 이론»

## ap-b5-hdfs
<!-- B-5. HDFS — 설계 목표와 두 데몬 -->
* 본문 — 교안 1-1 «HDFS 구조 — NameNode 는 위치, DataNode 는 블록», «공식 문서 그림 — HDFS 의 읽기·쓰기 길»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Hadoop1.pptx` s7 «HDFS 특징»·s13·s14 «HDFS - Design Goal»·s16 «HDFS - Architecture - NameNode»·s17 «HDFS - Architecture - DataNode»·s19 «HDFS - Replication»

## ap-b6-mr
<!-- B-6. MapReduce — 단어 세기를 따라가 봄 -->
* 본문 — 교안 1-1 «MapReduce — 나눠 세고 모아서 더함»(흐름 카드 4장). 이 장은 같은 흐름을 자료 모양으로 따라가는 보충임
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Hadoop1.pptx` s26 «MapReduce -Application»·s28 «MapReduce -Application»(Streaming)·s29 «MapReduce - Inputs and Outputs»

## ap-b7-eco
<!-- B-7. 하둡 생태계 — 도구 한 줄 정리 -->
* 본문 — 교안 1-1 «하둡 생태계 — 역할별로 나뉜 오픈소스 묶음», 1-3 «하둡과 AWS 대응표 — 1:1 이 아닌 항목 포함»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Hadoop1.pptx` s10 «하둡의 위상»·s11 «Hadoop 사례»·s12 «Hadoop을 적용하기 부적합한 분야»·s34 «Hadoop ECO system»·s36 «Zookeeper»·s37 «Oozie»·s38 «HBase»·s39 «Pig»·s40 «Hive»

## ap-b8-hive
<!-- B-8. Hive — SQL 을 MapReduce 로 바꿈 -->
* 본문 — 교안 1-1 «SQL on Hadoop — 코드 대신 SQL 로 조회함», 1-3 «Hive 대비 — 파티션을 사람이 아니라 테이블이 관리함»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Hive.pptx` s6 «시작하기 - 소개»·s69 «쿼리 – 단어 세기»·s100 «데이터 정의 – EXTERNAL 테이블»(MANAGED·EXTERNAL 비교표)

## ap-b9-fit
<!-- B-9. 하둡이 맞지 않는 분야 -->
* 본문 — 교안 1-1 «하둡의 대가 — 저장과 계산이 한 몸이라 생긴 비용»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Hadoop1.pptx` s12 «Hadoop을 적용하기 부적합한 분야», s13 «HDFS - Design Goal»(대용량 가정)

## ap-c1-what
<!-- C-1. 클라우드 기초 — 무엇이고 왜 쓰나 -->
* 본문 — 교안 1-1 «클라우드 컴퓨팅»·«온프레미스와 클라우드»·«서비스 모델» 장이 자세히 다룸
* 참고 원천 — `___pt/_BigDataAndAnalytic/Cloud란.pptx` s6 «IaaS, PaaS, SaaS 란?»

## ap-c1
<!-- C-1. 클라우드 기초 — 용어 -->
* 본문 — 자세한 설명은 교안 1-1 · 1-3 절

## ap-c2-what
<!-- C-2. AWS 저장·조회 서비스 — 무엇이고 왜 쓰나 -->
* 본문 — 교안 1-3 «S3»·«Glue»·«Athena»·«하둡과 AWS 대응표» 장이 자세히 다룸
* 참고 원천 — `___pt/_BigDataAndAnalytic/AWS_Bigdata/1-2.Big_Data_Analytics_with_AWS_v1.2.pptx` s8(AWS 데이터 레이크)·s42(Glue 적용 대상)·s52(Athena 란 — Presto 기반·Glue 카탈로그 통합)

## ap-c2
<!-- C-2. AWS 저장·조회 서비스 — 용어 -->
**말할 것** — 이 과정이 실제로 쓰는 AWS 서비스는 S3·Glue·Athena 셋임. 나머지 행은 이름만 구분하면 됨

* 본문 — 자세한 설명은 교안 1-2 · 1-3 · 2-6 절

## ap-c3
<!-- C-3. AWS 보안·네트워크·감시 -->
* 본문 — 자세한 설명은 교안 1-3 · 2-6 절

## ap-c4-move
<!-- C-4. AWS 데이터 이동 — 사내 자료와 실시간 흐름을 올리는 서비스 -->
* 본문 — 교안 1-3 «AWS 서비스 지도 — DE 가 자주 쓰는 것만 추림» · 2-1 «수집 솔루션 지도»(Firehose)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/AWS_Bigdata/1-2.Big_Data_Analytics_with_AWS_v1.2.pptx` s10·s14~s19 «AWS Lake 데이터 이동 관련 서비스»·«Application Discovery Service»·«AWS Data Pipeline이란?»

## ap-c5-storage
<!-- C-5. AWS 저장소 — 디스크·파일·객체·보관 -->
* 본문 — 교안 1-2 «스토리지 계층화와 비용 최적화» · 1-3 대응표의 저장 행
* 참고 원천 — 같은 pptx s30 «AWS 클라우드 스토리지 제품» · s32~s35 «Amazon S3» · s36~s38 «Amazon Glacier»

## ap-c6-analytics
<!-- C-6. AWS 분석·서빙 서비스 — EMR·DynamoDB·Redshift·QuickSight -->
* 본문 — 교안 1-1 «클라우드 DW 대조 — Redshift·Snowflake 는 1줄씩» · 1-3 «하둡과 AWS 대응표»
* 참고 원천 — 같은 pptx s11~s12 «AWS Lake Formation» · s59 «AWS EMR이란?» · s63~s64 «Amazon DynamoDB란?» · s92 «Amazon Redshift란?» · s100~s101 «Amazon QuickSight란?»

## ap-d1-what
<!-- D-1. Kafka 기본 — 무엇이고 왜 쓰나 -->
* 본문 — 같은 내용을 교안 2-2 «Kafka 란»·«왜 Kafka 인가» 장이 시나리오 쪽에서 다룸
* 참고 원천 — 2024 LI 강의 «Kafka를 활용한 스트리밍 분산 처리» 1.1 «Kafka란?»·«주요 특징»(`/Volumes/jM4_2T/Shared/__capture_previous/202501_L678/6.Kafka를__활용한_스트리밍_분산_처리_v1.key.pdf` p5~11)

## ap-d1
<!-- D-1. Kafka 기본 — 용어 -->
* 본문 — 자세한 설명은 교안 2-2 절

## ap-d2-what
<!-- D-2. 전달 보장 — 무엇이고 왜 쓰나 -->
* 본문 — 2-2 «Offset 과 커밋»·«acks 와 멱등»·«재시도는 중복을 만듦» 이 조각씩 다룸. 세 보장을 한 장에 모은 곳은 이 장뿐
* 참고 원천 — `_doc_work/refs/gap-kafka-reliability.md` «핵심 정리» 1(전달 보장 3종·수령 서명 비유) · 2024 LI 강의 «Kafka 스트리밍» PDF p26(acks·단계별 무결성)·p54(Spark exactly-once = 체크포인트 + 멱등 싱크)

## ap-d2
<!-- D-2. 전달 보장과 실패 처리 — 용어 -->
* 본문 — 자세한 설명은 교안 2-2 · 2-3 · 2-4 · 2-6 · 3-2 절

## ap-d3
<!-- D-3. CDC 와 AWS 관리형 스트림 -->
**말할 것** — 시나리오는 CDC 대신 `updated_at` 기준 폴링을 쓰므로 이 장은 개념만 잡으면 됨

* 본문 — 자세한 설명은 교안 2-2 · 2-3 · 2-4 절

## ap-d4-producer
<!-- D-4. Producer 설정 — 묶어 보내고 압축해 처리량을 높임 -->
* 본문 — 교안 2-2 «Producer 신뢰성 설정 — acks 와 멱등»
* 참고 원천 — `/Volumes/jM4_2T/Shared/__capture_previous/202501_L678/6.Kafka를__활용한_스트리밍_분산_처리_v1.key.pdf` p27 «높은 처리량을 위한 Kafka의 배치 메시징 처리 전략»

## ap-d5-engines
<!-- D-5. 스트림 처리 엔진 — Kafka 위에서 변환·집계하는 세 갈래 -->
* 본문 — 교안 1-1 «Spark — 중간 결과를 메모리에 두고 이어 계산함»(Spark 일반) · 2-2 «시나리오에서의 역할»
* 참고 원천 — 같은 6번 PDF p29~p30 «스트리밍 데이터의 실시간 처리와 배치 처리 통합»·«이벤트 기반 데이터 가공» · p48~p51 «구조적 스트리밍» · `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/BigdataDev_Part2-2.pptx` s64~s70 «Spark Streaming»

## ap-d5-window
<!-- D-5. 스트림 처리 개념 — 윈도우·이벤트 시간·워터마크 -->
* 본문 — 없음(스트림 처리 엔진을 쓰지 않는 과정이라 부록 전용)
* 참고 원천 — 6번 PDF p54 «장애 복구 메커니즘» · p56 «윈도우 처리와 이벤트 시간 관리» · p66 «시간 기반 데이터 처리와 이벤트 시간 관리»

## ap-d6-ingest
<!-- D-6. 수집 도구 — Flume 과 Kafka Connect -->
* 본문 — 교안 2-1 «수집 솔루션 지도 — 원천 종류별로 도구가 갈림»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/_BigDataAndAnalytic/Flume.pptx` s2~s3 «Flume 이란?»·«구성 및 용어» · 6번 PDF p29·p31 «Kafka Connect»·«Connector 활용»

## ap-e1-what
<!-- E-1. Iceberg 테이블 — 무엇이고 왜 쓰나 -->
* 본문 — 같은 내용을 교안 1-3 «Hive 대비»·«장부 비유»·«Iceberg 메타데이터 계층» 장이 자세히 다룸
* 참고 원천 — `_doc_work/refs/gap-iceberg-cow-mor.md` §1 «왜 테이블 포맷인가»(Netflix 배경·Apache 제안서) — 기존 pptx 에는 Iceberg 장이 없음

## ap-e1
<!-- E-1. Iceberg 테이블 — 용어 -->
* 본문 — 자세한 설명은 교안 1-1 · 1-3 절

## ap-e2
<!-- E-2. 표 갱신과 관리 -->
* 본문 — 자세한 설명은 교안 1-2 · 1-4 · 3-2 절

## ap-e3-compare
<!-- E-3. 저장 방식 비교 — 웨어하우스와 데이터 레이크, 그리고 데이터 마트 -->
* 본문 — 교안 1-1 «Lakehouse — 열린 포맷 위에 트랜잭션 층을 얹음» · «2-tier 구조와 네 가지 문제 — 레이크와 DW 를 함께 씀»
* 참고 원천 — AWS pptx s88~s91 «데이터 웨어하우스란?»·«웨어하우스와 데이터 레이크 비교»·«웨어하우스와 데이터 마트 비교»

## ap-f1
<!-- F-1. 이관과 변환 -->
* 본문 — 자세한 설명은 교안 1-4 · 1-5 · 2-4 절

## ap-f2
<!-- F-2. 실패에 견디기 -->
* 본문 — 자세한 설명은 교안 2-1 · 2-5 · 4-1 · 4-3 절

## ap-f3-what
<!-- F-3. 오케스트레이션과 Airflow — 무엇이고 왜 쓰나 -->
* 본문 — 같은 내용을 교안 2-5 «cron 에서 Airflow 까지»·«Airflow 구조»·«DAG, Operator, Task» 장이 다룸
* 참고 원천 — 2024 LI 강의 «파이프라인 오케스트레이션» 1.3 «Airflow 의 주요 개념 및 구조»(`/Volumes/jM4_2T/Shared/__capture_previous/202501_L678/7.파이프라인_오케스트레이션_v1.key.pdf` p15~20) · `___pt/_BigDataAndAnalytic/BigdataDev_Part2-2.pptx` s24~25(워크플로가 필요한 이유)

## ap-f3
<!-- F-3. 오케스트레이션과 Airflow — 용어 -->
**말할 것** — 4일차 DAG 실습 전에 DAG·Task·catchup 세 행만 확인하면 충분함

* 본문 — 자세한 설명은 교안 2-5 절

## ap-f3-dagtips
<!-- F-3. Airflow — DAG 작성과 운영 요령 -->
* 본문 — 교안 2-5 «Airflow 의 역할 분담 — 프로세스마다 하나씩 맡음»
* 참고 원천 — `/Volumes/jM4_2T/Shared/__capture_previous/202501_L678/7.파이프라인_오케스트레이션_v1.key.pdf` p18~p20 «Airflow의 구성 요소»·p25 «환경별 설정 차이» · p34~p36 «DAG 설계·고려 요소·유지 관리»

## ap-f4
<!-- F-4. 운영과 관측 -->
* 본문 — 자세한 설명은 교안 2-5 · 2-6 절

## ap-f5-oozie
<!-- F-5. Oozie — 하둡 시절의 워크플로 엔진 -->
* 본문 — 교안 1-1(Oozie 은퇴 언급) · 1-3 «하둡과 AWS 대응표» · 2-5 «오케스트레이션 도구 — cron 에서 Airflow 까지»
* 참고 원천 — BigdataDev_Part2-2.pptx s23~s27 «Oozie»·«Oozie의 기능»·«Oozie 아키텍처»·«Oozie의 실행 순서»

## ap-f6-quality
<!-- F-6. 데이터 품질 — 네 지표와 검증 기법 -->
* 본문 — 교안 4-3 «품질 게이트 — 중복 id·삭제 잔존이 있으면 실패» · 4-4 «DataOps 적용 — 품질 검증·알림·사고 순서» · 2-6 «DataOps»
* 참고 원천 — `/Volumes/jM4_2T/Shared/__capture_previous/202501_L678/8.파이프라인_워크플로우_관리_v1.key.pdf` p8 «검증 기술»·p10~p11 «데이터 품질 지표»·p12~p13 «자동화·검증 실패 대응»

## ap-f7-prom
<!-- F-7. 시스템 모니터링 — Prometheus 와 Grafana -->
* 본문 — 교안 2-6 «AWS 모니터링 서비스 — 지표, 이력, 알림»
* 참고 원천 — 8번 PDF p21~p25 «Prometheus 및 Grafana의 기본 개념 및 아키텍처»

## ap-g1
<!-- G-1. 개발 도구 -->
* 본문 — 자세한 설명은 교안 1-0 · 1-3 · 1-5 · 2-7 · 3-0 절

## ap-g1-vscode
<!-- G-1. 개발 도구 — VS Code 와 Remote-SSH -->
* 본문 — 교안 1-0 «실습 환경 — 내 PC 의 VS Code 로 내 서버 한 대에 접속해 씀» · «VS Code 화면은 네 영역» (Remote-SSH 접속 `de-<학번>`은 P1-6-1)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s3·s4 «VsCode란? / 주요 기능»(Microsoft 무료 편집기, 플랫폼) · `~/_git/__all/videoMaker/lib/m2slide/Projects_deck/decks/agentic-ai/VSCodeMarkdownGit/VSCodeMarkdownGit.md` «VS Code 란?» (메모장 대 폴더 전체·확장)

## ap-g1-ego-download
<!-- G-1. 개발 도구 — ego (lite) 설치 ① 내려받기·실행 -->
* 본문 — 교안 1-0 «실습 환경 — 내 PC 의 VS Code 로 내 서버 한 대에 접속해 씀»(부록 링크)
* 참고 원천 — prj60 `/Users/Shared/__lec/howTo/ego-install-win/README.md` 01~05 (v1_2026.11.04, jpc1 Windows 10 실측) · 이미지 `out/v1_2026.11.04/01·05_*-annot_v1.png`

## ap-g1-ego-install
<!-- G-1. 개발 도구 — ego (lite) 설치 ② 설치·시작 -->
* 본문 — 교안 1-0 «실습 환경»(부록 링크)
* 참고 원천 — prj60 `ego-install-win/README.md` 06~13 · 이미지 `08·10_*-annot_v1.png`

## ap-g1-ego-onboard
<!-- G-1. 개발 도구 — ego (lite) 설치 ③ 첫 실행 설정 -->
* 본문 — 교안 1-0 «실습 환경»(부록 링크)
* 참고 원천 — prj60 `ego-install-win/README.md` 14~18 · 이미지 `14·18_*-annot_v1.png`

## ap-g1-ego-verify
<!-- G-1. 개발 도구 — ego (lite) 설치 ④ 설치 확인 -->
* 본문 — 교안 1-0 «실습 환경»(부록 링크)
* 참고 원천 — prj60 `ego-install-win/README.md` 19·20 · 이미지 `19·20_*-annot_v1.png`(20 은 사용자 폴더 이름이 가려져 있음)

## ap-g1-md
<!-- G-1. 개발 도구 — Markdown 핵심 문법 -->
* 본문 — 교안 2-7 «규칙 파일» 장(AGENT_RULES.md)·1일차 노트의 README.md 사용
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s13 «Markdown이란?»(2004년 존 그루버·HTML 변환) · s16~s26 «Markdown 문법 — Header·BlockQuote·목록·수평선·링크·강조·코드·이미지·표» · `.../VSCodeMarkdownGit.md` «Markdown 이란?»·«워드·한글 파일과 무엇이 다른가»

## ap-g1-git-flow
<!-- G-1. 개발 도구 — Git 의 흐름 -->
* 본문 — 교안 3-0 «git 이 필요한 이유 — 파일 이름 대신 저장 지점이 남음» · «되돌리기» · «git 저장 지점» · «공식 그림 — 파일은 네 상태를 오가고»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s29·s30 «Git의 장점»(로컬 저장소·빠름·연결 끊겨도 가능) · s31 «git의 스테이지 영역» · s32 «git commit -a» · s33 «git push» · s34 «git pull» · s35 «git의 snap shot» · `.../VSCodeMarkdownGit.md` «Git 이란?»·«저장 지점(커밋)»

## ap-g1-git-cmd
<!-- G-1. 개발 도구 — Git 명령과 브랜치 -->
* 본문 — 교안 3-0 «git 저장 지점»(init·add·commit) · «🖥️ 시연 — 저장 지점 → 고장 → 원복»(log·status·diff·restore) · 3-0 «되돌리기» 장 끝 불릿(커밋하지 않은 변경만 버려짐)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s37·s38 «git의 브랜치 / 브랜치 관련 명령어»(branch·checkout -b·merge) · `.../VSCodeMarkdownGit.md` «브랜치 = 멀티버스»·«Git 과 GitHub 은 다름»

## ap-g1-docker-what
<!-- G-1. 개발 도구 — Docker, 무엇이고 왜 쓰나 -->
* 본문 — 없음(본문 grep 에 «Docker·컨테이너» 설명 장 없음. 02-day2_note 의 «d2-3-cdc-demo-arch» 에서 `s00` 의 docker compose 시연만 나옴)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s44 «가상 머신»(쉬운 정의 «윈도우에 리눅스 추가로 설치!»·VmWare·VirtualBox·Parallels) · s45 «버추얼박스» · s46 «Docker란?»(2013년 3월 Docker, Inc·컨테이너 이미지 공유) · s49 «Docker Cheat Sheet»(Git 과 같다고 생각해도 무방)
* 이 과정 사실의 출처 — `~/work/Bigdata_lec/bigdata_src/setup/terraform/templates/user_data.sh.tftpl`(`docker run -d --name kafka`·`--name airflow`, `-v …/scenario/day4/dags:/opt/airflow/dags:ro`) · `bigdata_src/setup/SETUP.md` «Kafka·Airflow 컨테이너 Up»·«컨테이너가 홈 DAG 폴더를 읽음 ✅»

## ap-g1-docker-cmd
<!-- G-1. 개발 도구 — Docker 명령 -->
* 본문 — 없음. 교안 2-2 의 `kafka-topics.sh`·2-5 의 `airflow` 명령이 이 장의 `docker exec` 로 감싸진 것임
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s55 «Docker - Search» · s56 «Docker - run» · s61 «Docker - attach» · s65 «Docker - exit (… Start필요)» · s66 «Docker ImageSave» · s67·s68 «Docker - Container제거» · s69 «Docker - Image 제거» (슬라이드 본문이 화면 캡처라 제목으로 명령 이름만 확인함)
* 이 과정 사실의 출처 — `bigdata_src/setup/terraform/templates/user_data.sh.tftpl`(`docker exec -i … kafka /opt/kafka/bin/…`, `airflow` 함수) · `bigdata_src/setup/SETUP.md`(교안 명령은 호스트에서 그대로 침, `~/.bashrc` 가 `docker exec` 로 감쌈) · `bigdata_src/setup/docker/ec2-host/README.md`(EC2 에서는 `docker ps`·logs 가 됨)

## ap-g1-linux
<!-- G-1. 개발 도구 — 리눅스 명령과 경로 -->
* 본문 — 교안 1일차 실습 P1-6-1 에 «기초 지식편 명령어 및 유틸리티 리스트·절대경로 이름과 상대경로 이름» 링크가 이미 걸려 있음(P1-6-1 참고 자료)
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s73 «명령어 및 유틸리티 리스트» · s74 «절대경로 이름과 상대경로 이름» · `~/_git/__all/videoMaker/lib/m2slide/Projects_deck/decks/agentic-ai/BasicKnowledgeForAI_small/markdown/02-linux.md` «명령어 및 유틸리티 리스트»·«절대경로 이름과 상대경로 이름»
* 이 과정의 예 출처 — `03-day3.md` 의 `cd ~/scenario`·`ls staging` · `01-day1_note.md` 의 `tail -2 README.md`·`env | grep -E …` · `01-day1.md` P1-6-1 의 `echo "$AWS_REGION" "$PREFIX"`

## ap-g1-ssh-key
<!-- G-1. 개발 도구 — SSH 키(공개키·개인키) -->
* 본문 — 교안 1-0 «실습 환경»(접속 방법은 안내서) · P1-6-1 «내 서버에 접속하고 신원 확인»(`de-<학번>` 접속) · 1-1 «책임 공유 모델» 의 «계정·IAM 권한·접속 키 관리»
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s119 «대칭형 암호화 알고리즘» · s120·s121 «비대칭형 암호화 알고리즘»(키 한 쌍·동시 생성·공개키로 개인키 역추적 불가·RSA) · s122·s123 «키 생성 예 — Windows·Linux»(puttygen·`ssh-keygen -t rsa`·`~/.ssh/authorized_keys`) · s124 «Putty에서 개인키 지정»(.pem·.ppk)
* 이 과정 사실의 출처 — `bigdata_src/setup/docker/ec2-host/README.md` «수강생 PC 에서 접속»(`~/.ssh/config` 의 IdentityFile·LocalForward 8080) · `bigdata_src/setup/SETUP.md`(SSH `LocalForward 8080` 터널로 PC 에서 Airflow UI)

## ap-g1-python-json
<!-- G-1. 개발 도구 — Python 자료형과 JSON -->
* 본문 — 교안 1-1 «데이터 종류 — 정형, 반정형, 비정형»(`{"id": 1, "sensor1": 80.12}`·JSON Lines) · 1-2 JSON Lines 표
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/base부록.pptx` s89 «Python 자료형과 Json» · s92~s96 «리스트·튜플·사전» · s108 «JSON»(객체·배열 예시) · s109 «Json 구문 파싱이 필요할까?»(`x[0]`·`y['a']`·`z[1]['a']`)

## ap-g2-what
<!-- G-2. AI 에이전트 — 무엇이고 왜 쓰나 -->
* 본문 — 교안 2-7 «4단계 진화»·«Agent 의 세 구성요소» 장이 자세히 다룸
* 참고 원천 — `m2slide/Projects/_ppt/AgenticCoding_v1.0/AgenticCoding_V1.0.pptx` s27 «Claude Code 란?» · `~/work/AgenticCoding_lec/sources/01-part1.md` «다른 에이전트와의 차이»(Copilot 자동완성 · Cursor 편집기 채팅 · Claude Code 전체 작업) · `___pt/z_부록_forAI_2026_General.pptx` s40(코드 도구 비교)

## ap-g2-llm
<!-- G-2. AI 에이전트 — LLM 이 하는 일 -->
* 본문 — 교안 2-7 «AI 용어 ② — 실습에서 자주 쓰는 말» (LLM·컨텍스트 윈도우·환각 정의)
* 참고 원천 — `~/_git/__all/videoMaker/lib/m2slide/Projects_deck/decks/agentic-ai/SalesMarketingAI/markdown/01-day1.md` s11 «LLM 의 정체 — 다음 낱말을 잇는 모델» (flow 3칸·마지막 두 불릿)
* 참고 원천 — `…/decks/agentic-ai/LlmAndVibeCoding/markdown/02-llm-tool-evolution.md` s3 «진화의 핵심 동인» (초기 4K 토큰·컨텍스트 윈도우 확대) · `…/02.3`·`08-qa-closing.md` Q14 «관련 파일만 컨텍스트에 포함»

## ap-g2-errors
<!-- G-2. AI 에이전트 — LLM 이 틀리는 세 가지 방식 -->
* 본문 — 교안 2-7 «AI 용어 ② — 환각: 실행 출력으로 판정함» · «왜 DE 에 필요한가 — air-gap 반입 전 검증»(존재하지 않는 패키지 이름)
* 참고 원천 — `…/SalesMarketingAI/markdown/01-day1.md` s13 «LLM 이 틀리는 세 가지 방식 — 지어냄·낡음·오독» · s14 «시연 — 할루시네이션 실연»(출처 되묻기·4단계 문구) · s16 «맡기는 선»(초안만·원문과 대조)

## ap-g2-evolution
<!-- G-2. AI 에이전트 — 도구의 진화 (채팅 → IDE → CLI) -->
* 본문 — 교안 2-7 (G-2 첫 장의 내력과 같은 흐름) · 2세대 서버 동작은 본문 «VS Code Remote-SSH → EC2»
* 참고 원천 — `…/LlmAndVibeCoding/markdown/02-llm-tool-evolution.md` s6 «세대별 비교 요약»(시기·환경·컨텍스트·작업 범위·자동화) · s3~4 «진화의 핵심 동인»(성능·컨텍스트·Function Calling)
* 참고 원천 — `…/02.3.cli-based.md` s4 «2세대: 핵심 특징»(서버 환경·SSH 접속) · `…/02.1`·`02.2` 대표 도구 · `…/05-generation-comparison.md` 종합 비교
* 참고 원천 — `/Volumes/jM4_2T/Shared/___pt/z_부록_forAI_2026_General.pptx` s40 «LLM 관련 서비스-2»(Copilot·Cursor·Cline 등 코드 도구 목록)

## ap-g2-vibe
<!-- G-2. AI 에이전트 — 바이브 코딩과 그 한계 -->
* 본문 — 교안 2-7 «4단계 진화 — 누가 판단하는가»(Prompt→Vibe→Harness→Agent) · «이 과정의 자리 — 반입 코드는 Vibe 로 두지 않음»
* 참고 원천 — `…/AgenticCoding/markdown/01-part1.md` s8 «바이브 코딩(Vibe Coding)이란?»(정의·한계: 휘발성·재현 불가·맥락 단기 기억·1회용 코드에 적합·Karpathy 2025)
* 참고 원천 — `…/LlmAndVibeCoding/markdown/03-vibecoding-concept.md` s4 «핵심 원칙»(Intent-First) · s16~18 «성공 조건»(작은 단위·검증·자주 커밋) · s15 «주의사항»

## ap-g2-prompt6
<!-- G-2. AI 에이전트 — 프롬프트 여섯 요소 -->
* 본문 — 교안 2-7 «AI 용어 ① — Prompt → Context → Harness …» (프롬프트가 첫 단계)
* 참고 원천 — `…/GenContentProd/markdown/03-prompt-engineering.md` s6 «프롬프트 엔지니어링의 6대 기본 요소» · s7 «기본 요소의 실제 예»(오류 해결 가이드 예) · s4 «프롬프트 엔지니어링의 원리»(명확·구체적, 반복 과정)
* 참고 원천 — `…/SalesMarketingAI/markdown/01-day1.md` s21~22 «1줄 프롬프트와 6요소»(과제만 있으면 1줄 프롬프트) · `…/AgenticCoding/markdown/01-part1.md` s9 «프롬프트 엔지니어링이란?»(프롬프트가 규칙·스킬에 흡수)
* 참고 원천 — `___pt/z_부록_forAI_2026_General.pptx` s45~51 «프롬프트 엔지니어링 / 6대 기본 요소 / 기본 요소의 실제 예»(같은 여섯 요소)

## ap-g2-patterns
<!-- G-2. AI 에이전트 — 프롬프트 패턴, 상황에 맞게 고름 -->
* 본문 — 없음(본문은 지시문 예시 «에이전트에 줄 지시문» 만 다룸 — 교안 2-7)
* 참고 원천 — `…/GenContentProd/markdown/03-prompt-engineering.md` s9 «Zero-shot» · s10 «Few-shot» · s12 «Chain of Thought» · s15 «Role Prompting» · s16 «Constraint·Format»(JSON keys 예) · s17 «Self-Consistency·Self-Refine» · s20 «6대 패턴 정리»(시작은 Role+Constraint+Format)

## ap-g2-harness
<!-- G-2. AI 에이전트 — 하네스 구성, 어디에 무엇을 두나 -->
* 본문 — 교안 2-7 «규칙 파일 — 짧고 확인 가능하게 씀» · «도구와 권한» · «하네스 네 층» · «🖥️ 시연 — 규칙 파일·권한 모드»
* 참고 원천 — `…/AgenticCoding/markdown/01-part1.md` s33 «Claude Code 환경설정 — ~/.claude/ 구조»(글로벌·프로젝트 우선순위) · s34 «CLAUDE.md / settings.json 역할»(200줄 이내 권장) · s36 «슬래시 커맨드 자주 쓰는 5종» · s37 «하네스 정의·구성요소»(Tools·Rules·Memory·Hooks 4계층) · s10 «하네스(Harness)란?»
* 참고 원천 — hook 의 «강제력»은 본문 2-7 «도구와 권한» 의 서술을 따름. 원천의 모델 이름·버전(s35 «CLI 모델 정책»)은 낡을 수 있어 가져오지 않음

## ap-g2-loop
<!-- G-2. AI 에이전트 — 검증 루프, 한 턴과 반복 -->
* 본문 — 교안 2-7 «한 턴 안에서 일어나는 일 — 의도 → 계획 → 도구 → 확인» · «검증 루프 — 실행하고, 판독하고, 고침»(그림·4칸 카드는 본문이 자세함)
* 참고 원천 — `…/AgenticCoding/markdown/01-part1.md` s14 «Agentic Coding의 흐름»(1턴 사이클·5~30초) · `…/02-part2.md` s17 «tasks.md 작성 가이드»(5~15분 단위) · s21 «코드 생성 단계 — 자율 실행 흐름»(자율 ≠ 무인·매 task 뒤 검토) · s23 «(체크포인트) 1번 task 완료 확인»(통과 조건)

## ap-g2-safe
<!-- G-2. AI 에이전트 — 안전하게 맡기는 법, 되돌릴 길 먼저 -->
* 본문 — 교안 2-7 «Agent 의 세 구성요소»(맡기기 전 커밋·`git diff`·`git restore`·키는 환경변수) · «도구와 권한» · 교안 3-0(git)
* 참고 원천 — `…/AgenticCoding/markdown/01-part1.md` s27 «Git이 Agentic에 각광받는 이유»(격리 worktree·롤백·기록·PR 리뷰) · s24 «Docker가 Agentic에 각광받는 이유»(샌드박스·`docker run --rm`) · `…/02-part2.md` s21 (자율 ≠ 무인)
* 참고 원천 — `…/LlmAndVibeCoding/markdown/08-qa-closing.md` s21 «Q12: Git 안전망»(작업 전 커밋·`git diff`) · s8~9 «Q5: 코드를 AI 에게 보내도 안전한가»(API 키·비밀번호·개인정보·프로덕션 데이터 공유 금지, 환경변수·`.gitignore`)

## ap-g2-de
<!-- G-2. AI 에이전트 — DE 업무에서 에이전트를 쓰는 곳 -->
* 본문 — 교안 2-7 «왜 DE 에 필요한가 — air-gap 반입 전 검증» · «점검 관점 다섯 가지» · «에이전트에 줄 지시문 — 예시» · 3~4일차 «고장 내기 → 진단 지시문»
* 참고 원천 — `…/LlmAndVibeCoding/markdown/05-generation-comparison.md` s3~4 «사용 시나리오별 비교: 웹 개발·DevOps/인프라»(DB 마이그레이션·Dockerfile·CI/CD·Terraform 은 2세대 CLI, 스크립트 자동화) · `…/06-practical-cases.md` s25 «주의사항»(보안·품질 체크리스트: 민감 정보 하드코딩·API 키 노출·에러 핸들링·테스트)
* 참고 원천 — `…/AgenticCoding/markdown/02-part2.md` s48~49 «코드 리뷰 도구 개요»·«/review 실행»(diff 분석·이슈 탐지)

## ap-g2
<!-- G-2. AI 에이전트 — 용어 -->
* 본문 — 자세한 설명은 교안 2-7 절
