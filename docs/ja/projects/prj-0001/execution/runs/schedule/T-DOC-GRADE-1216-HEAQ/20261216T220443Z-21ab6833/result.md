---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-heaq-20261216t220443z-21ab6833
  type: exec-result
  task_id: T-DOC-GRADE-1216-HEAQ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-HEAQ/20261216T220443Z-21ab6833/plan.md
  started_at: "2026-12-16T22:04:54.988Z"
  completed_at: "2026-12-16T22:16:44.794Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/philosophy-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/philosophy-authoring-standard.md` の採点指摘のうち、F001〜F005 と F007〜F010 を解消した（executor の報告による）。major の F001 は、重複していた記述の統合で対応した。
- major の F011 は、記法の説明であるインラインコードを未解決の目印と判定した誤検出と判断し、記述を維持した。
- minor の F006 は、必須要素の範囲という決まりの意味が変わるため本文を直さず、判断が要る指摘として申し送った。
- 親 runner の検査では、`cli` の `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`test:docs`・`validate:schema` が成功した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/philosophy-authoring-standard.md`: 重複していた規定を1か所にまとめ、他は参照に置き換えた。`Frontmatter 規約` の項目値は参照文と表に一本化した。`導入ブロック` は文体を「である」体にそろえ、書式、Guide 記述標準への参照、本文スキーマの検証対象を明記した。一覧表の位置は「個別の説明より前」とした。`禁止事項` に水平線区切りの禁止を加え、各項目に具体例と理由を補った。`運用ルール` には、本標準の構成や `導入ブロック` の規約を変える場合の整合確認先を追加した。

## 3. 申し送り

- 判断が要る指摘（F006 / `vp-qe-verifiability`）: 原則・概念ごとに書くべき要素について、`構成の原則` の表（`個別の説明`、必須 `○`）は「意味、目的、適用範囲」（`典型的な誤り` で「原則・概念を取り違えた場合に起きること」、`基本方針` で「それを守らなかった場合に何が起きるか」）、`記述ガイド` は「名称、短い定義、SpecDojo 上の意味」と定めており、必須要素の範囲が食い違っている。いずれに統一しても必須項目の範囲（決まりの意味）が変わるため本文は変更せず申し送る。選択肢A: 既存の `specdojo-philosophy.md`・`needs-to-implementation-philosophy.md` の実態に合わせ、`個別の説明` を「名称・定義（意味）・理由または SpecDojo 上の位置づけ」とし、「取り違えた・守らなかった場合に起きること」は `典型的な誤り` で示す形に一本化する。選択肢B: 「名称・短い定義・目的・適用範囲・SpecDojo 上の意味」をすべて `個別の説明` の必須要素として統合し、既存 philosophy 文書も追従させる。
- 誤った指摘の記録（F011 / `vp-qe-config-validity`）: `記述ガイド` の ``- 未確定事項や仮置き情報は、`_TODO_`/`_UNDECIDED_`/`_ASSUMPTION_` のラベルで記述する。``は未解決のプレースホルダではなく、[[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の`文脈の目印`（「記法の説明や元の指示の引用では、インラインコードまたはコードブロックを使い、未反映の指示と区別する」）に従った記法の説明である。`cli:src/grade/plan.ts`の`deterministicResults`がインラインコードを除外せず行単位で`/_TODO_|_ASSUMPTION_/`を検出したことによる誤検出であり、plan の方針（「誤った指摘は直さず、理由を result に書く」「記法の説明としての`_TODO_` などの目印は残してよい」）に従って記述を維持した。
- 進め方と型の適用の記録（reporter 転記用）: `rulebook` / `recipe` / `sample` はいずれも `_MISSING_`（`not-needed`）のため、`depends_on` の [[specdojo:standard-authoring-standard|Standard 記述標準]]、`based_on` の [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]・[[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]、プロジェクトコンテキストの [[prj-0001:prj-overview|プロジェクト概要: SpecDojo]]、ならびに対象文書・finding が参照する `cli:docs/ja/specdojo/schemas/v1/philosophy-content.schema.yaml`・`cli:docs/specdojo/schemas/v1/philosophy-frontmatter.schema.yaml`・[[specdojo:guide-authoring-standard|Guide 記述標準]]・既存 `*-philosophy.md`・実装（`cli:packages/docs-lint/src/remark-md-content.ts`、`cli:src/grade/plan.ts`）に照らして最小限の統合・修正を行った。(1) F001・F005（DC-004）: 判定可能な規約・他正本の値の扱い（旧 `基本方針`・`禁止事項` 2項目・`運用ルール`）と操作手順の扱い（旧 `基本方針`・`禁止事項`）を `禁止事項` に統合して `基本方針` からは参照に置き換え、章番号・末尾 `.`（旧 `構成の原則`・`禁止事項` 2項目）を `構成の原則` に、導入ブロックの省略・改名・順序変更禁止（旧 `導入ブロック`・`禁止事項`）を `導入ブロック` に統合した。(2) F002・F005（DC-004）: 冒頭文・`目的・適用範囲`・`Frontmatter 規約` に重複していたメタ情報・命名標準・スキーマ参照と項目値を `Frontmatter 規約` の参照文と表に一本化し、`based_on` 等の項目名をインラインコード化した。(3) F003・F010: `導入ブロック` の文体を「である」体に統一し、`**ラベル**` 段落＋箇条書きの書式と [[specdojo:guide-authoring-standard|Guide 記述標準]] の `導入ブロック` への参照を明記した。(4) F004: `運用ルール` に本標準の構成・`導入ブロック` 変更時の `philosophy-content.schema.yaml`・[[specdojo:guide-authoring-standard|Guide 記述標準]]・既存 `*-philosophy.md` との整合確認を追加した。(5) F007: 一覧表の位置を「本文の早い段階」から判定可能な「個別の説明より前」に改めた。(6) F008・F009・F005（DC-001）: `philosophy-content.schema.yaml` の `forbid_thematic_break` に合わせて `導入ブロック` の検証対象を明記し、`禁止事項` に水平線区切りの禁止を追加するとともに全項目へ具体例と理由を補った。
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更対象は `cli:docs/ja/specdojo/standards/philosophy-authoring-standard.md` であり、`docs/ja/projects/` 配下の変更を含まないため適用外。）
- 適用外の検証: `npm --prefix ../cli run validate:schema:file`（変更対象は Markdown（`.md`）のみであり、`*.yaml` / `*.yml` の変更を含まないため適用外。）
- 適用外の検証: `npm --prefix ../cli run validate:history-links`（履歴蓄積ファイル（`pjr-*.md` や既存の実行計画・結果）を変更していないため適用外。）
- 適用外の検証: `npx specdojo catalog build --project prj-0001`（成果物カタログ（`dct-*.yaml`）を変更していないため適用外。）
- 適用外の検証: `npx specdojo register build --project prj-0001`（プロジェクト登録簿（`pjr-index.md`）を変更していないため適用外。）
- 適用外の検証: `npx specdojo exec refresh --project prj-0001`（Schedule（`sch-*.yaml`）を変更していないため適用外。）

## 4. 進め方と型の適用

`rulebook` / `recipe` / `sample` はいずれも `_MISSING_` のため、宣言された依存文書、`based_on`、プロジェクトコンテキストを基準にした。あわせて、対象文書と指摘が参照するスキーマ、Guide 記述標準、既存の `*-philosophy.md`、実装に照らし、統合と修正を必要な範囲にとどめた。 - F001・F005: 判定可能な規約の扱いと操作手順の扱いは `禁止事項` に、章番号の規定は `構成の原則` に、導入ブロックの省略・改名・順序変更の禁止は `導入ブロック` に統合した。 - F002: メタ情報、命名、スキーマ参照と項目値の重複を `Frontmatter 規約` に一本化した。 - F003・F010: 導入ブロックの書式と参照先を明記し、文体を統一した。 - F004: `運用ルール` に変更時の整合確認先を追加した。 - F007: 一覧表の位置を判定できる表現に改めた。 - F008・F009: 本文スキーマの `forbid_thematic_break` に合わせて水平線の禁止を追加し、禁止事項に理由と具体例を補った。 - F006（未解消）: `個別の説明` の必須要素が章ごとに食い違うが、どれに統一しても必須項目の範囲が変わる。次のアクションは、申し送りの選択肢から人が判断することである。 - F011（直さない）: 該当行はラベル `_TODO_` などの記法の説明である。実装がインラインコードを除外せずに行単位で検出したことによる誤検出と判断した。
