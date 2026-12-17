---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-2a8p-20261217t115605z-03e7e6a7
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-2A8P
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/deliverables-reference.md
---

# Review Plan: T-DOC-GRADE-1216-2A8P

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 成果物リファレンス
- `depends_on`:
  - [[specdojo:reference-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 成果物の種類・目的・対応する型を一覧にする
- `path`: `cli:docs/ja/specdojo/references/deliverables-reference.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-2A8P/20261217T115605Z-03e7e6a7/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/references/deliverables-reference.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.deliverables-reference.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-2A8P-02b62a0c87-20261217T115350Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 88
- `graded_at`: 2026-12-17T11:56:02.553Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 2 / minor 6 / note 0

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
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-cross-document-consistency`; line=9]: 対象範囲を「プロジェクト成果物とプロダクト成果物の全種別」としているが、specdojo:directory-layout-reference が `030-project-management/` の成果物として載せる `pm-review-viewpoints.yaml`（レビュー観点）の行が本書にない。管理計画の表に行を加えるか、型を持たない設定ファイルとして対象外であることを示す。
- `F002` [minor/`vp-arc-conciseness`; line=363]: テストの導入文のうち、契約の整合から導通テストまでの順序と「ケースと具体値の正本はテストコード、実行結果の正本はテストのレポート」は、`cbt-policy-rulebook` の記述をほぼそのまま再掲している。5種の型で扱うことと旧13種が非推奨であることだけを残し、進め方と正本の定義は同 rulebook への参照に置き換えても判断情報は失われない。
- `F003` [major/`vp-qe-done-criteria`; line=384]: DC-002 が未充足である。`opr-＜term＞` と `opd-＜term＞` の型の列が、rulebook の宣言と実在する sample に反して sample を未整備と表示している。DC-004 も、テストの導入文が `cbt-policy-rulebook` の記述を再掲しているため満たさない。型の列を実態に合わせ、再掲を参照に置き換える。
- `F004` [major/`vp-qe-omissions-consistency`; line=384]: `opr-＜term＞` の行は sample を `—`（未整備）と示すが、`opr-rulebook` は `opr-incident-sample` など7件を宣言し、すべて実在する。`opd-＜term＞` の行も同様に、実在する3件が未整備と表示される。読者が手本はないと誤解するため、配列で宣言された sample も型の列にリンクとして出るよう生成処理を直し、列を再生成する。
- `F005` [minor/`vp-qe-omissions-consistency`; line=232]: 推奨ファイル名の拡張子の付け方が揃っていない。`ifx-index.yaml` や `pm-roles.yaml` は拡張子を示すが、同じく YAML で書く `bdd-＜term＞`・`gl-＜domain＞`・`dct-index` は省いており、Markdown の成果物と区別できない。各 rulebook の命名規則どおり `.yaml` を付ける。
- `F006` [minor/`vp-ux-readability`; line=382]: 型の列は不要と宣言した型を省き、未整備を種類のない `—` で示すため、「ru の後に — が1つ」の表示では sample・template・recipe のどれが未整備か判別できない。未整備の記号に種類を添えるなど、どの型がないかを行だけで読めるようにする。
- `F007` [minor/`vp-ux-user-flow`; line=79]: 要求から仕様・テストへの対応（トレーサビリティ）の説明が「影響調査」の節の末尾に置かれ、見出しにも表にも現れない。目次から `trc-requirements-to-specs` や対応表の作り方を探す読者が見失うため、独立した見出しを立てるか、「業務受入条件」「テスト」の節から参照する。
- `F008` [minor/`vp-ux-language-consistency`; line=127]: 登録簿の個票のファイル名を `pjr-＜NNNN＞-＜term＞` と書いているが、影響調査の節では同じ個票の名前を `pjr-xxxx-＜topic＞` とし、正本の `pjr-rulebook` も英数字4文字の `pjr-XXXX-＜topic＞` と定めている。`NNNN` は数字の連番と誤読されるため、`pjr-xxxx-＜topic＞` に統一する。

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
