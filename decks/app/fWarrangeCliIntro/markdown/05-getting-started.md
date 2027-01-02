---
title: "도입하기"
type: ppt
---

# 05. 도입하기

#layout-chapter

::: part
Chapter 5.
:::

## 설치부터 첫 복구까지

---

## 설치 — Homebrew

```bash
brew tap finfra/tap
brew install finfra/tap/fwarrange-cli
```

::: points
* 설치되는 것은 실행 명령이 아니라 **메뉴바 헬퍼 데몬**(`fWarrangeCli.app`)임
* 로그인 시 자동 시작되며, 백그라운드에서 REST 서버(:3016)로 대기
* 요구사항: **macOS 14.0+**
:::

---

## 접근성 권한 — 최초 1회

::: points
* 창을 읽고 옮기려면 macOS 접근성 권한이 필요함
* **시스템 설정 › 개인정보 보호 및 보안 › 손쉬운 사용**에서 허용
* 권한을 켜야 캡처·복구가 동작함 (최초 1회 설정)
:::

---

## 첫 사용 흐름

```text
# 1) 지금 배치를 이름 붙여 캡처
POST /api/v2/capture      { "name": "coding" }

# 2) 창을 흐트러뜨린 뒤

# 3) 저장한 배치로 복구
POST /api/v2/layouts/coding/restore
```

::: points
* capture → 흐트러뜨림 → restore, 이 세 걸음이 기본 사용법의 전부
:::

---

## 라이선스와 링크

::: points
* **무료(비상업)** — CC BY-NC 4.0로 비상업 용도 자유 사용. 상업적 사용은 별도 상용 라이선스
* 소스는 공개되어 있음 (공개 저장소 `fWarrange_public`)
* 메뉴바 GUI로 쓰고 싶다면 **fWarrange 앱**(App Store, 유료)이 같은 엔진을 그래픽 인터페이스로 제공함
:::

| 자료 | 위치 |
| :--- | :--- |
| CLI (무료) | [github.com/Finfra/fWarrange_public](https://github.com/Finfra/fWarrange_public) |
| GUI 앱 (유료) | fWarrange — App Store (메뉴바 인터페이스) |
| 홈페이지 | [finfra.kr](https://finfra.kr) |
