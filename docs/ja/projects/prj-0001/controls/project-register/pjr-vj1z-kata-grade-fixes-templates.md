---
specdojo:
  id: prj-0001:pjr-vj1z-kata-grade-fixes-templates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-20T00:43:56Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-AW56
  depends_on:
    - PJR-D1AV
---

# PJR-VJ1Z grade で needs-work の template 5 件を手直しする

## 1. 概要

PJR-AW56 の template の組。pm-decision-log・dct-non-functional-requirements・dct-project-management・dct-external-interface-specs・pjr-views-by-status の 5 件を、最新の grade の指摘で手直しして grade し直す。

## 2. 入力

- PJR-AW56 を 3 つの組に分けた（indie の判断、2026-12-20）。rulebook の組（PJR-D1AV）の後に流す。

## 3. 完了条件

- 直す範囲: 次の型について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/templates/` の template 5 件（pm-decision-log・dct-non-functional-requirements・dct-project-management・dct-external-interface-specs・pjr-views-by-status）とする。
- 対応する rulebook の今の規則に合わせる。rulebook の組の項目が対応結果に書いた食い違いのうち、この組の template に当たるものも直す。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に対象を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

- dct-rulebook の F003・F004（major、2026-12-20 の grade）が指す dct-project-management-template の食い違い（`sch-track-launch` と `sch-milestones` の `depends_on` に `sch-strategy-<track>` が無い）を直す。統合の後に dct-rulebook も grade し直し、pass になることを確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
