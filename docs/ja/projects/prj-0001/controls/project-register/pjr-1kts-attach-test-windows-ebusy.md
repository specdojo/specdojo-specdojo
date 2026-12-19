---
specdojo:
  id: prj-0001:pjr-1kts-attach-test-windows-ebusy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  registered_at: "2026-12-19T14:12:09Z"
  derived_from:
    - PJR-556R
---

# PJR-1KTS Windows で attach のテストの片付けが EBUSY で揺れて失敗するのを直す

## 1. 概要

tests/src/orchestrator/attach.test.ts の「runOrchestratorAttach with the watch in another process」の afterEach の rmSync が、Windows の CI で一時フォルダを消せず EBUSY で失敗することがある。子のプロセスの終わりを待つなどで揺れをなくす。

## 2. 入力

- 2026-12-19 の PR #6 の Onboarding の windows-git-bash で失敗し、job のやり直しで通った。maxRetries 20・retryDelay 100 でも足りなかった。12/18 の Onboarding の失敗も同じ揺れの可能性がある。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
