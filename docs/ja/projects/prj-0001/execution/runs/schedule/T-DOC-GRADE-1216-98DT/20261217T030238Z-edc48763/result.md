---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-98dt-20261217t030238z-edc48763
  type: exec-result
  task_id: T-DOC-GRADE-1216-98DT
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-98DT/20261217T030238Z-edc48763/plan.md
  started_at: "2026-12-17T03:02:51.321Z"
  completed_at: "2026-12-17T03:06:47.570Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/philosophy/needs-to-implementation-philosophy.md
---

# Edit Result

## 1. 実施内容

- grade の指摘 F001〜F011（major 1 件、minor 10 件）はすべて解消したと executor が報告している。判断が要る指摘はない。
- 変更は `cli:docs/ja/specdojo/philosophy/needs-to-implementation-philosophy.md` の 1 件で、差分は 31 行の追加と 50 行の削除。status は `draft` のまま。
- runner が実行した検査のうち、適用対象のもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）は通過した。そのほかは変更の種類により対象外となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/philosophy/needs-to-implementation-philosophy.md`: 概念全体対応表に `SpecDojo の代表的な成果物` 列を追加し、例である旨と成果物リファレンスへの参照を付けた（F001・F006）。Ryu の説明を `specdojo-philosophy` の記述に合わせた（F002）。導入の「概念／本質」表を概念全体対応表の `本質（問い）` 列へ統合した（F003）。`典型的なアンチパターン` の表を削除して各概念章の本質的な失敗を正本とし、要求の章には失敗の 1 文を移した（F004）。要件の本質的な失敗の言い直しをまとめた（F005）。要件の例を pass / fail を判定できる条件に書き換えた（F007）。型で起こせる範囲を仕様と要件に限り、「なぜ」は人が確定するという限定を加えた（F008）。非機能要件の行と説明を追加した（F009）。見出し `補足` を `&lt;概念&gt;の本質的な失敗` に改名した（F010）。`Shall/How混同` を `What（条件）とHowの混同` に改めた（F011）。

## 3. 申し送り

- 見出しの変更: 4.2・5.2・6.4・7.2・8.2 の `補足` を `&lt;概念&gt;の本質的な失敗` に改名した。`典型的なアンチパターン`・`横断的なアンチパターン`・3 章の `補足` の小見出しは削除し、内容は 3 章の直下にまとめた。cli の `docs/ja/specdojo` で本書を参照する箇所を検索した範囲では、文書全体への参照だけで、見出しを指す参照はなかった。
- F007・F009 の例の数値（商品5点を1分以内、2秒以内、説明1回）は、説明のために置いた例示値で、プロジェクトの決定値ではない。参照した `sample-authoring-standard` の共通サンプル文脈の値は転記していない。
- F001・F006 の代表的な成果物の対応は、`deliverables-reference` の各成果物の目的をもとにした例示で、分類の決まりを新たに定めたものではない。
- 進め方と型の適用: rulebook / recipe / sample はいずれも `_MISSING_` のため適用せず、`philosophy-authoring-standard` と既存の章構成を基準にした。指摘の確認には `specdojo-philosophy` と `deliverables-reference` を参照した。判断が要る指摘はない。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（docs/ja/projects/ 配下の成果物を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:04:12.369Z に再開

## 4. 進め方と型の適用

rulebook / recipe / sample はいずれも `_MISSING_` のため適用せず、`philosophy-authoring-standard` と既存の章構成を基準にした。指摘の確認には `specdojo-philosophy` と `deliverables-reference` を参照した。 重複の解消として、導入の「概念／本質」表は概念全体対応表へ統合した（F003）。`典型的なアンチパターン` の表は、各概念章の「本質的な失敗」とほぼ同じ内容のため削除し、各概念章を正本にした（F004）。要件の本質的な失敗で同じ主張を繰り返していた箇所もまとめた（F005）。 追加した具体例のうち、要件の数値は説明用の例示値で、プロジェクトの決定値ではない。代表的な成果物の対応も例示であり、分類の決まりを新たに定めたものではない。
