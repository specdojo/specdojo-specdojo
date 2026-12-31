---
specdojo:
  id: prj-0001:pjr-v8pv-worktree-build-dashboard-slow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-31T16:40:13Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-1HKX
---

# PJR-V8PV タスクの作業場所の用意が 1 件 4 分かかり、schedule の並列が効かない

## 1. 課題内容

schedule のタスクごとに作業場所で specdojo build を通しで流すため、dashboard build が 96〜170 秒かかり、用意は 1 件ずつ直列なので並列の数が効かない。評価の記録 1 件ごとに設定を読み直し、git check-ref-format を起動していた

## 2. 入力

- 2027-01-01 の full-docs の実行で測った: 用意の build 146〜217 秒、うち dashboard 96 秒以上。直した後の dashboard build は 107 秒から 30 秒

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
