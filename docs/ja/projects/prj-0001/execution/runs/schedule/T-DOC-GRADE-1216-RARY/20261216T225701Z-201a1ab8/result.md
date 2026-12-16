---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-rary-20261216t225701z-201a1ab8
  type: exec-result
  task_id: T-DOC-GRADE-1216-RARY
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-RARY/20261216T225701Z-201a1ab8/plan.md
  started_at: "2026-12-16T22:57:12.742Z"
  completed_at: "2026-12-16T23:00:39.906Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/template-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/template-authoring-standard.md` の採点指摘を直し、F001〜F012 を修正した。
- F013（major）は、記法説明の `_TODO_` / `_ASSUMPTION_` に対する機械検査の誤検出と判断し、直していない。
- 見出し・ID・`status` は変更していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/template-authoring-standard.md`: 採点指摘 F001〜F012 を反映した。表を使う場合のカラム定義の適用条件を限定し、重複していた説明を統合または削除した（差分は追加 32 行、削除 34 行）。

## 3. 申し送り

- 判断が要る指摘は、F013 の扱いを除き executor から報告されていない。F013 の次のアクションは executor の申し送りを参照する。
- F013（major / vp-qe-config-validity）は未修正。対象文書の `_TODO_` / `_ASSUMPTION_` は記法の説明で、未解決の記入箇所ではない。`src/grade/plan.ts` の `deterministicResults` は本文を行単位で照合し、インラインコードを除外しないため、再採点でも同じ指摘が出る見込み。次のアクション: 検査側でインラインコードとコードブロックを除外するか、誤検出として扱うかを決める。
- F009: 「推奨表のカラム定義を 1 つ以上提示する」を、Markdown テンプレートで表を使う場合に限定した。根拠は、表を持たない同梱テンプレート（`pjr-note-template.md`、`dct-index-template.md` など）が既にあり、YAML テンプレートには当てはまらないこと。
- 統合・削除の記録: 骨組みの正本の説明は `適用範囲` に統合し、`出力フォーマットと命名` と `構成の原則` の重複を削除。YAML のルートキー・必須キー・型の記述は `構成の原則` に統合。章番号の禁止事項は `構成の原則` と、`{lower_snake}` の禁止は `他のプレースホルダ記法との使い分け` と重複するため `禁止事項` から削除。「埋めれば成果物として成立する粒度」は、埋める対象が一つに決まるという名称の判定条件に置き換えた。`grade apply` の説明は `specdojo:document-metadata-standard` の再掲のため削除。
- 参照した資料: `specdojo:standard-authoring-standard`、`specdojo:document-metadata-standard`、`specdojo:rulebook-authoring-standard`（template に関する行）、`prj-0001:prj-overview`、共通規約 2 件。指摘の照合のため `src/catalog/document-target.ts`、`src/catalog/generate.ts`、`src/grade/plan.ts`、`src/grade/core.ts`、`tests/src/grade/yaml.test.ts`、同梱テンプレートも読み取り専用で確認した。rulebook / recipe / sample は plan で `_MISSING_` のため、記述標準の構成は `specdojo:standard-authoring-standard` を基準にした。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T22:58:19.308Z に再開

## 4. 進め方と型の適用

型の適用: rulebook / recipe / sample は plan で `_MISSING_` のため、記述標準の構成は `specdojo:standard-authoring-standard` を基準にした。 参照した資料: `specdojo:standard-authoring-standard`、`specdojo:document-metadata-standard`、`specdojo:rulebook-authoring-standard`（template に関する行）、`prj-0001:prj-overview`、共通規約 2 件。指摘の照合のため、`src/catalog/document-target.ts`、`src/catalog/generate.ts`、`src/grade/plan.ts`、`src/grade/core.ts`、`tests/src/grade/yaml.test.ts`、同梱テンプレートも読み取り専用で確認した。 統合・削除の根拠: - 骨組みの正本の説明は `適用範囲` に統合し、`出力フォーマットと命名` と `構成の原則` の重複を削除した。 - YAML のルートキー・必須キー・型の記述は `構成の原則` に統合した。 - 章番号の禁止事項は `構成の原則` と、`{lower_snake}` の禁止は `他のプレースホルダ記法との使い分け` と重複するため、`禁止事項` から削除した。 - 「埋めれば成果物として成立する粒度」は、埋める対象が一つに決まるという名称の判定条件に置き換えた。 - `grade apply` の説明は `specdojo:document-metadata-standard` の再掲のため削除した。 F009 の判断: 推奨表のカラム定義の要求は、Markdown テンプレートで表を使う場合に限定した。表を持たない同梱テンプレート（`pjr-note-template.md`、`dct-index-template.md` など）が既にあり、YAML テンプレートには当てはまらないためである。 F013 を直さなかった理由: 対象文書の該当箇所は記法の説明で、未解決の記入箇所ではない。`src/grade/plan.ts` の `deterministicResults` は本文を行単位で照合し、インラインコードを除外しないため、再採点でも同じ指摘が出る見込みである。次のアクションは、検査側でインラインコードとコードブロックを除外するか、誤検出として扱うかを決めることである。
