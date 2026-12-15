---
specdojo:
  id: prj-0001:pjr-98j1-imp-data-test-ref
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-15T10:02:17Z"
  derived_from:
    - PJR-CMZ2
---

# PJR-98J1 影響調査（データ）の型に残る旧試験の型への参照を付け替える

## 1. 概要

imp-data の rulebook の位置づけがテストの反映先を deprecated の itc-* にしている参照を CBT の型へ付け替え、ほかの残りも grep で確かめる

## 2. 入力

- 2026-12-15、indie が推奨（小さな todo で直す）を承認

## 3. 完了条件

- [[specdojo:imp-data-rulebook]]（cli の `docs/ja/specdojo/rulebooks/imp-data-rulebook.md`）の「位置づけ」で、テストへの反映先が deprecated の `itc-*` になっている参照を、Contract-Based Testing の契約一覧（[[specdojo:cbt-contracts-rulebook]]）などの今の型へ付け替えている。imp-data の sample・recipe・template にも同じ参照があれば揃える。
- cli の `docs/ja/specdojo/` で、deprecated でない型から旧試験の型（`atc`・`etc`・`itc`・`stc`・`utc` とその index、`tsp-index`・`imp-test`・`trc-requirements-to-tests`）への参照がほかに残っていないかを grep で確かめ、結果を対応結果に書く。残っていれば同じく付け替える。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
