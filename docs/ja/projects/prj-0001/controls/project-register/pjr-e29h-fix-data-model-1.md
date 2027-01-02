---
specdojo:
  id: prj-0001:pjr-e29h-fix-data-model-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T02:52:48Z"
  derived_from:
    - PJR-4CHX
---

# PJR-E29H 状態とコードの定義の 10 文書を、Fable の指摘に沿って直す

## 1. 概要

PJR-4CHX の指摘 F-01〜F-19 を直す。人が決めること（J-01〜J-03）は変えない

## 2. 入力

- PJR-4CHX の対応結果の「指摘」の表と「文書どうしの食い違いと、正しいとする側」
- J-01・J-02 は indie がこれから決める。F-01 は、今の実装の動きを当面の扱いとして両方の文書に書き、位置づけを `_UNDECIDED_`（決める人: PO、決める時機: この 2 文書を ready にする前）として残す
- F-15 は、古くなる行を今消す。F-19 は照合を別の項目にするので、本文は「未照合の遷移がある」と分かる形に直し、項目の ID は書かない

## 3. 完了条件

- F-01〜F-19 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- F-05 の直しで、`stsd-task-execution` と `br-execution-result-judgment` の完了を止める条件がそろっている。
- 同じことを書いているほかの文書で、新しい食い違いを作っていない。`ready` の文書を変えた場合は、変えた箇所と理由が表にある。
- J-01〜J-03 に当たる点は、決めずに残してある。型と文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 指摘を直す                     | DEV  | open | -    |
| 2   | 関わる文書の食い違いを確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
