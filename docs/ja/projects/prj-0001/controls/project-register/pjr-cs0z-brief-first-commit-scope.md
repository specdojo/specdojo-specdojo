---
specdojo:
  id: prj-0001:pjr-cs0z-brief-first-commit-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T09:47:09Z"
  derived_from:
    - PJR-T9Q7
---

# PJR-CS0Z 導入の直後の案内を、project の文書を main に入れない手順にそろえる

## 1. 概要

init の直後に orchestrator brief が config init を案内し、続く git add . で project の文書まで main に入る。設定だけを main に置く決定に合わせる

## 2. 入力

- PJR-SQMZ の通しの確かめで見つけた。0.24.0 に入れる
- 変える場所は src/orchestrator/brief.ts の、段階 0 と最初の commit の案内
- validate:history-links は今の specdojo-specdojo に無い script のため流さない（PJR-JR7E）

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
