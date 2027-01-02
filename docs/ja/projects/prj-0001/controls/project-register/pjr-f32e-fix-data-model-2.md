---
specdojo:
  id: prj-0001:pjr-f32e-fix-data-model-2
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
  registered_at: "2027-01-02T03:12:38Z"
  derived_from:
    - PJR-QK63
---

# PJR-F32E データ項目などの 22 文書を、Fable の指摘に沿って直す

## 1. 概要

PJR-QK63 の指摘 F-01〜F-18 を直す。人が決めること（J-01〜J-05）は変えない

## 2. 入力

- PJR-QK63 の対応結果の「指摘」の表と「文書どうしの食い違いと、正しいとする側」
- J-01〜J-05 は indie がこれから決める。F-01 と F-02 は、今の実装の動きをそのまま書く。F-04・F-05・F-09・F-10 は決まるまで直さず、対応結果の表に「決定待ち」と書く
- F-14 は、project 側に 3 つの ID を書いたときの動きをコードで確かめ、辞書だけを実装に合わせる。schema と実装は変えない
- F-16 は、PJR-E29H で `stsd-register-entry` に書いた当面の扱いに合わせる
- 英語版は無い文書なので、日本語だけを直す

## 3. 完了条件

- F-01〜F-18 の 1 件ごとに、直した文書と箇所、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/`・schema の実際に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- `cdsd-sharing`・`cdsd-execution` の対応プロセスの名前と ID が `cdfd-overview` に合っている。
- J-01〜J-05 に当たる点は、決めずに残してある。型・文書の `status`・schema・実装は変えていない。
- ほかの文書で新しい食い違いを作っていない。YAML の文書は schema の検査に通る（親の検証で確かめる）。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 指摘を直す                     | DEV  | open | -    |
| 2   | 関わる文書の食い違いを確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
