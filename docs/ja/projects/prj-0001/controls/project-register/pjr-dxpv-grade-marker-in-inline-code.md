---
specdojo:
  id: prj-0001:pjr-dxpv-grade-marker-in-inline-code
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-16T21:26:27Z"
  completed_at: "2026-12-17T01:04:01Z"
  conclusion: 採点の機械的な検査が、インラインコードとコードブロックの中の目印を数えないように直した。個票の close の検査も同じ処理を使う。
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

### 5.1. 解決内容

- cli の `src/shared/markdown-code.ts` に、インラインコードとフェンスコードを改行を残して除く `stripMarkdownCode` を置いた。PJR-GQFX で `src/register/update.ts` に書いた処理を移したもので、次の 3 か所が同じ処理を使う。
  - `src/grade/plan.ts` の `deterministicResults`（今回の直し。kata と成果物の目印の違いは変えていない）
  - `src/register/update.ts` の個票の昇格の判定
  - `src/register/work-table.ts` の作業内容の表の検査
- 移すときに、閉じていないバッククォートが後ろの段落・リスト項目・見出し・表のセルのバッククォートと対になり、間の目印が隠れる不足を直した。リストと引用の中のフェンスコードも除く。`register close` の判定にも同じ直しが効く。
- 過去の grade result に残る `vp-qe-config-validity` の指摘を、次の grade plan へ前回の指摘として渡さないようにした。渡すと、採点の agent が誤検出を同じ文言で再掲しうるため。目印が残っていれば `grade apply` の検査が改めて指摘する。
- `docs/ja/specdojo/references/command-reference.md` に、数えない範囲と前回の指摘の扱いを書いた。

### 5.2. 確認結果

- テストを `tests/src/shared/markdown-code.test.ts`（新規）、`tests/src/grade/yaml.test.ts`、`tests/src/grade/repo-results.test.ts` に足した。インラインコード、複数行のコードブロック、閉じていないバッククォート、1 行に両方がある場合の行番号を含む。テストと型検査の実行は、親の検証で行う。
- 標準の文書を目印で検索した範囲では、`sample-authoring-standard` の「未確定の事項は…明示する」の 1 行だけが、目印をコードで囲まずに書いている。成果物としての採点では今後も major になるため、標準の側でインラインコードにする必要がある。この項目では変えていない。
- 4 文字以上の字下げだけで書いたコードブロックは除かない。リストの続きの行と区別できず、本文の目印を見落とすおそれがあるため。

### 5.3. CHANGELOG に書く事項

「不具合修正」に次を足す。

- `specdojo grade` の機械的な検査（`vp-qe-config-validity`）が、インラインコードとコードブロックの中の `_TODO_`・`_ASSUMPTION_` まで未解決の目印と数え、記法を説明する文書に major を付ける不具合を直しました。過去の採点に残るこの検査の指摘は、再評価の plan に前回の指摘として示しません。`register close` の `_TODO_` の判定も同じ処理にそろえ、閉じていないバッククォートの後ろに残る目印を見落とさないようにしました（PJR-DXPV）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-gqfx-todo-marker-false-positive-in-inline-code]]: `register close` の同じ誤検出の直し
- [[specdojo:command-reference]]: 検査の仕様の記載先
- [[specdojo:sample-authoring-standard]]: 目印をコードで囲んでいない行が残る標準
