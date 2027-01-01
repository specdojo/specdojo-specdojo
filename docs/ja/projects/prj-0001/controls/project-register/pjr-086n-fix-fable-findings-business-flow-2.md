---
specdojo:
  id: prj-0001:pjr-086n-fix-fable-findings-business-flow-2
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
  registered_at: "2027-01-01T14:08:26Z"
  derived_from:
    - PJR-BDBK
---

# PJR-086N 実行・評価・対話の入口の 14 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-BDBK の指摘 F-01〜F-18 を直す。人が決めること（J-01〜J-08）は変えない

## 2. 入力

- PJR-BDBK の対応結果の「指摘」の表（F-01〜F-18）と「文書どうしの食い違いと、正しいとする側」
- J-01〜J-08 は indie がこれから決める。F-03 は今の実装・CDFD・BR に合わせて BPS を直し、br-review-verdict の U-03 は未決のまま残す。F-04 は事実の文と例外を直し、未決は閉じない。F-10 は J-03 に当たるので直さず、未決の印を付けて当面の扱いに今の実装（実行中に検知する）を書く
- 済んだ cdfd-overview の P-11 の括弧書き（F-06 と同じ点）も直す
- 判定の無いレビューの扱いは PJR-R9C2 で扱う。文書は変えない

## 3. 完了条件

- F-01〜F-18 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- 人の確定のタスク（F-01・F-02・F-04）の記述が、`cdfd-exec-cycle`・`bps-task-completion`・`stsd-task-execution` でそろっている。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-08 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | F-01〜F-05（重い）を直す | DEV  | open | -    |
| 2   | F-06〜F-18（軽い）を直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
