---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-19aw-20261216t231433z-8c830626
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-19AW
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/document-metadata-standard.md
---

# Review Plan: T-DOC-GRADE-1216-19AW

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: ドキュメントメタ情報標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書のメタ情報の項目・許可値・運用の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/document-metadata-standard.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-19AW/20261216T231433Z-8c830626/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/standards/document-metadata-standard.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.document-metadata-standard.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-19AW-8f654582bd-20261216T231219Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 91
- `graded_at`: 2026-12-16T23:14:31.857Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 1 / minor 5 / note 1

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 4 | 100 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 4 | 100 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=66]: 共通原則の例が `id: prj-scope`、「成果物の記述例」（本文348行）が `id: imp-business` と、プロジェクト文書の ID を修飾なしで示している。一方 `docs/ja/specdojo/standards/id-and-file-naming-standard.md` は frontmatter の `id` に正規ID `＜project-id＞:＜local-id＞` を使うとし、`prj-0001:imp-business` を例に挙げている。本書31行の project 修飾 ID の規則とも合わないため、例を `prj-0001:prj-scope`・`prj-0001:imp-business` に直す必要がある。
- `F002` [note/`vp-arc-cross-document-consistency`; line=295]: 本書は評価の対象に YAML を含めるが、参照先の `docs/ja/specdojo/references/command-reference.md`（1497行）は「現行の評価対象は Markdown」で YAML を `—path` に指定するとエラーになるとしている。実装は YAML に対応済みで本書が正しいため、command-reference 側の古い記述を直すとよい。
- `F003` [minor/`vp-arc-conciseness`; line=82]: YAML テンプレートは自身のメタ情報をトップレベルに実値で書き、生成物のメタ情報を `metadata_template` に書くという規則を、この行、本文161行、本文177〜179行の3か所で述べている。`frontmatter_template` の置き場所も本文80行と101行で重なる。2.1 節と 161 行は種別ごとの参照先だけにし、規則は雛形の各節にまとめれば判断情報を失わずに削れる。
- `F004` [minor/`vp-arc-conciseness`; line=29]: `id` のパターン `^[a-z0-9][a-z0-9-:]*$` は `common-frontmatter.schema.yaml` の `idRef` の書き写しである。`rulebook` の許容形式（本文244行）と配列の重複禁止（本文335行）も schema が検証する制約の再掲で、`standard-authoring-standard.md` の禁止事項「schema で機械検証する制約を本文に二重定義しない」に当たる。schema への参照に置き換えられる。
- `F005` [minor/`vp-qe-done-criteria`; line=66]: DC-002 について、プロジェクト文書の例の ID が命名標準の正規ID と食い違い、Markdown テンプレートの `rulebook` の要否も成果物スキーマと合っていない。DC-001 と DC-004 について、schema が検証する制約の書き写しと、`metadata_template` の規則の3か所での繰り返しが残っている。
- `F006` [minor/`vp-qe-omissions-consistency`; line=242]: 「適用範囲」は `template` を成果物向け詳細規約の対象に含め、この表は `rulebook` を必須とするが、本文109〜123行の `pm-plan-template` の例には自身の `rulebook` がない。実際の `pm-plan-template.md` も持たず、`cbt-policy-template.md` などは持つ。`.remarkrc.yaml` の `schemaRules` に `templates/` の対応がなく `lint:fm` のスキーマ検証でも検出されないため、Markdown テンプレートで必須か省略可かを明記する必要がある。
- `F007` [major/`vp-qe-config-validity`; line=133]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

## 4. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | QE | vp-qe-kata-conformance | 種類ごとの記述標準が定める構成・責務・書き方に沿っていること |
| DC-002 | QE | vp-qe-omissions-consistency | 記述が今の実装・schema・ほかの正本と食い違わないこと |
| DC-003 | BA | vp-ux-readability | 読み手が、目的の作業や判断を本文と参照先だけで終えられること |
| DC-004 | ARC | vp-arc-conciseness | 同じ説明を 2 か所に持たず、正本への参照にしていること |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `_MISSING_`
- recipe: `_MISSING_`
- sample: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_

1. フェーズ説明と完了条件が求めた磨き込みが、対象成果物に行われたかを確認する。
2. 型の欠落（`_MISSING_`）や内容の薄さがある場合は、実行記録にその扱いが残っているかを確認する。型そのものの整備が必要な場合は、改善指示に残す。
3. finding が残っている場合は、このタスクの完了を妨げるかを判断する。rulebook の必須要素の欠落や禁止事項への抵触など、完了条件に直結する finding は完了を妨げる。

確認に用いてよい文書は、宣言された文書だけに限る。具体的には、評価結果、対象成果物、本セクションの参照ファイル、`depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief`、実行記録である。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書や外部の情報を独自に探索・参照しない。

本タスクの実行に必要な fully-guided の確認方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や edit への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

## 6. 完了手順

1. 共通規約の `review の判断手順` に従い、評価結果の鮮度を確認してから完了可否を判断する。
2. result の各セクションを埋める。`評価結果の確認` には鮮度確認のコマンドと出力、grade の `verdict` / `score` / finding 件数を書く。`判断根拠` には照合した内容を、`未充足事項・改善指示` には未充足事項と改善指示を書く。`approach に応じた確認` には前章で確認した内容を、`decision` には `verdict` を書く。review result の記入はタスク完了に必須であり、未記入のまま終了しない（詳細は共通規約を参照）。
3. 文書の参照は `[[id]]` 形式（Obsidian wikilink）で記載する。行番号アンカー（`#L12-L18` など）や絶対パスは使わない。位置の補足が必要な場合は本文で述べる。
4. verdict が `complete` 以外でも、review result を記録できた場合は正常終了する（終了コード 0）。

## 7. 異常終了の条件

- 対象ファイル不明・依存未解決・result 更新不能など、review 自体を完了できない場合は異常終了する（終了コード 1）。評価結果が最新でない・評価不能であることは異常終了の理由にせず、verdict として記録する。
- 標準エラー出力に理由を出力する（例: `review-blocked: <reason>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f` `docs/ja/projects/prj-0001/execution/conventions/bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f.txt`
