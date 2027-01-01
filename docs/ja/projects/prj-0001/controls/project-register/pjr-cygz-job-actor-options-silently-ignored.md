---
specdojo:
  id: prj-0001:pjr-cygz-job-actor-options-silently-ignored
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T16:02:32Z"
  derived_from:
    - PJR-AX5X
---

# PJR-CYGZ Job の実行で、使われない担当の指定が何も知らせずに無視される

## 1. 課題内容

exec run --job で 2 段にならない場合の --executor-by / --reporter-by と、統合前に review する Job の --executor-by は、エラーも表示もなく使われない。断るか、使われないことを知らせるかを決めて直す

## 2. 入力

- PJR-AX5X の対応結果の「既存の規則を実装と照らした結果」の R-03 の行と「残したこと」。根拠は cli:src/exec/run/job.ts と cli:src/exec/run/shared.ts
- 実際に動かす確かめはまだしていない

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
