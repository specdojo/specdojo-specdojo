---
specdojo:
  id: prj-0001:xer-pjr-d1av-20261220t011906z-2335a4c8
  type: exec-result
  task_id: PJR-D1AV
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-D1AV/20261220T011906Z-2335a4c8/plan.md
  started_at: "2026-12-20T01:19:17.467Z"
  completed_at: "2026-12-20T01:22:13.481Z"
  agent: sonnet-executor
  block_reason: "executor validation failed or not run: npm run check:kata-column (in cli)"
---

# Edit Result

## 1. 実施内容

- PJR-D1AV のうち、tsp-index-rulebook の指摘 F001（major）を手直しした。標準の適用範囲を責務の境界に限り、ケースの正本はテストコードで本書より優先すると明示した。
- サイズは 21852 バイトで上限内。個票の大きさの表と対応結果も更新した（個票は runner 管理の変更）。
- dct-rulebook の F003・F004 は template 側の食い違いのため PJR-VJ1Z に回し、この項目では触っていない。
- runner の検証（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）は通った。他は変更種別により非適用。executor が流した `npm run check:kata-column` は 1 回目の修正後のみで、2 回目は流していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 非推奨の tsp-index rulebook の本文 1 文を直し、標準の適用範囲を責務の境界に限定した。個別ケースの正本はテストコードで、本書より優先すると明記した（grade の F001 への対応）。

## 3. 申し送り

- grade の再実行は統合後にオーケストレーターが流す。この回の executor は grade を流していない。
- dct-rulebook の F003・F004 は template 側の食い違いのため、template の組（PJR-VJ1Z）で直す。この項目では触っていない。
- grade の再実行（tsp-index-rulebook を含む 7 件の pass の確認）は、統合後にオーケストレーターが流す。
- lint:md・lint:fm・validate:schema・check:kata-column は親 runner の検証で確かめる。check:kata-column は 1 回目の修正後に通っており、2 回目は流していない。

## 4. 進め方

grade の指摘（F001）を読み、tsp-index-rulebook の該当 1 文だけを最小限に修正した。サイズ上限を確認し、個票の作業内容と対応結果を実績に合わせた。検証は親 runner の結果に任せた。
