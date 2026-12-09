---
specdojo:
  id: prj-0001:pjr-f8kt-empty-product-merge-commits
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-09T12:04:48Z"
  derived_from:
    - PJR-4FZY
---

# PJR-F8KT cli を変えない run でも specdojo-cli の develop に空の merge が入る

## 1. 概要

SPL-06。cli を変えない exec run --register でも、specdojo-cli の develop に中身の無い merge の commit が入る（例: 6b0cbb4・539264b）

## 2. 入力

- productMergeState は祖先のブランチの merge を飛ばす。原因の確かめ方と直し方の案（merge-tree の tree が統合先と同じなら merge しない）は 4FZY の対応結果にある
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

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
