---
title: "도입하기"
type: ppt
---

# 05. 도입하기

#layout-chapter

::: part
Chapter 5.
:::

## 설치부터 첫 확장까지

---

## 설치 — Homebrew

```bash
brew tap finfra/tap
brew install finfra/tap/fsnippet-cli
brew services start fsnippet-cli
```

::: points
* 설치되는 것은 실행 명령이 아니라 **백그라운드 헬퍼 데몬**임
* `brew services start`로 기동하면 로그인 시 자동 시작, REST 서버(:3015)로 대기
* 요구사항: **macOS 14.0+**
:::

---

## 접근성 권한 — 최초 1회

::: points
* 다른 앱의 입력창에서 트리거를 감지·확장하려면 접근성 권한이 필요함
* **시스템 설정 › 개인정보 보호 및 보안 › 손쉬운 사용**에서 허용
* 권한을 켜야 확장이 동작함 (최초 1회 설정)
:::

---

## 첫 사용 흐름

::: flow {.accent-1}
* 스니펫 폴더를 지정하거나 기존 Alfred 스니펫을 import
* 임의 앱의 입력창에서 트리거를 타이핑 → 즉시 확장
:::

```text
# 로컬 헬퍼 데몬(:3015) 상태·스니펫 확인
GET /api/v1/cli/status     # 데몬 상태
GET /api/v1/snippets       # 스니펫 목록
```

---

## 라이선스와 링크

> 라이선스 — 공개 저장소 `fSnippet_public` 의 LICENSE 파일을 따름.

::: points
* GUI로 쓰고 싶다면 **fSnippet 앱**(App Store, 유료)이 같은 확장 엔진을 그래픽 인터페이스로 제공함
:::

| 자료 | 위치 |
| :--- | :--- |
| CLI (무료) | [github.com/Finfra/fSnippet_public](https://github.com/Finfra/fSnippet_public) |
| GUI 앱 (유료) | fSnippet — App Store |
| 홈페이지 | [finfra.kr](https://finfra.kr) |
