---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-z1x5-20261217t050211z-ff2e6641
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-Z1X5
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/register-operation-guide.md
---

# Review Plan: T-DOC-GRADE-1216-Z1X5

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: 登録簿運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 登録簿の起票・状態遷移・完了の記録の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/register-operation-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-Z1X5/20261217T050211Z-ff2e6641/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/register-operation-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.register-operation-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-Z1X5-e9eb9cf3a3-20261217T050158Z-a3`; cli:docs/ja/specdojo/guides/register-operation-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/register-operation-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 80
- `graded_at`: 2026-12-17T01:42:13.123Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 5 / minor 17 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 2 | 50 |
| `vp-arc-cross-document-consistency` | 3 | 75 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 2 | 50 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 3 | 75 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 2 | 50 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 3 | 75 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [minor/`vp-po-publication-accountability`; line=262]: 過去の actor の対応表に、このリポジトリ固有の個人のものと見られる名前 `naoji3x` と現在の nickname `indie` の対応が載っている。利用者の運用に要らず、個人の識別名の対応を公開文書へ残すため、対応表をプロジェクト側の運用メモへ移し、ガイドには旧名の調べ方だけを残す。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=478]: `register history` の比較項目を「登録項目一覧の列と `block_reason`」としているが、`specdojo:command-reference` の register の章は `approach`・`targets`・`sources`・`target_path`・`target_rulebook`・`derived_from`・`depends_on` も比較対象としている。項目の列挙をやめてリファレンスへの参照に置き換えるか、現在の項目に合わせる。
- `F003` [major/`vp-arc-conciseness`; line=292]: `—commit` の枠の取得・commit 対象・既定件名・`-m` の繰り返し・失敗時の終了コードと、直前の複数 `—id` の段落が、正本と宣言した `specdojo:command-reference` の register の章とほぼ同文である。外部起票・epic のオプション・`—depends-on`・受信箱も同様で、重複が本文の約2割以上に及ぶ。使いどころと例だけを残し、仕様は参照に置き換える。
- `F004` [minor/`vp-arc-conciseness`; line=307]: `register branch-push`・`branch-refresh`・`branch-check` の引数、作成元、検査内容、`—dry-run` の説明が `specdojo:command-reference` の同名コマンドの説明と重複している。導入・移行・復旧の手順だけを残し、コマンドの仕様は参照にまとめる。
- `F005` [minor/`vp-arc-conciseness`; line=193]: handoff を受け取った主体を `—by` にして close する説明が、直前の「始めるセッション」の項目とほぼ同じ内容で繰り返されている。一方にまとめる。
- `F006` [major/`vp-arc-single-responsibility`; line=617]: 「止まった実行を見張る」から「判断が要る止まりの診断案」までの4節は、schedule のタスク・queue・register 項目を横断する実行監視を扱い、登録簿の使い方という主題から外れている。境界候補は「実行の見張りガイド」への分割で、`command-reference`・`routine-operation-guide`・`exec-config-guide` からの見出し参照と文書の一覧の更新が要る。
- `F007` [minor/`vp-arc-single-responsibility`; line=298]: 専用ブランチの同期の導入・置き場の移動・復旧は、登録項目の担当者ではなくリポジトリの管理者が設定時や障害時に読む内容である。状態遷移の節の下から独立した章、または別のガイドへ分けることを検討する。
- `F008` [minor/`vp-dev-implementation-readiness`; line=613]: 「サンプル routine は `enabled: false`」として `job-night-approved-register` と `rtn-night-approved-register` を使うよう案内しているが、置き場所が書かれていない。配布物の `templates/routines/` にあるのは `rtn-orchestrator-inbox-triage.yaml` だけのため、利用者は定期起動を設定できない。定義の入手先か YAML の例を示す。
- `F009` [major/`vp-qe-done-criteria`; line=502]: 完了条件のうち「今の実装・ほかの正本と食い違わない」を event の記録範囲の説明が満たさず、「同じ説明を2か所に持たない」もコマンド仕様の重複により満たさない。記述標準の見出し番号と文体にも外れがあるため、各観点の指摘を直してから再判定する。
- `F010` [major/`vp-qe-omissions-consistency`; line=502]: `input` 以外で一覧の列に現れない変更は event にならないと説明し、例に対応結果本文の追記を挙げている。実装は `autopilot`・`approach`・`targets` なども記録し、`register update —section —append` による本文の追記も `section` の変更として残す。夜間実行の承認を event に残すという本文の説明とも矛盾し、監査時に誤った判断を招くため、コマンド経由の変更と直接編集を分けて書き直す。
- `F011` [minor/`vp-qe-omissions-consistency`; line=463]: 参照先として示す「登録項目一覧の標準列」という見出しは `specdojo:pjr-rulebook` に存在しない。標準列の規定は「生成一覧と派生ビュー」にあるため、見出し名を直す。
- `F012` [minor/`vp-qe-omissions-consistency`; line=497]: 出力例の actor が `by PM`・`by PO` になっており、Role code は actor ではなく未知の名前は拒否するという「actor の指定」の説明と矛盾する。名簿の nickname の例に替える。
- `F013` [minor/`vp-qe-omissions-consistency`; line=243]: `#### actor の指定` と `#### 専用ブランチへの同期（v0.10.0）` に章番号がなく、番号なし見出しを認めない記述標準に反する。`2.1.1.` のような連番を付ける。
- `F014` [minor/`vp-qe-omissions-consistency`; line=560]: 成功後は人が確認して close すると言い切っているが、`—post-review` または `run.register_post_review: true` では todo・issue が自動で close されうる。例外として書き添える。
- `F015` [minor/`vp-ux-readability`; line=322]: 同期のロックの段落に、ブランチごとのロック・共通のロック・`branch-push`・develop への取り込み・busy 時の対処が連続して書かれており、初見の読者が自分の操作で待つ条件を見つけにくい。操作ごとに取るロックを表に分ける。
- `F016` [minor/`vp-ux-readability`; line=567]: worktree モードの1項目に、隔離・依存の準備・成功時と失敗時の commit・再開・無視されるオプションが詰め込まれている。成功時・失敗時・再開時に分けて示す。
- `F017` [minor/`vp-ux-user-flow`; line=13]: 「この文書で分かること」に、専用ブランチの同期・復旧、止まった実行の見張りと手当て、受信箱の仕分けが挙がっていない。ほかのガイドから参照される内容なのに、冒頭から存在に気づけないため追記する。
- `F018` [minor/`vp-ux-user-flow`; line=298]: 専用ブランチの導入と復旧が「状態遷移とコマンド」の下の小見出しにあり、移し替えの手順は離れた「例外対応と特殊な運用」にある。同期に失敗した利用者が目次から復旧手順を見つけにくいため、一つの章にまとめる。
- `F019` [minor/`vp-ux-language-consistency`; line=154]: 外部待ちの扱いを「設けない」「登録し」「整理する」と「である」体で書いており、前後の「です・ます」体と混在している。記述標準に合わせて統一する。
- `F020` [minor/`vp-ux-language-consistency`; line=799]: 「PJR-ID の採番」の3項目がすべて「である」体で、ガイド全体の文体と異なる。「です・ます」体に直す。
- `F021` [minor/`vp-ops-operability`; line=795]: PR 承認が要る決定範囲と branch 保護の方針の例に、prj-0001 固有の個票 `pjr-0126-pr-based-po-approval` を挙げているが、配布先の利用者は読めない。配布物の `specdojo:git-branching-standard` と `specdojo:branch-workflow-guide` を参照先にし、プロジェクト側で定める項目を示す。
- `F022` [major/`vp-qe-config-validity`; line=227]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
