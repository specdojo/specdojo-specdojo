---
specdojo:
  id: prj-0001:pjr-d1av-kata-grade-fixes-rulebooks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-20T00:43:24Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-AW56
---

# PJR-D1AV grade で needs-work の rulebook 8 件を手直しする

## 1. 概要

PJR-AW56 の rulebook の組。utc・tml・cstd・bdd・dct・trc-requirements-to-tests・tsp-index・sf-index の 8 件を、最新の grade の指摘で手直しして grade し直す。

## 2. 入力

- PJR-AW56 を 3 つの組に分けた（indie の判断、2026-12-20）。この組を先に流し、template と sample・recipe の組はこの組の後に流す。

## 3. 完了条件

- 直す範囲: 次の型について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/rulebooks/` の rulebook 8 件（utc・tml・cstd・bdd・dct・trc-requirements-to-tests・tsp-index・sf-index）とする。
- rulebook を変えたときは、対応する sample・template との食い違いが出ていないかを確かめる。食い違う箇所は直さずに対応結果へ書き、後の組（template、sample・recipe）や別の項目で揃える。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に対象を grade し直し、verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
