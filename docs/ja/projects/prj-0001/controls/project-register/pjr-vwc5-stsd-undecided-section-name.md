---
specdojo:
  id: prj-0001:pjr-vwc5-stsd-undecided-section-name
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-20T01:13:46Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-MDBW
---

# PJR-VWC5 stsd の rulebook と template で、未決事項の章名を揃える

## 1. 概要

stsd-rulebook の章構成の表は「未決事項」、同じ rulebook の記述ガイドの章と stsd-template の章は「今後の検討メモ」で、名前が食い違う。1 つに揃え、sample と既存の stsd の成果物、検査の誤検出が出ないかも確かめる。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 実物: cli の stsd-rulebook.md の 69 行目（表の「未決事項」）と 161 行目（6.6. 今後の検討メモ）、stsd-template.md の 76 行目（6. 今後の検討メモ）。

## 3. 完了条件

- specdojo-cli の stsd-rulebook の章構成の表と記述ガイドの章、stsd-template の章で、未決の論点を書く章の名前を 1 つに揃える。どちらに揃えるかは、他の rulebook の同じ役目の章の名前（「未決事項」が多いか）を数えて決め、理由を個票の対応結果に書く。
- stsd の sample と、specdojo-cli の product 文書の stsd の成果物（`stsd-*.md`）で、揃えた名前と違う章名があれば同じ名前に直す。直した文書の一覧を対応結果に書く。
- 条件付きの章（未決事項が無ければ省く章）の扱いの文は変えない。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` を通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
