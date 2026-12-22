---
specdojo:
  id: prj-0001:xer-pjr-eg5q-20261222t195846z-f022b039
  type: exec-result
  task_id: PJR-EG5Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EG5Q/20261222T195846Z-f022b039/plan.md
  started_at: "2026-12-22T19:59:00.776Z"
  completed_at: "2026-12-22T21:41:59.561Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 第 10 組の 19 件を原文と文単位（表はセルごと、図は訳したラベルの行ごと）に照合し、英語だけで通読して、cli の英語版 16 件を修正した。修正差分は原文と照合し直した。3 件（ステークホルダー登録簿の sample・template、成功基準の template）は照合の結果、変更なし。個票の作業内容・対応結果・関連ドキュメントを記入した。確認済み: 19 件すべての本文・表・図のラベル、日本語の訳し残し、英語版のある参照先の章名、用語集と翻訳標準への適合、Prettier と markdownlint。未確認: `specdojo-docs-lint translation-structure` と構造テストは executor の実行環境でコマンドが許可されず実行できなかったため、親 runner の `cli:test-docs` に任せた。cli の `git status` も許可されず、変更ファイルの一覧は編集の記録による。日本語原文・用語集・翻訳標準・CHANGELOG・保護された設定は変更していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/prj-overview-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-scope-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-stakeholder-register-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-scope-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/prj-issues-and-approach-sample.md`: 変更
- `cli:docs/en/specdojo/samples/prj-overview-sample.md`: 変更
- `cli:docs/en/specdojo/samples/prj-scope-sample.md`: 変更
- `cli:docs/en/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md`: 変更
- `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:docs/en/specdojo/templates/prj-overview-template.md`: 変更
- `cli:docs/en/specdojo/templates/prj-scope-template.md`: 変更

## 3. 申し送り

- 構造検査（`specdojo-docs-lint translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は executor の実行環境で許可されず未実行。親 runner の `cli:test-docs` の結果で確かめる。見出し・リンク・コードブロック・表の行数と列数、`translated_from` の `source_hash` と `date` は変えていない。
- レビューの担い手は再開の指示に従い fable（Claude Fable 5.2）。先行の試行（codex）は利用上限で作業前に止まり、引き継いだ変更はない。
- 意味・強さ・範囲の修正（原文／直す前／直した訳）: (1) prj-scope-rulebook 禁止事項の理由「成功基準と受入条件との責務重複を防ぐ」: It prevents overlapping responsibilities … → To prevent overlapping responsibilities …（意味）。(2) prj-scope-recipe「上位の期待効果と境界の理由で…たどれる」: traceable by the expected benefit above it → traceable to the higher-level expected benefit（意味）。(3) prj-overview-rulebook「制度/契約」: an institution or contract → a regulation or contract（意味）。(4) prj-overview-recipe「QCD を扱う場合も」: When QCD is also covered → Even when QCD is covered（条件）。(5) prj-scope-sample・prj-scope-template「追加・削除・変更」: adding to, reducing, or changing → adding to, removing from, or changing（動作）。(6) 成功基準の sample「店主代表（PO）は改善案を承認し、次回の判定へ引き継ぐ」: …, and it is carried over → … and carries it over（主体）。(7) 成功基準の sample「…タスクは未完了とする」: is not completed → counts as not completed（強さ）。(8) 成功基準の recipe「技術的な確認は、どの業務価値を支えるために要るのか」: … support, and why is it needed for that? → Which business value is a technical check needed to support?（足しすぎ）。(9) ステークホルダー登録簿の recipe「計画への反映」: “Reflection in the communication plan” → “Reflection in the plan”（足しすぎ）。
- 用語の修正: sample 3 件（課題と解決アプローチ・概要・成功基準）の「引き継ぎ」「引き継ぎメモ」を handover / hand over / handover note から handoff / hand off / handoff notes へ（レビュー済みの `bac-sample.md`・`pm-organization-sample.md` に合わせた）。prj-scope-recipe の「関係者で相談する」を The people involved → The stakeholders。prj-overview-rulebook の「利用時の取捨選択方針」を the selection policy at the time of use へ。
- 読みやすさだけの修正件数: issues rulebook 2、issues sample 1、issues template 1、overview recipe 8、overview rulebook 2、overview sample 1、overview template 3、scope recipe 3、stakeholder recipe 2、stakeholder rulebook 1、成功基準 recipe 3、成功基準 rulebook 1。ほかは 0。
- 翻訳標準・用語集への追加案（本タスクでは変更していない）: (a) 一般の引き継ぎ・引き継ぎメモも handoff / hand off / handoff notes と訳し、handover は「引渡し」だけに使う旨を、用語集の `handoff` の説明か翻訳標準の「訳語」に足す。範囲外の `prj-charter-sample.md`・`pm-plan-sample.md`・`prj-comparison-of-alternatives-sample.md`・`pm-raci-sample.md`・`pm-quality-management-plan-sample.md` などにも handover が残るので、各組のレビューで原文を確かめる。(b) 「追加・削除・変更」は add / remove / change と訳し、削除を reduce にしない。(c) 疑問詞が 3 つ以上重なる文（誰のどの課題に、どの働きかけを行うと、どの変化が生じるか）は、原文の順に並べた並列の問いに訳す。
- 原文側の論点（直していない）: (1) `prj-stakeholder-register-recipe.md` と同 rulebook は列名を「計画への反映」と書くが、template と sample の列名は「コミュニケーション計画への反映」。日本語側でそろえてから英語版の引用を合わせる。(2) `prj-overview-rulebook.md` の「全体方針」は対象を「基本方針、狙いの共有」と書くが、章の名前は「基本的な考え方」「実現したいこと」。(3) `prj-overview-recipe.md` の「原則名は日本語だけでもよい。英語名を付ける場合は訳を添える」は日本語の成果物を前提にした規則で、英語版の読み手には当てはめ方が分からない。
- 英語版のない参照先（追加時に章名・表示名を再照合する）: `specdojo:document-metadata-standard`（概要の作成ルールが章名 “Document revision and retirement, and life cycle change management” を挙げる）、`specdojo:deliverables-reference`、`specdojo:pm-change-request-log-sample`、`specdojo:dec-sample`。
- 日本語が残るのは翻訳標準の「訳さないもの」に当たるファイル名 2 か所（`プロジェクト概要.md`、`成功基準と受入条件.md`）だけ。配置のパス `docs/ja/projects/&lt;project-id&gt;/...` も原文のまま残した。
- 直さなかった判断: 概要の sample の原則名 Record First・Small Start, Improve Later の日本語の言い換えの省略、来店客を visitor とする訳、定着を adoption・範囲を range とする訳、「運用開始後2週間で判定する」を Two weeks after operation starts とする訳は、意味・範囲の誤りではないため変更していない。理由は個票の対応結果に記録した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script がない）
- 適用外の検証: `npm run validate:catalog`（プロジェクトリポジトリの package.json に `validate:catalog` の script がなく、`docs/ja/projects/` の変更は個票 1 件だけで成果物カタログの対象を変えていない）
- 適用外の検証: `npm run validate:schema:file`（変更した `*.yaml`・`*.yml` のファイルがない）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure &lt;cli:docs/en/specdojo の対象 19 件&gt;`（executor の実行環境でこのコマンドが許可されず実行できなかった。親 runner の `cli:test-docs`（`cli:tests/docs/specdojo/translations.test.ts`）の結果で、error がないことと用語の warning を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-EG5Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-EG5Q` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-EG5Q` | merged    | not applicable | `582c74731dc6b72e36ec5cf82d64710981583004` | 2026-12-22T21:42:41.762Z |
| `prj-0001:PJR-EG5Q` | `vscode`   | `develop`              | `exec/prj-0001-PJR-EG5Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T21:42:41.762Z |

<!-- markdownlint-enable MD013 -->
