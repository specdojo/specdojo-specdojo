---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-8sp5-20261217t042004z-153c1c3e
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-8SP5
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/command-reference.md
---

# Review Plan: T-DOC-GRADE-1216-8SP5

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: CLIコマンドリファレンス
- `depends_on`:
  - [[specdojo:reference-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: CLI のコマンド・引数・終了コードを一覧にする
- `path`: `cli:docs/ja/specdojo/references/command-reference.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-8SP5/20261217T042004Z-153c1c3e/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/references/command-reference.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.command-reference.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-DOC-GRADE-1216-8SP5-05ea7c3f9c-20261217T041702Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 81
- `graded_at`: 2026-12-17T04:20:02.251Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 4 / minor 13 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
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

- `F001` [minor/`vp-po-publication-accountability`; line=1183]: 「既存の JSEY の `（PJR-XXXX・PJR-YYYY）のうち` という書式にも対応します」は本体開発の個票を指す略称で、公開文書の読者には何のことか分からない。JSEY の名を外して「旧書式」として説明し、実行例の `PJR-JSEY`・`PJR-8NB8` も仮の ID に替える必要がある。
- `F002` [major/`vp-arc-cross-document-consistency`; line=1662]: 「job runは現在in-place実行に対応し、`—worktree`との併用は未対応です」と書いているが、`specdojo:job-definition-standard` は `task.review` を持つ Job を exec の worktree で実行すると定め、`src/exec/run/register-command.ts` の `—worktree` も `—job` を受け付ける。本書の「Job worktree」「worktree 実行（register・schedule・job）」の記述とも矛盾する。使える経路を使えないと誤解するため、現在の動作に直す必要がある。
- `F003` [minor/`vp-arc-cross-document-consistency`; line=1374]: `exec stop` を受けた `grade run` は評価中の agent を中断すると書いているが、`specdojo:exec-operation-guide` の「走っている自動実行を区切りで止める」は、`exec stop —grade` では評価中の文書を終えてから抜けると書いている。実装は中断するため、ガイド側を本書に合わせて直す必要がある。
- `F004` [minor/`vp-arc-conciseness`; line=953]: `exec resume —resume-from executor` の対象状態、`unblock` の記録、統合先の取り込み、拒否条件が、`specdojo:exec-operation-guide` の「blockedタスクの復帰」とほぼ同じ内容になっている。オプションの意味と併用条件だけを残し、参照に置き換えられる。
- `F005` [minor/`vp-arc-conciseness`; line=393]: `catalog rewrite-repo-paths` を `catalog` の下に置いた理由の説明は、コマンドを引く読者の判断に要らない設計の背景である。`coordinator dashboard` を別のコマンドにした理由も同じで、どちらも削っても使い方の情報を失わない。
- `F006` [minor/`vp-arc-single-responsibility`; line=1489]: `tools/grade/run-per-document.sh` の節は、npm package に含まれず公開物の利用者が実行できない開発用スクリプトの運用を扱い、`specdojo` CLI の対象範囲から外れている。本体開発者向けの文書へ分け、ここにはリンクだけを置く境界が適切である。カタログには移す先の文書の追加が要る。
- `F007` [minor/`vp-dev-implementation-readiness`; line=968]: exec の主要オプションの表に、`src/exec/run/register-command.ts` が定義する `—if-busy`（`skip`・`wait`・`fail`、既定 `fail`）、`—max-rounds`、`—worktree-base`、`—plan`、`—deliverable`、`—job`、`—input` がない。特に `—if-busy` は job の章が前提にしているのに値と既定を引けないため、表に加える必要がある。
- `F008` [major/`vp-qe-done-criteria`; line=1662]: 完了条件 DC-002 を満たしていない。Job と `—worktree` の併用を未対応とする記述と、grade の評価対象を Markdown に限る記述が、今の実装と食い違う。両方を直してから再評価する必要がある。
- `F009` [major/`vp-qe-omissions-consistency`; line=1544]: 「現行の評価対象は Markdown です」「YAML / JSON は `—path` で指定した場合は書き込まずエラーにします」と書いているが、`src/grade/targets.ts` と `src/shared/document-metadata.ts` は YAML 文書も評価対象にする。本書も `bdd-sample.yaml` の grade 結果を例に挙げている。YAML の型を評価できないと誤解するため、対象形式と必要なメタ情報を直す必要がある。
- `F010` [minor/`vp-qe-omissions-consistency`; line=77]: 安定度の表に `night-orchestrator` をコマンドとして載せているが、`src/commands/cli-program.ts` にこの最上位コマンドの登録はなく、実際の入口は `orchestrator night` である。存在しないコマンドを引かせるため、正本の `commandStability` とあわせて外す必要がある。
- `F011` [minor/`vp-qe-omissions-consistency`; line=1872]: `rtn-nightly-integration-tests`（毎晩 4 時）が Job を起動すると断定しているが、配布物の `templates/routines/` にあるのは `rtn-orchestrator-inbox-triage.yaml` だけである。利用者の環境でも自動で動くと誤解するため、本体での設定例だと明記するか、自分で定義する必要があることを書く必要がある。
- `F012` [minor/`vp-ux-readability`; line=1430]: `grade plan` の生成物、保存先、参考資料の解決、`＜type＞-authoring-standard.md` の追加、`—random-reference` の候補、reporter plan の用途を 1 段落に詰めており、知りたい条件を読み分けにくい。出力、参考資料、比較リファレンスに段落か箇条書きで分ける必要がある。
- `F013` [minor/`vp-ux-readability`; line=689]: epic の起票の段落に、全 type の一覧、handoff の状態の制限、track の書式、重複検査、子項目のビューまで入っている。handoff を調べる読者が epic の段落を読む必要があるため、type 別に分ける必要がある。
- `F014` [minor/`vp-ux-user-flow`; line=1754]: orchestrator の章は launch・attach・night・integration-tests・watch-scan・watch-pause・handoff・inbox-triage などを扱うが、コマンド一覧の表も小見出しもない。目次から個々のコマンドへ到達できず長い本文を探すことになるため、ほかの章と同じ一覧表と小見出しを設ける必要がある。
- `F015` [minor/`vp-ux-user-flow`; line=1288]: grade の章には主要オプションの表がなく、`—changed-only`・`—rulebook-changed`・`—if-busy`・`—limit`・`—work-dir` などが多数の段落に散っている。`—rulebook-changed` は選ぶ条件の説明自体がない。対象選択と実行のオプションを表にまとめる必要がある。
- `F016` [minor/`vp-ux-language-consistency`; line=2494]: `trace specs` の移行手順 1〜3 だけが「書く」「移さない」「流し直す」の常体で、前後の「です・ます」体と混在している。リファレンス記述標準は 1 文書内の文体の混在を認めないため、敬体にそろえる必要がある。
- `F017` [major/`vp-qe-config-validity`; line=43]: 未解決の _TODO_ / _ASSUMPTION_ が残っています。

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
