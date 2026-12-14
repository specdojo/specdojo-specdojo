---
specdojo:
  id: prj-0001:pjr-gsef-test-docs-cbt
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-13T22:19:27Z"
  derived_from:
    - PJR-7GYB
---

# PJR-GSEF test-docs generate を Contract-Based Testing の型に合わせて作り直す案を出す

## 1. 概要

PJR-7GYB で別項目にした生成の作り直し。生成する文書の形を新しい型に合わせる案を出し、利用者が決める

## 2. 入力

- PJR-7GYB（2026-12-14、indie 承認）で、test-docs generate は今の形で残し、作り直しは別の todo で扱うと決めた
- PJR-KV9V の残課題: 要求の ID の tag の書式（@req:`<要求文書ID>`:`<項目ID>`）の正本を trc-requirements-to-tests-rulebook から CBT の型（cbt-test-code など）へ移すかも、ここで合わせて決める

## 3. 完了条件

- `test-docs generate` が生成する文書の形を、Contract-Based Testing の型（とくに cbt-contracts の契約一覧と cbt-test-code の「テストコードが正本」）に合わせて決め直す案が、選択肢・利点・欠点とともに対応結果にある（対象別の文書をやめて契約一覧の行とレポートの結果のトレースだけを生成する、など）。
- 案を決める判断は利用者が行う。決まったら、実装の完了条件を足す。

- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- この run ではファイルを変えず、案を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
