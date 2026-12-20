---
specdojo:
  id: prj-0001:pjr-z195-cmdref-exec-structure
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:15:17Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-GQHB
---

# PJR-Z195 コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える

## 1. 概要

command-reference-exec の ## を目的で分け、各サブコマンドの中を同じ #### の並び（何をするか・書式・例・詳しい動き・終了コード）にそろえる。残りの群の形の見本にする。

## 2. 入力

- - indie の指摘（2026-12-20）: コマンドリファレンスは分割して良くなったが、まだ読みにくい。`###` のレベルまで使って章立てを工夫すれば読みやすくなるのでは。
  - オーケストレーターの調べ: exec の章では、サブコマンドの中に見出しが無く、`exec run` は細かい場合分け（変更範囲の予約・rate limit・agent の決め方）が先に並び、基本の使い方と例が最後にある。サブコマンドの並びも、保守用の `exec shorten-run-dirs` が先頭で、よく使う `exec run` は 8 番目。
  - 進め方（indie の承認）: exec で形を決めて確かめ、残りの 5 つの群のファイルは別の項目でそれに合わせる。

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
