---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-zgks-20261217t050506z-a4bada0b
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-ZGKS
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/schedule-operation-guide.md
---

# Review Plan: T-DOC-GRADE-1216-ZGKS

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: Schedule実行運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: schedule を実行・監視・更新する手順を示す
- `path`: `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-ZGKS/20261217T050506Z-a4bada0b/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.schedule-operation-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-ZGKS-e871995c9d-20261217T050455Z-a3`; cli:docs/ja/specdojo/guides/schedule-operation-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/schedule-operation-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 82
- `graded_at`: 2026-12-17T01:55:07.597Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 4 / minor 11 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 2 | 50 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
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

- `F001` [major/`vp-arc-cross-document-consistency`; line=79]: 「root index に stage 済み変更がある」と merge 前に停止するという記述が、specdojo:exec-operation-guide の「merge 対象と重ならない root の変更を commit に含めず、stage 済み・未 stage の内容を保持します」と相反する。実装も重なるパスだけで停止し、重ならない stage 済み変更は退避して復元するため、停止条件を merge 対象との重複に限り、88 行の復旧手順も合わせて直す。
- `F002` [minor/`vp-arc-conciseness`; line=26]: 「Ready タスクを選び、worktree 隔離と状態追跡を伴って実行します」が直前の 22 行とほぼ同文なので、どちらかを削る。
- `F003` [minor/`vp-arc-conciseness`; line=68]: `—track` の単一指定、`—auto` 必須、存在しない track のエラー、省略時は全 track という説明が specdojo:exec-operation-guide の「ユースケース別の選び方」にもあるため、正本を一方に決めて他方は参照に置き換える。
- `F004` [minor/`vp-dev-implementation-readiness`; line=175]: `exec run —plan` は claim・complete のイベントを記録しないが、その説明がない。この手順だけでは Schedule のタスクが完了にならず後続も Ready にならないため、前後の claim・complete と refresh を手順に加える。
- `F005` [major/`vp-dev-testability`; line=182]: `exec run —auto —dry-run` で Markdown 違反を検出できるとあるが、実装は dry-run で plan を生成せず markdownlint も呼ばないため、違反があっても検査済みと誤認する。事前検査の手段は `exec plan —task ＜task-id＞` だけだと直す。
- `F006` [major/`vp-qe-done-criteria`; line=182]: 完了条件 DC-002 に対し、`—auto —dry-run` の Markdown 検査（182 行）と stage 済み変更による停止（79 行）の 2 か所が現在の実装と食い違うため、実装に合わせて直す。
- `F007` [major/`vp-qe-omissions-consistency`; line=182]: `exec run —auto —dry-run` でも claim より前に Markdown 違反を検出できるという記述が、dry-run では plan を生成しない実装と矛盾するため、検査しない経路として書き直す。
- `F008` [minor/`vp-qe-omissions-consistency`; line=102]: 記帳の commit に入るものの表に、`exec stop` の停止記録 `exec/stops/**/*.json` がない。実装は記帳の対象に含めるため、行を追加する。
- `F009` [minor/`vp-qe-omissions-consistency`; line=47]: `—loop` の説明に、critical（slack 0）のタスクが失敗すると新しいタスクの投入を止める動作がない。Ready が残ったまま終了する理由が分からないため、停止条件として加える。
- `F010` [minor/`vp-qe-omissions-consistency`; line=17]: 「次に読む文書」に 5 文書を並べており、specdojo:guide-authoring-standard の「直接の後続文書（2〜3件）」を超えるため、直接の後続に絞る。
- `F011` [minor/`vp-ux-readability`; line=180]: 1 段落に、markdownlint の解決順、未導入時の対処、設定ファイルの優先順、既定規則、対象外の設定、ignore の扱いが続き、必要な対処を見つけにくい。箇条書きか表に分ける。
- `F012` [minor/`vp-ux-user-flow`; line=129]: `—strategy` と `fifo` の順位、`exec run —auto` の戦略の検証（135 行）が手動実行フローの中にあり、自動実行の読者が見つけにくい。手動の手順も説明の後ろに離れるため、選択戦略を独立した小見出しにし、自動実行側からも案内する。
- `F013` [minor/`vp-ux-language-consistency`; line=175]: 同じ実行パスを 86 行では `＜execution_path＞`、ここでは `＜execution-path＞` と書いており、別の値に見えるため表記を統一する。
- `F014` [minor/`vp-ux-language-consistency`; line=111]: 文書名が「exec 設定ガイド」となっており、18 行の「exec設定ガイド」と異なるため統一する。
- `F015` [minor/`vp-ops-operability`; line=154]: 手動実行の手順 5 が失敗した場合の次の操作がなく、成功時の `complete` だけが続く。`exec block` または `exec release` を使う場面を示し、specdojo:exec-operation-guide の「blockedタスクの復帰」へ案内する。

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
