---
specdojo:
  id: prj-0001:pjr-b4en-samples-follow-changed-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:36:29Z"
  due_on: null
  derived_from:
    - PJR-B8JN
    - PJR-1WZS
---

# PJR-B4EN 影響調査（I/F）と非機能の索引の手本を、変えた型に合わせる

## 1. 概要

PJR-B8JN と PJR-1WZS の後に残った、手本 2 件の記述の差をそろえる

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `cli:docs/ja/specdojo/samples/imp-interface-sample.md` の尺度の表が、`imp-interface-rulebook` の 3 観点の条件と食い違わない（契約互換性の低に値や行数だけが変わる場合、障害波及の中に正しい値で続けられる場合、連携先調整の中に改修を切替日の後に回せる場合を含む）。案件の業務名は残し、4 件の I/F の判定と件数は変えない。
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md` の「関連ドキュメント導線」が、契約一覧の手本（`cbt-contracts-sample`）に行がある要件（性能の 2 件に加え、`nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004`）と、まだ行がない要件を区別している。
- 上の 2 文書のほかは変えない。文書 ID・`status`・見出しの名前・`CHANGELOG.md`・依存・`package.json` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査とテストは親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
