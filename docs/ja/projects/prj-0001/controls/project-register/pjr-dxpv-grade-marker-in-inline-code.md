---
specdojo:
  id: prj-0001:pjr-dxpv-grade-marker-in-inline-code
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-16T21:26:27Z"
  derived_from:
    - PJR-C5HG
---

# PJR-DXPV grade の機械的な検査が、記法の説明の中の _TODO_ を未解決の目印と数える

## 1. 課題内容

grade の vp-qe-config-validity の検査が、インラインコードやコードブロックの中の _TODO_・_ASSUMPTION_ にも一致し、記法を説明しているだけの標準に major が付く。直しようがないため、手直ししても pass にならない

## 2. 入力

- 場所は cli の src/grade/plan.ts の deterministicResults。行ごとに正規表現で見ており、インラインコードを除いていない
- register close の同じ誤検出は PJR-GQFX で直した。同じ考え方（インラインコードとコードブロックの中を除く）を使える見込み
- 標準の採点（2026-12-17）では、記述標準を中心に複数の文書がこの major を受けた

## 3. 影響範囲

成果物を対象にした grade（`--target deliverable`）を受ける文書のうち、目印の記法を説明しているもの。標準の採点では、記述標準を中心に major が付いた。

## 4. 対応方針

検査が目印を探す前に、インラインコードとコードブロックを除く。次を完了条件とする。

- grade の機械的な検査（`src/grade/plan.ts` の `deterministicResults`）が、インラインコードとコードブロックの中の `_TODO_`・`_ASSUMPTION_` を数えない。
- 本文にそのまま書かれた目印は、今までどおり major にする。1 行に両方がある場合は、外の目印だけを数える。示す行番号は元の本文の行と一致する。
- 対象ごとの今の違い（kata は `_TODO_` だけ、成果物は両方）は変えない。
- PJR-GQFX の直しに使える共通の処理があれば使い、同じ処理を 2 つ持たない。
- 当たる例と当たらない例（インラインコード、複数行のコードブロック、閉じていないバッククォート）のテストがある。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。依存と `package.json` は変えない。
- 親の検証は executor の後に runner が流す。executor は、流していないコマンドを検証の欄に書かない。

executor が検査とテストを直し、オーケストレーターが差分と標準の文書での結果を確かめて cli の develop へ取り込む。標準の手直しの run が終わってから着手する。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
