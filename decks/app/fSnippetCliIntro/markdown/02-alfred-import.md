---
title: "Alfred 스니펫, 그대로 들고 온다"
type: ppt
---

# 02. Alfred 스니펫, 그대로 들고 온다

#layout-chapter

::: part
Chapter 2.
:::

## 이미 만들어 둔 스니펫을 재등록 없이 가져오기

---

## 갈아타기의 진짜 비용

::: points
* Alfred로 스니펫 수백 개를 만들어 쓰던 사람에게
* 새 도구로 옮긴다는 건 곧 **그 수백 개를 다시 등록**한다는 뜻
* 이 재설정 부담 때문에, 더 나은 도구가 있어도 갈아타지 못함
:::

::: answer
도구를 바꾸는 비용은 기능이 아니라, 쌓아 둔 자산을 옮기는 수고에 있음
:::

---

## Alfred 스니펫을 import 한 번으로

::: points
* fSnippet은 **Alfred 스니펫을 가져오는 import**를 제공함
* 기존 스니펫이 트리거와 함께 그대로 넘어옴 — 하나씩 다시 만들 필요 없음
:::

```text
# 로컬 헬퍼 데몬(:3015)에 Alfred 스니펫 가져오기 호출
POST /api/v1/import/alfred
```

::: points
* 가져온 뒤에는 **폴더별 prefix/suffix 규칙**을 지정해 트리거 방식을 맞출 수 있음
:::

---

## 파일·폴더 기반이라 다루기 쉬움

::: points
* fSnippet의 스니펫은 파일·폴더로 저장됨
* 폴더 단위로 규칙을 걸고, 목록·검색으로 관리
* Alfred에서 넘어온 스니펫도 같은 구조 안에서 함께 관리됨
:::

```text
# 폴더 목록 / 폴더별 규칙 확인
GET /api/v1/folders
GET /api/v2/settings/snippet-folders/{folder}
```

---

## Before → After

| 상황 | Before | After |
| :--- | :--- | :--- |
| 도구 이전 | 수백 개 재등록 | import 한 번 |
| 트리거 방식 | 새로 설정 | 폴더별 규칙으로 맞춤 |
| 이후 관리 | 도구에 종속 | 파일·폴더로 다룸 |

::: answer
Alfred는 타사 상표 — 사실 서술로만 언급함
:::
