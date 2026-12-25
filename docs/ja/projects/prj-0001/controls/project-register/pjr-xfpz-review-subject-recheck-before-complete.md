---
specdojo:
  id: prj-0001:pjr-xfpz-review-subject-recheck-before-complete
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
  registered_at: "2026-12-25T22:01:24Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-9T1P
  commit_type: fix
  commit_scope: exec
---

# PJR-XFPZ 完了を記録する前に、review の対象が変わっていないかを runner が確かめない

## 1. 課題内容

review 中に対象の文書が変わったことの検出が review の担当の確認に頼っていて、変わった文書を完了と記録しうる

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: BAC-07 の C-08 に足りない。`changed-during-review` の判定は review の agent が書く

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
