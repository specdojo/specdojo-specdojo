---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-stpy-20261217t045021z-18da0ceb
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-STPY
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/use-case-guide.md
---

# Review Plan: T-DOC-GRADE-1216-STPY

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: ユースケース別ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:specdojo-overview-guide]]、[[specdojo:quick-start-guide]]
- 個票の `入力`: なし
- `overview`: 作るものに合わせた進め方の例を示す
- `path`: `cli:docs/ja/specdojo/guides/use-case-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-STPY/20261217T045021Z-18da0ceb/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/use-case-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.use-case-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-STPY-1d02053b16-20261217T045009Z-a3`; cli:docs/ja/specdojo/guides/use-case-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/use-case-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 85
- `graded_at`: 2026-12-17T02:01:06.825Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 3 / minor 13 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 1 | 25 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 4 | 100 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 3 | 75 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-pm-control-reporting`; line=202]: 合意済みの文言やデザインへの変更要望を一律に `register add —type todo` で起票させているが、登録簿運用ガイドは成果物・仕様への変更の要望を `change-request`、実施が確定済みの作業を `todo` と分けているため、変更の採否が未決の要望は `change-request` にすると書き分ける必要がある。
- `F002` [major/`vp-arc-cross-document-consistency`; line=171]: UI 仕様書の内容に「各セクションのワイヤーフレーム」を挙げているが、deliverables-reference.md は「ワイヤーフレームは文書として保守せず、UIS と DSS から試作を作ってプロダクトのリポジトリに置きます」としており、読み手が正本に反する成果物を作るため、表示項目・操作・文言などの記述に改め、ワイヤーフレームは試作へ分ける必要がある。
- `F003` [major/`vp-arc-cross-document-consistency`; line=286]: データモデル仕様書（CCD / CDSD）に「テーブル定義、インデックス」を含めているが、deliverables-reference.md は CCD を業務上のエンティティ関係、CDSD を概念データストアの一覧とし、DB 論理・物理はコード側を正本として個別文書を作らないとしているため、物理定義は Prisma スキーマと migration を正本とする記述に改める必要がある。
- `F004` [minor/`vp-arc-cross-document-consistency`; line=101]: 文書作成の経路を「カタログと strategy を準備し」から始めているが、quick-start-guide.md は起点を epic とし「epic を経ずに schedule strategy generate を流すと、範囲と approach_rules が決まらず止まります」としているため、epic の起票と catalog-planning・strategy-planning の子 todo を経ることと、Quick Start の該当章への参照を加える必要がある。
- `F005` [minor/`vp-arc-conciseness`; line=499]: executor が編集と検証、runner が親検証と commit・統合を担う説明と、準備済みの検証だけを実行する説明が、LP・Next.js・Unity の対話（186・306・417 行付近）と共通章で繰り返されているため、役割分担の説明は共通章に一本化し、各ケースの対話は対象範囲とケース固有の制約だけに絞れる。
- `F006` [minor/`vp-arc-conciseness`; line=241]: 「用途別ひな型について」の章が 3 ケースすべてにあり、ひな型は未提供で公式生成ツールや Unity Hub を使うという同じ説明と将来の追記予定を繰り返しているため、共通の準備の章の 1 か所にまとめれば判断情報を失わずに 3 章を削れる。
- `F007` [minor/`vp-dev-implementation-readiness`; line=196]: 受け入れ確認後に次の todo へ進むとあるだけで、実行後に `review` になった todo を `register close —id ＜PJR-ID＞ —conclusion ＜結論＞` で完了させる手順が 3 ケースのどこにもなく、確認済みの todo が登録簿に残るため、受け入れ後の close とコマンド例を加える必要がある。
- `F008` [major/`vp-qe-done-criteria`; line=171]: 完了条件「記述が今の実装・schema・ほかの正本と食い違わないこと」に対し、UI 仕様書のワイヤーフレームと CCD / CDSD のテーブル定義・インデックスが成果物リファレンスの定めと食い違っており、条件を満たすには成果物の内容説明を正本に合わせる必要がある。
- `F009` [minor/`vp-qe-omissions-consistency`; line=210]: 「2.2 の合意」「2.4 の合意」「3.2 の合意」「4.4 の合意後」など章番号だけの参照が各ケースにあり、guide 記述標準の「章への参照は章番号ではなく章タイトルで記載する」に反するため、章タイトルの参照に直す必要がある。
- `F010` [minor/`vp-qe-omissions-consistency`; line=331]: 起票コマンドの `—input` に「3.2 で合意した機能」（442 行付近では「4.2 の合意に従う」）と本ガイドの章番号を書いており、そのまま個票に記録されると担当者や agent が前提を辿れないため、合意した内容そのものか decision の ID を書く例に直す必要がある。
- `F011` [minor/`vp-qe-omissions-consistency`; line=214]: 対話で承認を得た decision の題名「Astro + Tailwind CSS と Cloudflare Pages による LP 構成の採択」が、合意を記録する例のコマンドでは「LP の構成と公開先を決める」に変わっており、Next.js と Unity でも同様に食い違うため、承認した内容と起票内容が一致するように題名をそろえる必要がある。
- `F012` [minor/`vp-qe-omissions-consistency`; line=461]: 「Unity スターターの採用・提供は確定していません」など意思決定が未了の事項を通常の文で書いており、guide 記述標準が未確定事項に求める `_UNDECIDED_`・`_TODO_` の目印がないため、残すなら目印を付ける必要がある。
- `F013` [minor/`vp-ux-user-flow`; line=518]: 実行の列（キュー）で順次マージすると述べ、詳細をブランチワークフローガイドへ案内しているが、同ガイドにはキューの説明がないため、`exec queue` を扱う exec 運用ガイドまたは CLI コマンドリファレンスへの参照を加える必要がある。
- `F014` [minor/`vp-ux-user-flow`; line=500]: `branch-only` の扱いの詳細として exec worktree 運用ガイドだけを案内しているが、同ガイドに `branch-only` の説明はないため、正本である設定リファレンスの `repos` の説明へリンクする必要がある。
- `F015` [minor/`vp-ux-user-flow`; line=283]: 必要な成果物の一覧が 3 ケースとも成果物リファレンスや対応する rulebook へリンクしておらず、読み手が UI 仕様書や API 仕様書をどの型で作るかを辿れないため、型の ID と成果物リファレンスへの参照を添える必要がある。
- `F016` [minor/`vp-ux-language-consistency`; line=171]: 同じ成果物を一覧では「UI 仕様書」、対話とコマンドでは「LP 画面仕様書」「画面仕様書」と呼び、Next.js でも「データモデル設計書」と「データモデル仕様書」が混在するため、成果物リファレンスの名称「画面仕様」などに合わせて統一する必要がある。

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
