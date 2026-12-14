---
specdojo:
  id: prj-0001:pjr-6ck8-test-scope-standard-cbt
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-13T23:06:56Z"
  derived_from:
    - PJR-KV9V
---

# PJR-6CK8 test-document-scope-standard を非推奨にするか、Contract-Based Testing の型の書き分けに書き直すかを決めて直す

## 1. 概要

参照元は deprecated の tsp-index-rulebook と docs-site のメニューだけになった。非推奨にするか書き直すかを決めて直す

## 2. 入力

- PJR-KV9V の残課題（2026-12-14）

## 3. 完了条件

- `test-document-scope-standard`（cli の `docs/ja/specdojo/standards/test-document-scope-standard.md`）の扱いの案を、少なくとも次の 2 つで比べ、個票の対応結果に書いている。
  - 案 A: deprecated にし、冒頭に Contract-Based Testing の型（cbt-policy など）への案内を入れる。
  - 案 B: Contract-Based Testing の型の書き分け（どの型に何を書くか）の標準に書き直す。
- 比べる観点は、今の参照元（deprecated の `tsp-index-rulebook` と文書サイトのメニュー）、cbt-policy の rulebook が既に書き分けを担っているか（重なり）、保守の手間、利用者の読みやすさ。案ごとの利点と欠点の表と、推奨とその理由を添える。
- 案を決める判断は利用者が行う。この run ではファイルを変えない。決まったら、直す完了条件を足す。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
