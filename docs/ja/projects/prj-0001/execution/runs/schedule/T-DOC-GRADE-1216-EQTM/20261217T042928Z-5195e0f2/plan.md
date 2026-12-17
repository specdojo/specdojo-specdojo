---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-eqtm-20261217t042928z-5195e0f2
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-EQTM
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md
---

# Review Plan: T-DOC-GRADE-1216-EQTM

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: シビックテック入門ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:kata-guide]]、[[specdojo:ryu-guide]]
- 個票の `入力`: なし
- `overview`: 小さなチームが最初に使う型と始め方を示す
- `path`: `cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-EQTM/20261217T042928Z-5195e0f2/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.civic-tech-starter-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-EQTM-a4069c4699-20261217T042916Z-a3`; cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/civic-tech-starter-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 90
- `graded_at`: 2026-12-17T01:10:13.128Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 2 / minor 9 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 4 | 100 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 3 | 75 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 4 | 100 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 3 | 75 |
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
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-arc-technical-constraints`; line=106]: 聞き取りのメモや制度の資料を材料として agent に渡す手順だが、当事者の個人情報を含む材料が外部の AI サービスへ送られ、リポジトリにも残りうるという制約に触れていない。渡す前に氏名・連絡先などを除く旨の注意を 1 文加える必要がある。
- `F002` [minor/`vp-arc-conciseness`; line=60]: 「プログラムから戻せるのは主に…」の段落は、specdojo-philosophy の `理解の負債とは` にある段落のほぼ同文の再掲である。正本への参照と、確認状態・人の確定の段が要る理由の 1 文に縮められる。
- `F003` [minor/`vp-arc-conciseness`; line=179]: 登録簿の項目の番号が例である旨の断りが 130 行・161 行・179 行で 3 回繰り返され、epic の説明も用語表（40 行）と重複している。番号の断りは用語表の 1 か所にまとめ、epic は用語表に任せて削れる。
- `F004` [minor/`vp-arc-conciseness`; line=227]: 困りごとが実際に起きてから型を足すという同じ判断を、`後で足す型の目安` の冒頭（83 行）、224 行、227 行の 3 か所で言い直している。`後で足す型の目安` への参照に置き換えられる。
- `F005` [major/`vp-qe-done-criteria`; line=145]: DC-002（ほかの正本と食い違わないこと）を満たしていない。対話例は確かめた人の個人名をプロジェクト概要の本文へ書かせる流れであり、個人名の記載を禁じる prj-overview-rulebook と相反する。
- `F006` [major/`vp-qe-omissions-consistency`; line=145]: 対話例で「運営の田中さん」が確かめたと伝え、147 行で確かめた人をプロジェクト概要の本文に書くとしている。しかし prj-overview-rulebook の `禁止事項` は、公開リポジトリでの利用を想定して個人名を禁じている。例のとおり進めると rulebook に反し、当事者の氏名を公開するおそれがあるため、役割名（例: 運営担当）で書くよう例と 204 行の説明を直す必要がある。
- `F007` [minor/`vp-qe-omissions-consistency`; line=126]: 機能一覧に「各機能がどの困りごとに当たるか」を書かせるとしているが、sf-index-rulebook の標準 6 列は業務プロセス仕様との対応であり、困りごとの列はない。業務プロセス仕様を後回しにするこのガイドでは対応が未決事項として残ることも説明がなく、読者は期待と違う結果を受け取る。完了条件に困りごととの対応を足すことと、業務プロセス仕様の列の扱いを示す必要がある。
- `F008` [minor/`vp-qe-omissions-consistency`; line=20]: guide-authoring-standard の `導入ブロック` は「次に読む文書」を直接の後続 2〜3 件と定めるが、4 件を並べている。`retrofit` の参照は `既存のシステムから始める場合（復元）` に移すなどして絞る必要がある。
- `F009` [minor/`vp-ux-user-flow`; line=104]: SpecDojo を使い始める進行役・開発者を対象にしながら、導入と初期設定が済んでいるという前提も、quick-start-guide への参照もない。読者は最初の todo を頼む前の `init` とオーケストレーターの起動の手順にたどり着けないため、`基本の流れ` の前に前提と参照を置く必要がある。
- `F010` [minor/`vp-ux-user-flow`; line=70]: 型の表の「順」ではビジネスルールが 3、機能一覧が 4 だが、`新しく作る場合` の手順では機能一覧が 3、ビジネスルールが 4 と逆になっている。表の「順」が作る順か話しやすさの順か分からず、どちらから作るか迷うため、順番をそろえるか列の意味を明記する必要がある。
- `F011` [minor/`vp-ops-agent-boundary`; line=147]: 対話例でオーケストレーターが、再実行が終わったら PJR-AB12 を close すると述べ、人が直しの結果を読んで close を指示する段を飛ばしている。109 行の「よければ close を指示します」と食い違い、完了の判断を AI に任せてよいと読めるため、再実行の後に確認を求めて利用者が close を指示する形に直す必要がある。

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
