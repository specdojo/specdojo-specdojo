---
specdojo:
  id: prj-0001:pjr-3cty-windows-posix-path-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-09T14:38:13Z"
  due_on: "2026-12-09"
  derived_from:
    - PJR-W1DB
---

# PJR-3CTY Windows で POSIX の絶対パスを前提にしたテスト 7 件を直す

## 1. 概要

specdojo-cli の Windows の CI（`Onboarding / windows-git-bash`）で、ユニットテスト 7 件が POSIX の絶対パス（`/work/...`）を前提にしているため失敗する。0.15.1 の公開の PR #1 がこの必須チェックで止まっている。テストを、実行している OS の絶対パスで組み立てる形に直す。

## 2. 入力

- 利用者の判断（2026-12-09）: 案 A（todo を起票して exec run --register で直す）。0.15.1 の公開の PR #1 の必須チェック Onboarding / windows-git-bash が失敗し、publish.mjs が止まった
- 失敗のログ: <https://github.com/specdojo/specdojo-cli/actions/runs/48315910901/job/148345113509>。repo-worktree-paths.test.ts の read-only agent roots の 3 件（claude・copilot・opencode）は 12/8 の 0.15.0 の前から失敗している。record-paths.test.ts の 4 件（maskRecordValue / recordJson の 1 件、registered roots の 3 件）は J6YD で増えた
- 原因の見立て: テストが /work/... の POSIX の絶対パスを登録・期待値にしているが、Windows では実装が resolve でドライブ付き（C:\work\...）に直す。実装は Windows の C:\ の形を扱えており、テストの側の問題と見ている。実装を変える必要が分かったら、変えずに止めて理由を書く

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
