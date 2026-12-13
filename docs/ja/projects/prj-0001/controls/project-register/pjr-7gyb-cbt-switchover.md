---
specdojo:
  id: prj-0001:pjr-7gyb-cbt-switchover
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-13T18:34:18Z"
  derived_from:
    - PJR-ZQB8
---

# PJR-7GYB Contract-Based Testing への切り替えで、今の試験の型 13 種類と test-docs generate をどう扱うか

## 1. 背景

CBT の 5 種類の型がそろい grade pass。今の 13 種類の deprecated 化、カタログ・文書の参照の切り替え、test-docs generate の扱いを決める（推奨: 型と参照は切り替え、生成は別項目）

## 2. 入力

- PJR-ZQB8 の完了の判断の基準: 参照元が新しい型に合っている・今の 13 種類が deprecated になっている
- PJR-878A（2026-12-13、indie 承認）で工程別の 13 種類を 5 種類ほどへ組み直すと決めた。PJR-ABY4 の 13 種類は ready に上げない

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
