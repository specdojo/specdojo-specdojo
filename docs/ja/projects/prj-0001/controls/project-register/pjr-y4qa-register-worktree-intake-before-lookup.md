---
specdojo:
  id: prj-0001:pjr-y4qa-register-worktree-intake-before-lookup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:32:03Z"
  due_on: null
  derived_from:
    - PJR-CFND
---

# PJR-Y4QA exec run --register --worktree が、sync ブランチの記帳を取り込む前に項目を探して止まる

## 1. 課題内容

起票した直後の項目を --worktree で実行すると、自動の取り込みの前に Register item not found で止まる。register branch-merge を先に流せば動く

## 2. 入力

- 2026-12-18 5:29 に PJR-B8JN の実行で起きた。PJR-CFND は worktree 実行の動きを変えない範囲だったため対象外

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
