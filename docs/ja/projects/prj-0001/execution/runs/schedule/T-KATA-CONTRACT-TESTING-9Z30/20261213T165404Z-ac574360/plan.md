---
specdojo:
  id: prj-0001:xrp-t-kata-contract-testing-9z30-20261213t165404z-ac574360
  type: exec-plan
  rulebook: none
  task_id: T-KATA-CONTRACT-TESTING-9Z30
  name: "型の grade とレビュー"
  mode: review
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/samples/cbt-consistency-sample.md
---

# Review Plan: T-KATA-CONTRACT-TESTING-9Z30

## 1. このフェーズで行うこと

review の前に、runner が rulebook と sample の組（rulebook が宣言する recipe・template を含む）を grade の --target kata で評価する。この評価結果と、対応する rulebook・sample・recipe・template を読み、章構成・判断基準・例の充実度・相互整合と、cbt-policy との整合（定義・用語・段・関門を言い直していないか、出典のない下位の用語がないか）をレビューする。sample の done_criteria だけで完了としない。成果物・型は変更せず、指摘と根拠を review result に残す。
PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合が本文にないことも確かめる。人の確定はこの track に入れず、確定の前に確かめるべき点は review result に書く。

## 2. 対象成果物

- `name`: 契約の整合性の確認（Contract-Based Testing）の完成例
- `depends_on`:
  - [[specdojo:cbt-policy-sample]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:cbt-policy-sample]]、[[specdojo:bac-sample]]、[[specdojo:sac-sample]]、[[specdojo:clis-sample]]、[[specdojo:ifx-api-sample]]、[[specdojo:ifx-cmd-sample]]
- 個票の `入力`: なし
- `overview`: 駄菓子屋の販売管理 CLI を題材に、契約どうしの食い違いを何で確かめるかの完成例を示す
- `path`: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`
- `rulebook`: `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-9Z30/20261213T165404Z-ac574360/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`
- grade の対象種別（`--target`）: `kata`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-sample.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-KATA-CONTRACT-TESTING-9Z30-252a5d0254-20261213T164908Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 92
- `graded_at`: 2026-12-13T16:50:43.774Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 1 / minor 2 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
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
| `vp-pm-dependency-risk` | 3 | 75 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-kata-conformance` | 2 | 50 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-pm-dependency-risk`; line=18]: 後方互換の行は `ifx-api-kinuya-products.yaml` の公開版を前提にしていますが、契約一覧ではこの仕様が未同梱で箇所も _UNDECIDED_ のため、比べられる版がありません。この依存を「メモ / 将来課題」に影響する行・決まるまでの扱いとともに書くか、商品マスタを決まるまで後方互換の行から外してください。
- `F002` [minor/`vp-qe-omissions-consistency`; line=36]: 契約一覧の前提の行「商品マスタの取得の要求・応答」と「印刷の 1 回の起動の長さ」（`execution.timeout_seconds`）が、確かめ方の一覧にもメモにもありません。両立性の行を足すか、相手の保証が手に入らない理由と決まるまでの扱いをメモに書いてください。
- `F003` [major/`vp-qe-kata-conformance`; line=5]: rulebook は `based_on` に `cbt-contracts` を必須としていますが、sample の Frontmatter の `based_on` に `specdojo:cbt-contracts-sample` がなく、概要もインラインコードで指すだけです。`based_on` に足し、概要の参照を `[[specdojo:cbt-contracts-sample|...]]` の wikilink にしてください。

型の整備を含む schedule の追加完了条件: 以下の型すべてに最新の `--target kata` の `pass` が必要。`needs-work` / `fail` は `incomplete` とし、`complete-with-findings` でも完了扱いにしない。未評価・未解決・古い結果は `grade-stale`、読取不能は `grade-unavailable` とする。各対象の鮮度を判定前にも確認し、review 中の変更は `changed-during-review` とする。

型の評価対象（`rulebook`、`--target kata`）: `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-rulebook.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T16:52:08.581Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 5 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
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
| `vp-qe-kata-conformance` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-omissions-consistency`; line=10]: 文書間の照合・人の確認の記録を使う理由を「書く」と求め、禁止事項でも「理由なく」を禁じているが、理由を書く場所（確かめ方の一覧の列か、人の確認の記録の章か、メモ / 将来課題の章か）が本文要件に定義されていないため、置き場を明記する
- `F002` [minor/`vp-qe-kata-conformance`; line=35]: based_on に cbt-policy・cbt-contracts を必須としているが、sample の based_on に cbt-contracts-sample が含まれていないため、sample を直すか rulebook の必須の範囲を見直して両者を揃える
- `F003` [minor/`vp-qe-kata-conformance`; line=59]: 相手の保証が手に入らない前提を「相手に前提とする契約のテストに委ね」るとしているが、sample のメモの表と recipe の良い例は「照合は人が行い」としており、決まるまでの扱いが食い違うため、どちらかに統一する
- `F004` [minor/`vp-qe-kata-conformance`; line=66]: 人の確認の記録を template・sample は 4 列の表（突き合わせ・確かめる役割・記録に残すもの・不適合と保留の扱い）で書き、recipe も「不適合と保留の扱い」の列を参照しているが、rulebook には列の定義がないため、確かめ方の一覧と同様に列を小節で定義する
- `F005` [minor/`vp-ux-language-consistency`; line=11]: 「正本」を突き合わせる契約の正本の文書の意味（17・25・52 行目など）と、検査結果・人の判断の正の置き場の意味の両方で使っており、89 行目の禁止事項の理由で両者が混在して読み手が取り違えるため、後者を「正の記録」などの別の語に言い換える

型の評価対象（`recipe: specdojo:cbt-consistency-recipe`、`--target kata`）: `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-recipe.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 95
- `graded_at`: 2026-12-13T16:53:17.202Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 3 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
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
| `vp-qe-kata-conformance` | 3 | 75 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-omissions-consistency`; line=132]: rulebook の禁止事項「単体・結合などの工程の名前で章や突き合わせを分ける」に対応する確認がレビュー観点・仕上げチェックにないため、「突き合わせや章を工程名で分けていない」項目を仕上げチェックに加えるべきである。
- `F002` [minor/`vp-qe-kata-conformance`; line=77]: rulebook は人の確認の記録に判断した役割と日付を残すよう求めるが、recipe の問い（本文 77 行目）・深掘り手順 6（本文 107 行目）・レビュー観点「記録の完結」（本文 129 行目）が「版・判断・役割・根拠」だけで日付を挙げていないため、日付を加えて rulebook と揃えるべきである。
- `F003` [minor/`vp-qe-kata-conformance`; line=89]: rulebook は相手の保証が手に入らない前提を「相手に前提とする契約のテストに委ね」るとするが、recipe の問い（本文 89 行目）と良い例（本文 119 行目）は人による照合へ誘導しており扱いが食い違うため、委ねる先を rulebook と一致させるべきである。

型の評価対象（`sample: specdojo:cbt-consistency-sample`、`--target kata`）: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-sample.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 92
- `graded_at`: 2026-12-13T16:50:43.774Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 1 / minor 2 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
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
| `vp-pm-dependency-risk` | 3 | 75 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-kata-conformance` | 2 | 50 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-pm-dependency-risk`; line=18]: 後方互換の行は `ifx-api-kinuya-products.yaml` の公開版を前提にしていますが、契約一覧ではこの仕様が未同梱で箇所も _UNDECIDED_ のため、比べられる版がありません。この依存を「メモ / 将来課題」に影響する行・決まるまでの扱いとともに書くか、商品マスタを決まるまで後方互換の行から外してください。
- `F002` [minor/`vp-qe-omissions-consistency`; line=36]: 契約一覧の前提の行「商品マスタの取得の要求・応答」と「印刷の 1 回の起動の長さ」（`execution.timeout_seconds`）が、確かめ方の一覧にもメモにもありません。両立性の行を足すか、相手の保証が手に入らない理由と決まるまでの扱いをメモに書いてください。
- `F003` [major/`vp-qe-kata-conformance`; line=5]: rulebook は `based_on` に `cbt-contracts` を必須としていますが、sample の Frontmatter の `based_on` に `specdojo:cbt-contracts-sample` がなく、概要もインラインコードで指すだけです。`based_on` に足し、概要の参照を `[[specdojo:cbt-contracts-sample|...]]` の wikilink にしてください。

型の評価対象（`template: specdojo:cbt-consistency-template`、`--target kata`）: `cli:docs/ja/specdojo/templates/cbt-consistency-template.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-template.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 98
- `graded_at`: 2026-12-13T16:54:04.139Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 1 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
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
| `vp-qe-kata-conformance` | 3 | 75 |
| `vp-qe-omissions-consistency` | 4 | 100 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-kata-conformance`; line=11]: 確かめ方の一覧のコメントに、種類（両立性・詳細化・後方互換・妥当性のどれか1つ）と手段（型検査・schema 検証・schema の差分検査・文書間の照合・トレース・人の確認の記録）の許可値が示されておらず、`_TODO_` だけでは rulebook の閉じた値集合から外れた値を書かれやすいため、コメントに許可値を添える。

## 4. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | QE | vp-qe-omissions-consistency | rulebook の章立てと必須の表に沿っていること |
| DC-002 | QE | vp-qe-kata-conformance | Sample 記述標準と共通サンプル文脈（駄菓子屋のプロジェクト）に沿っていること |
| DC-003 | QE | vp-qe-kata-conformance | rulebook の禁止事項に当たらないこと |
| DC-004 | ARC | vp-arc-conciseness | cbt-policy の定義・用語・段・関門を言い直さず参照していること |
| DC-005 | QE | vp-ux-language-consistency | cbt-policy にない下位の用語を、出典なしに作っていないこと |
| DC-006 | QE | vp-qe-kata-conformance | ケースの一覧を書き写さず、ケースの正本をテストコードに置いていること |
| DC-007 | ARC | vp-arc-conciseness | grade の数え方で rulebook・sample とも 5,000 字以内に収まっていること |
| DC-008 | QE | vp-qe-verifiability | 両立性・詳細化・版の間の後方互換ごとに、確かめる手段（型検査・schema の検証や差分検査・文書間の照合・トレース）と合否の基準が分かること |
| DC-009 | QE | vp-qe-verifiability | 検査で測れないもの（シナリオの契約の妥当性など）について、人が確かめた記録と、それを関門でどう扱うかが分かること |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`
- recipe: `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`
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
