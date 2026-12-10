---
specdojo:
  id: prj-0001:pjr-qkgn-split-remaining-large-src-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-10T22:15:01Z"
  derived_from:
    - PJR-K02Q
  commit_type: refactor
---

# PJR-QKGN 1,000 行を超える残りの src のファイル 6 件を分ける

## 1. 概要

NAM-10 の残り。job.ts・schedule-task.ts・create-commands.ts・register-worktree.ts・results.ts・parent-validation.ts を責務ごとに分ける（PJR-K02Q の続き）

## 2. 入力

- 対象: src/exec/run/job.ts・src/exec/run/schedule-task.ts・src/register/create-commands.ts・src/exec/run/register-worktree.ts・src/exec/results.ts・src/exec/parent-validation.ts（PJR-4FZY の NAM-10 の分ける候補）
- PJR-K02Q と同じく、動きを変えず import の入口を保つ
- src/register/create-commands.ts は PJR-5P8Q で 1,058 行から 1,165 行に増えた（2026-12-11、feature/register-update-work-rows）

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
