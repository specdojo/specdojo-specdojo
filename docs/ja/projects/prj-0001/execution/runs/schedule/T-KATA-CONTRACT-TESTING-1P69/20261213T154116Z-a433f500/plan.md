---
specdojo:
  id: prj-0001:xrp-t-kata-contract-testing-1p69-20261213t154116z-a433f500
  type: exec-plan
  rulebook: none
  task_id: T-KATA-CONTRACT-TESTING-1P69
  name: "型の grade とレビュー"
  mode: review
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/samples/cbt-test-code-sample.md
---

# Review Plan: T-KATA-CONTRACT-TESTING-1P69

## 1. このフェーズで行うこと

review の前に、runner が rulebook と sample の組（rulebook が宣言する recipe・template を含む）を grade の --target kata で評価する。この評価結果と、対応する rulebook・sample・recipe・template を読み、章構成・判断基準・例の充実度・相互整合と、cbt-policy との整合（定義・用語・段・関門を言い直していないか、出典のない下位の用語がないか）をレビューする。sample の done_criteria だけで完了としない。成果物・型は変更せず、指摘と根拠を review result に残す。
PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合が本文にないことも確かめる。人の確定はこの track に入れず、確定の前に確かめるべき点は review result に書く。

## 2. 対象成果物

- `name`: テストの実装（Contract-Based Testing）の完成例
- `depends_on`:
  - [[specdojo:cbt-policy-sample]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:cbt-policy-sample]]
- 個票の `入力`: なし
- `overview`: 駄菓子屋の販売管理 CLI を題材に、vitest で契約のテストを書く決まりの完成例を示す
- `path`: `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`
- `rulebook`: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-1P69/20261213T154116Z-a433f500/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`
- grade の対象種別（`--target`）: `kata`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-sample.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-KATA-CONTRACT-TESTING-1P69-63306c3afe-20261213T153644Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:37:53.660Z（`graded_by`: opus-review-executor）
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
| `vp-dev-testability` | 3 | 75 |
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

- `F001` [minor/`vp-dev-testability`; line=19]: 最上位の describe と置き場を契約一覧と突き合わせる「CI の検査」に、検査を担うスクリプトやコマンドの名前・置き場・失敗時の出力が書かれていないため、違反を直した後に何を実行して確かめ直すかを明記する。
- `F002` [minor/`vp-qe-omissions-consistency`; line=5]: rulebook では based_on に cbt-policy と cbt-contracts の両方が必須なのに、Frontmatter の based_on は cbt-policy-sample だけで、本文の契約一覧（cbt-contracts）も参照先のない表記になっている。based_on に契約一覧を加えるか、契約一覧のサンプルがないことを示す架空の参照名だと注記する。
- `F003` [minor/`vp-qe-kata-conformance`; line=29]: テスト方針のサンプルでは結合テストが「検証用 DB に実接続」となっているのに、代役の表には DB の行がなく店舗データディレクトリだけが書かれているため、DB を実接続とする行（隔離の仕方を含む）を足すか、方針の記述と揃える。
- `F004` [minor/`vp-qe-kata-conformance`; line=5]: recipe の概要の問い「smoke のテストコードも同じ置き場か」に答えておらず、テスト方針のサンプルにある kinuya-smoke の置き場と道具が本書の対象に入るかが読み取れないため、概要で smoke のテストコードの置き場を明記する。
- `F005` [minor/`vp-qe-kata-conformance`; line=1]: template では H1 の直後に導入文（_DELIVERABLE_OVERVIEW_）を置くのに、サンプルにはこの導入文がなく、template の骨組みと完成例が一致しないため、導入文を加えるか template 側を揃える。

型の整備を含む schedule の追加完了条件: 以下の型すべてに最新の `--target kata` の `pass` が必要。`needs-work` / `fail` は `incomplete` とし、`complete-with-findings` でも完了扱いにしない。未評価・未解決・古い結果は `grade-stale`、読取不能は `grade-unavailable` とする。各対象の鮮度を判定前にも確認し、review 中の変更は `changed-during-review` とする。

型の評価対象（`rulebook`、`--target kata`）: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-rulebook.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 88
- `graded_at`: 2026-12-13T15:39:24.715Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 8 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 3 | 75 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 4 | 100 |
| `vp-dev-testability` | 3 | 75 |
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

- `F001` [minor/`vp-ba-business-value`; line=5]: 冒頭の文が決める対象の列挙で終わっており、recipe の Why にある「レポートだけで契約の合否と止めた理由を決められる」という狙いを本書の目的として 1 文で示していないため、各決まりが何のためにあるのかを冒頭で読み取れない。
- `F002` [minor/`vp-arc-technical-constraints`; line=70]: レポートの形式を vitest は JUnit XML、Playwright は JSON と道具ごとに固定しているが、冒頭は「vitest・Playwright など」とほかの道具も認め、recipe も形式を成果物で決める問いとしているため、ほかの道具の場合の扱い（関門の判定に読める形式を成果物で決めるなど）を示す必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=63]: 記録の形式の例（Pact の契約ファイル、OpenAPI など）はテスト方針 rulebook の「テストダブルと環境」の再掲で、全体方針の「言い直さない」と矛盾するため、本書に固有の「相手ごとに 1 つ」と「置き場と版の付け方」だけを残し、例はテスト方針への参照に置き換える。
- `F004` [minor/`vp-dev-testability`; line=53]: 置き場に属さないテストを「検査で見つけ」とするだけで、成果物に検査の手段（CI の検査の名前）と失敗にする条件を書かせる要件がないため、sample のように「最上位の describe が契約一覧にない・置き場が違うテストを CI で失敗にする」ことを受入条件に含める。
- `F005` [minor/`vp-qe-omissions-consistency`; line=71]: recipe の仕上げチェックと sample は再実行の設定値（例: `retry` は 0）を求めているが、rulebook の「状態の指定とレポート」の受入条件と小節に再実行の設定を数値で書く要件がなく、rulebook と recipe の完了条件が食い違っている。
- `F006` [minor/`vp-qe-kata-conformance`; line=33]: `based_on` に `cbt-policy`・`cbt-contracts` を必須としているが、sample の `based_on` は `specdojo:cbt-policy-sample` だけで必須の `cbt-contracts` を満たしていないため、sample を直すか、契約一覧の sample がないときの扱いを rulebook に示す。
- `F007` [minor/`vp-qe-kata-conformance`; line=65]: 実物との突き合わせの環境と頻度を本書で示すとしているが、テスト方針 rulebook の「テストダブルと環境」も同じ「実物と突き合わせる場所」を必須の受入条件にしており、どちらが正本かの境界が定まっていないため、テスト方針は方針、本書は環境・頻度・置き場といった責務の分担を明示する。
- `F008` [minor/`vp-ux-language-consistency`; line=57]: テスト方針で定義した用語「テストダブル」と未定義の「代役」が同じ意味で混在しており、本文 12 行目の「前提の契約」も「相手に前提とする契約」の略として断りなく使われているため、言い換えを一度定義するか、どちらかの表記に揃える。

型の評価対象（`recipe: specdojo:cbt-test-code-recipe`、`--target kata`）: `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-recipe.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:40:25.871Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 4 / note 0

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
| `vp-ux-readability` | 3 | 75 |

finding:

- `F001` [minor/`vp-qe-omissions-consistency`; line=74]: 「テストダブル」の問いと作成手順 4 に、template の欄「相手に前提とする契約の代役の確かめ方」（rulebook の「代役は契約の記録から作るか記録で確かめる」）に当たる問いがなく、この欄が空のまま残りうるため、代役の応答をどの記録で確かめるかを問う項目を足す。
- `F002` [minor/`vp-qe-kata-conformance`; line=58]: 「要求の ID の tag を付けるのは、どの段のテストか」は rulebook が「シナリオの契約のテストにだけ付ける」と決めた事項を選択肢として問い直しているため、rulebook の決まりと tag の書式の正本（トレーサビリティ（要求→テスト）作成ルール）を前提に、該当するシナリオのテストを確かめる問いに改める。
- `F003` [minor/`vp-qe-kata-conformance`; line=102]: 「レポートの形式は何で」は rulebook が「vitest は JUnit XML、Playwright は JSON レポーター」と決めた事項を問い直しており、別の形式を選ぶ誤読を招くため、決まった形式を前提に保存先と残す相関キーを問う形に改める。
- `F004` [minor/`vp-ux-readability`; line=9]: 本文に rulebook（テストの実装（Contract-Based Testing）作成ルール）とテスト方針の rulebook への wikilink がなく、契約・段・関門・相手に前提とする契約の定義へ初見の読者がたどれないため、「このレシピの使い方」に参照を置く。

型の評価対象（`sample: specdojo:cbt-test-code-sample`、`--target kata`）: `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-sample.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:37:53.660Z（`graded_by`: opus-review-executor）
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
| `vp-dev-testability` | 3 | 75 |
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

- `F001` [minor/`vp-dev-testability`; line=19]: 最上位の describe と置き場を契約一覧と突き合わせる「CI の検査」に、検査を担うスクリプトやコマンドの名前・置き場・失敗時の出力が書かれていないため、違反を直した後に何を実行して確かめ直すかを明記する。
- `F002` [minor/`vp-qe-omissions-consistency`; line=5]: rulebook では based_on に cbt-policy と cbt-contracts の両方が必須なのに、Frontmatter の based_on は cbt-policy-sample だけで、本文の契約一覧（cbt-contracts）も参照先のない表記になっている。based_on に契約一覧を加えるか、契約一覧のサンプルがないことを示す架空の参照名だと注記する。
- `F003` [minor/`vp-qe-kata-conformance`; line=29]: テスト方針のサンプルでは結合テストが「検証用 DB に実接続」となっているのに、代役の表には DB の行がなく店舗データディレクトリだけが書かれているため、DB を実接続とする行（隔離の仕方を含む）を足すか、方針の記述と揃える。
- `F004` [minor/`vp-qe-kata-conformance`; line=5]: recipe の概要の問い「smoke のテストコードも同じ置き場か」に答えておらず、テスト方針のサンプルにある kinuya-smoke の置き場と道具が本書の対象に入るかが読み取れないため、概要で smoke のテストコードの置き場を明記する。
- `F005` [minor/`vp-qe-kata-conformance`; line=1]: template では H1 の直後に導入文（_DELIVERABLE_OVERVIEW_）を置くのに、サンプルにはこの導入文がなく、template の骨組みと完成例が一致しないため、導入文を加えるか template 側を揃える。

型の評価対象（`template: specdojo:cbt-test-code-template`、`--target kata`）: `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-template.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 95
- `graded_at`: 2026-12-13T15:41:16.766Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 2 / note 0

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

- `F001` [minor/`vp-qe-omissions-consistency`; line=51]: 「状態の指定とレポート」に再実行の設定（`retry` の回数を数値で）を書く欄がない。recipe の仕上げチェックと sample の記述に合わせ、「道具の再実行の設定と関門での扱い: _TODO_」のような行を足す。
- `F002` [minor/`vp-qe-kata-conformance`; line=7]: 概要の欄が箇条書きの 3 項目になっており、rulebook の本文要件と recipe の作成手順 1 が定める「1〜3 文で示す」と、sample の文章の形に合わない。置き場・道具と版・従う文書を含む 1〜3 文の文章の目印（例: _TODO_: 置き場・段ごとの道具と版を固定する場所・従うテスト方針と契約一覧を 1〜3 文で書く）に置き換える。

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
| DC-008 | DEV | vp-dev-implementation-readiness | テスト名と契約の対応、代役の扱い（手の内でない型を直接代役にしない）、相手の契約の記録の更新の決まりが分かること |
| DC-009 | DEV | vp-dev-testability | 決まりごとの良い例・悪い例が短いテストコードの断片で示され、テストを書く手掛かりになること |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`
- recipe: `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`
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
