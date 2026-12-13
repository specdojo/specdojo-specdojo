---
specdojo:
  id: prj-0001:xrp-t-kata-contract-testing-jkb8-20261213t151108z-b5f9ed1c
  type: exec-plan
  rulebook: none
  task_id: T-KATA-CONTRACT-TESTING-JKB8
  name: "型の grade とレビュー"
  mode: review
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/samples/cbt-smoke-sample.md
---

# Review Plan: T-KATA-CONTRACT-TESTING-JKB8

## 1. このフェーズで行うこと

review の前に、runner が rulebook と sample の組（rulebook が宣言する recipe・template を含む）を grade の --target kata で評価する。この評価結果と、対応する rulebook・sample・recipe・template を読み、章構成・判断基準・例の充実度・相互整合と、cbt-policy との整合（定義・用語・段・関門を言い直していないか、出典のない下位の用語がないか）をレビューする。sample の done_criteria だけで完了としない。成果物・型は変更せず、指摘と根拠を review result に残す。
PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合が本文にないことも確かめる。人の確定はこの track に入れず、確定の前に確かめるべき点は review result に書く。

## 2. 対象成果物

- `name`: smoke（Contract-Based Testing）の完成例
- `depends_on`:
  - [[specdojo:cbt-policy-sample]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:cbt-policy-sample]]、[[specdojo:bac-sample]]
- 個票の `入力`: なし
- `overview`: 駄菓子屋の販売管理 CLI を題材に、通しで確かめる最小の道筋と関門の条件の完成例を示す
- `path`: `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`
- `rulebook`: `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-JKB8/20261213T151108Z-b5f9ed1c/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`
- grade の対象種別（`--target`）: `kata`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-sample.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-KATA-CONTRACT-TESTING-JKB8-944739969a-20261213T150651Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:08:00.834Z（`graded_by`: opus-review-executor）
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
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-verifiability`; line=23]: 「版」の項は前の段を通ったタグと同じものを配置するとだけ書き、何で同じと確かめるか（例: 店舗端末で読める版の識別子とタグの照合、証跡への記録）が示されていないため、recipe の問いに沿って確認手段を書き加える。
- `F002` [minor/`vp-qe-omissions-consistency`; line=1]: rulebook の推奨 Frontmatter は based_on に cbt-policy・cbt-contracts・シナリオの契約の正本を必須とするが、sample の based_on に契約一覧（cbt-contracts）がなく未同梱の注記もないため、追加するか、省く理由を本文に示す。
- `F003` [minor/`vp-qe-kata-conformance`; line=32]: メモ / 将来課題の表の列名が「影響する章」で template の「影響する章・道筋」と食い違い、rulebook・recipe が求める影響する道筋（テスト名）も示していないため、template の列名に合わせて影響する道筋を書く。

型の整備を含む schedule の追加完了条件: 以下の型すべてに最新の `--target kata` の `pass` が必要。`needs-work` / `fail` は `incomplete` とし、`complete-with-findings` でも完了扱いにしない。未評価・未解決・古い結果は `grade-stale`、読取不能は `grade-unavailable` とする。各対象の鮮度を判定前にも確認し、review 中の変更は `changed-during-review` とする。

型の評価対象（`rulebook`、`--target kata`）: `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-rulebook.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 89
- `graded_at`: 2026-12-13T15:09:13.360Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 7 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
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
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-conciseness`; line=11]: 「道筋の手順と具体値はテストコードに置き文書に書き写さない」という判断が全体方針（11行）・5.2（67行）・禁止事項（95行）の3か所で言い直されているため、規則の本文を1か所にまとめ、ほかは禁止事項の理由の列または参照に寄せて重複を減らす。
- `F002` [minor/`vp-qe-verifiability`; line=82]: 関門の条件の良い例が「失敗 0 件、`skip` 0 件」だけで、5.2 が合格に数えないと定めた未実行と再実行で通ったテストの扱いが抜けているため、「未実行 0 件、再実行で通ったものは数えない」を加えて規則と recipe・sample の水準に揃える。
- `F003` [minor/`vp-qe-omissions-consistency`; line=76]: 道筋の良い例の根拠の契約が「BAC-01」だけで、5.1 の列定義（契約の正本の ID と項目）を満たしていないため、「BAC-01 の C-01」のように項目まで示す例に直す。
- `F004` [minor/`vp-qe-kata-conformance`; line=43]: 概要を「1〜3 文で示す」と定めているが template は 4 項目の箇条書きの骨組みで sample は文章のため、rulebook の形式指定と template の骨組みのどちらかに揃える。
- `F005` [minor/`vp-qe-kata-conformance`; line=35]: `based_on` に `cbt-contracts` を常に挙げる書き方だが、sample の `based_on` には `cbt-contracts` がなく、5.1 も根拠を契約の正本または契約一覧の行の選択としているため、`cbt-contracts` を道筋が契約一覧の行を根拠にする場合に限るのか必須かを明記し、sample と揃える。
- `F006` [minor/`vp-qe-kata-conformance`; line=47]: メモ / 将来課題の内容を「影響する道筋」と定めているが、template の列名は「影響する章・道筋」、sample は「影響する章」で値も章名のため、列名と記入の粒度（章か道筋か）を三者で揃える。
- `F007` [minor/`vp-ux-readability`; line=76]: 道筋の良い例が「本部の受付の確認 → 会計の確定 → …」の順で、sample・recipe の「会計の確定と本部の受付」と順序が逆になり、受付を先に確かめる意図が読み取れないため、sample と同じ業務の順序に揃えるか、先に受付を確かめる理由を示す。

型の評価対象（`recipe: specdojo:cbt-smoke-recipe`、`--target kata`）: `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-recipe.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:10:14.928Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 0 / minor 4 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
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

- `F001` [minor/`vp-arc-conciseness`; line=109]: 深掘り手順の2番目の項目（部品と相手ごとに通る道筋を指せるか、指せなければ経路に含めるか道筋を足す）は、全体の作成手順4とレビュー観点「部品と相手」で同じ判断を言い直しています。深掘り側は手順4への参照にまとめるか、深掘りに固有の視点（例: 検証用の接続と実物の区別）に絞ってください。
- `F002` [minor/`vp-qe-omissions-consistency`; line=139]: rulebook が必須とする Frontmatter の `based_on`（`cbt-policy`・`cbt-contracts`・シナリオの契約の正本）の設定が、作成手順にも仕上げチェックにもありません。集めた根拠を `based_on` に書くことを仕上げチェックに加えてください。
- `F003` [minor/`vp-qe-kata-conformance`; line=71]: 4.3 の問い「`skip`・未実行・再実行で通ったテストをどう数えるか」は、rulebook 5.2 と禁止事項で「合格に数えない」と決まった事項を、書き手が決めるものとして問うています。「合格に数えないことをレポートのどの値で確かめるか」のように、rulebook の決定に沿った問いへ直してください。
- `F004` [minor/`vp-qe-kata-conformance`; line=77]: 4.3 のコツ「配置先の事情で足す条件だけを書く」は、sample の関門の条件が合否（失敗0件・skip 0件・未実行0件）を全部書いている点と合いません。既定をどこまで書くか（参照で済ますか、レポートで判定する値として明記するか）を rulebook・sample とそろえてください。

型の評価対象（`sample: specdojo:cbt-smoke-sample`、`--target kata`）: `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-sample.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 93
- `graded_at`: 2026-12-13T15:08:00.834Z（`graded_by`: opus-review-executor）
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
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-verifiability`; line=23]: 「版」の項は前の段を通ったタグと同じものを配置するとだけ書き、何で同じと確かめるか（例: 店舗端末で読める版の識別子とタグの照合、証跡への記録）が示されていないため、recipe の問いに沿って確認手段を書き加える。
- `F002` [minor/`vp-qe-omissions-consistency`; line=1]: rulebook の推奨 Frontmatter は based_on に cbt-policy・cbt-contracts・シナリオの契約の正本を必須とするが、sample の based_on に契約一覧（cbt-contracts）がなく未同梱の注記もないため、追加するか、省く理由を本文に示す。
- `F003` [minor/`vp-qe-kata-conformance`; line=32]: メモ / 将来課題の表の列名が「影響する章」で template の「影響する章・道筋」と食い違い、rulebook・recipe が求める影響する道筋（テスト名）も示していないため、template の列名に合わせて影響する道筋を書く。

型の評価対象（`template: specdojo:cbt-smoke-template`、`--target kata`）: `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`
評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-template.yaml`

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `pass`
- `score`: 98
- `graded_at`: 2026-12-13T15:11:08.782Z（`graded_by`: opus-review-executor）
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
| `vp-qe-omissions-consistency` | 4 | 100 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |

finding:

- `F001` [minor/`vp-qe-kata-conformance`; line=7]: 「概要」が4項目のラベル付き箇条書きになっており、rulebook の本文要件と recipe 手順1が求める「1〜3 文で示す」形、および文章で書いた sample と一致しないため、文章の形のプレースホルダ（例: _TODO_ を含む1〜3文の段落）にするか、rulebook と sample の側を箇条書きに揃える。
- `F002` [minor/`vp-qe-kata-conformance`; line=39]: 「メモ / 将来課題」の表の列名が「影響する章・道筋」で、sample の「影響する章」と揃っていないため、rulebook の「影響する道筋」を踏まえてどちらかに統一する。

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
| DC-008 | QE | vp-qe-verifiability | 通しで確かめる最小の道筋が順に示され、smoke に入る条件と合否が pass / fail で判定できること |
| DC-009 | OPS | vp-ops-operability | smoke の環境・検証用のデータ・試験の後処理が分かり、契約のテストで確かめることを smoke に重ねていないこと |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`
- recipe: `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`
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
