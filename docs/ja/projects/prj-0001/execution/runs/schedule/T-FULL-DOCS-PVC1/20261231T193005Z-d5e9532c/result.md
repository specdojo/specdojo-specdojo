---
specdojo:
  id: prj-0001:xer-t-full-docs-pvc1-20261231t193005z-d5e9532c
  type: exec-result
  task_id: T-FULL-DOCS-PVC1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-PVC1/20261231T193005Z-d5e9532c/plan.md
  started_at: "2026-12-31T19:30:17.854Z"
  completed_at: "2026-12-31T19:40:54.049Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opr-incident-response.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opr-incident-response.md` の採点の指摘を直した。変更は 1 ファイルで、79 行の追加と 83 行の削除。
- 解消した指摘は F002・F004・F006・F008・F009・F010・F012。停止の操作（F008・F012）は対象の特定・操作・確認の表にし、`exec stop` の実装と照らした。
- F001・F003・F007・F011 は模擬の期限・操作・記録項目を明記したが、模擬そのものは未実施。
- F005（分量）は正本との重複を削ったが一部の解消にとどまる。F013 は判断が要るため未対応。
- executor の `prettier` と `markdownlint` は成功。runner の検査は、適用されたものがすべて成功し、残りは変更の種類により非適用。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-incident-response.md`: 停止の操作を、対象の特定・操作・確認の表にした。模擬検証の期限・操作・記録項目を明記した。reopen の手順は `opd-incident-response` への参照に、アラート対応の表は箇条書きに置き換えた。証跡の表のうち `opr-index` と重なる行は参照に置き換えた。F002・F004・F006・F009・F010 の指摘も解消した。

## 3. 申し送り

- 判断が要る指摘 F013: `OPS` が `PO` へ引き上げる条件の `_ASSUMPTION_` は `opd-incident-response` でも未確定。`PO` の確定が必要。概要の `_UNDECIDED_` も同様に `PO` の判断待ち。
- 模擬検証は未実施（F001・F003・F007・F011）。`OPS` が登録簿の項目を起票し、本書を `ready` にする判断の前に終える。
- F005（分量）は一部の解消にとどまる。文字数は手元の grep による概算で約 10,000 字（元は 10,383 字、minor の上限は約 9,360 字）。停止の操作の追加が必要だったため、これ以上は必要な手順や完了条件を削らないと届かない見込み。再採点で確かめる。
- 型の気づき: 文書 ID `specdojo:opr-rulebook`、箇所は frontmatter の `sample`。大きさの指標と plan の参照 sample が、一覧の先頭の `specdojo:opr-access-control-sample` になり、障害対応の題材には `specdojo:opr-incident-sample` があるのに使われない。直し方の案: 成果物の `&lt;term&gt;` に対応する sample を選ぶ、または成果物側で sample を指定できるようにする。

## 4. 進め方と型の適用

参照した文書は、rulebook（`opr-rulebook`）と sample（`opr-access-control-sample`）、`opd-incident-response`、`opr-index`、`prj-overview`。指摘の照合のため、exec運用ガイド、`cli` の `src/exec` のコード、routine の定義も読み取り専用で参照した。停止の操作は `src/exec/stop-command.ts` と `stop-request.ts` に照らした。 既存記述は、正本と重なる部分を削除または参照へ置き換えた。具体的には、reopen の手順を `opd-incident-response` への参照に、証跡の表の `opr-index` と重なる行を参照にした。アラート対応の表は箇条書きにした。 未解消の指摘と次のアクションは次のとおり。 - F001・F003・F007・F011: 模擬は未実施。`OPS` が登録簿の項目を起票し、本書を `ready` にする判断の前に終える。 - F005: 手元の概算で約 10,000 字（元は 10,383 字、minor の上限は約 9,360 字）。停止の操作の追加が必要だったため、必要な手順や完了条件を削らないとこれ以上は届かない見込み。再採点で確かめる。 - F013: `PO` の判断が必要なため直していない。
