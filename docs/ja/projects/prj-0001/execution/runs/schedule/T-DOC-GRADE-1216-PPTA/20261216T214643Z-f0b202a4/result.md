---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-ppta-20261216t214643z-f0b202a4
  type: exec-result
  task_id: T-DOC-GRADE-1216-PPTA
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-PPTA/20261216T214643Z-f0b202a4/plan.md
  started_at: "2026-12-16T21:46:55.363Z"
  completed_at: "2026-12-16T21:58:48.171Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/guide-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- Guide 記述標準の採点指摘のうち F001〜F004 と F006〜F009 について、executor が正本・schema・実装に照らして修正と重複整理を行いました。差分は 1 ファイルで、33 行の追加と 45 行の削除です。
- F005（推奨表のカラム定義の扱い）は、決まりの意味を変えないと解けないため本文を据え置き、判断が要る指摘として申し送りました。
- F010（未解決の目印が残っているという指摘）は、該当箇所が記法の説明であるため誤った指摘と判断し、説明を残しました。
- 親 runner の検査では、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`（cli）、`lint:d2`（cli）、`test:docs`、`validate:schema` が passed でした。適用条件に当たらない検査は `not_applicable` です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/guide-authoring-standard.md`: 採点指摘 F001〜F004、F006〜F009 に対応しました。対象の論点は次のとおりです。ファイル名・ID 規則の参照先、Frontmatter の説明の二重記載、規範を guide で定義しないことなどの重複記述、禁止事項の理由の不足、本文中の水平線の禁止規則の欠落、「次に読む文書」の件数と記述例の食い違い、`id` の形式の説明、共通ラベルの表記です。共通ラベルの説明は、インラインコード表記（`_TODO_`、`_UNDECIDED_`、`_ASSUMPTION_`、`_CONTEXT_:`）に改めました。

## 3. 申し送り

- 判断が要る指摘（F005）: `構成の原則` の「guide は固定の標準章構成を持たず、テーマ単位で章立てする。」（および `guide-content.schema.yaml` に表の必須制約がないこと）と、`記述ガイド` の「推奨表のカラム定義（例: 操作、目的、手順、注意点）を 1 つ以上提示する。」が食い違っている。表の設置義務かカラム定義の説明義務か推奨かが定まっておらず、必須・任意・例外の範囲（決まりの意味）を変えないと解けないため本文は据え置いた。選択肢: (A) 複数の操作・設定・選択肢を比較する場合に表での整理を推奨（任意）とし推奨カラム例を示す記述に改める、(B) すべての guide に表を 1 つ以上置くことを必須とし満たすべき条件を明記する、(C) standard / rulebook 向け要件からの混入とみなして当該項目を削除する。
- 誤った指摘と判断した理由（F010）: `major` / `vp-qe-config-validity`（「未解決の `_TODO_` / `_ASSUMPTION_` が残っています。」）が指す `記述ガイド` の該当行は、実際の未解決事項ではなく共通ラベルの記法の説明であるため、plan の方針（「記法の説明としての `_TODO_` などの目印は残してよい」）に従い説明を残した。なお、元の記述が生の斜体目印になっていた点は `specdojo:document-metadata-standard` の `文脈の目印` に従いインラインコード表記（`_TODO_` / `_UNDECIDED_` / `_ASSUMPTION_` / `_CONTEXT_:`）へ修正した（F009 解消）。`cli/src/grade/plan.ts` の `vp-qe-config-validity` 検査はコードスパンを除外せず文字列一致で判定するため、記法説明を含む文書への誤検知解消には CLI 実装側の調整が別途候補となる。
- 適用外の検証: `npm run validate:schema:file`（YAML ファイル（`*.yaml` / `*.yml`）の変更を含まないため）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更対象が `cli:docs/ja/specdojo/standards/guide-authoring-standard.md` のみであり、`docs/ja/projects/` 配下の変更を含まないため）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（`pjr-*.md` や既存の `plan.md` / `result.md`）の変更を含まず、`project` の `package.json` にも `validate:history-links` スクリプトがないため）
- 適用外の検証: `npx specdojo catalog build --project prj-0001`（`dct-*.yaml` の変更を含まないため）
- 適用外の検証: `npx specdojo register build --project prj-0001`（`pjr-index.md` の変更を含まないため）
- 適用外の検証: `npx specdojo exec refresh --project prj-0001`（`sch-*.yaml` の変更を含まないため）

## 4. 進め方と型の適用

plan で rulebook・recipe・sample はいずれも `_MISSING_` とされています。executor は、採点指摘を正本・schema・実装に照らして確認し、修正と重複整理を行いました。F005 は、固定の章構成を持たないという `構成の原則` と、推奨表のカラム定義を提示するという `記述ガイド` の記述の関係が定まらないため、本文を変えずに選択肢を申し送っています。F010 は、記法の説明としての目印は残してよいという plan の方針に従いました。目印の表記は `specdojo:document-metadata-standard` の `文脈の目印` に合わせてインラインコードにしています。
