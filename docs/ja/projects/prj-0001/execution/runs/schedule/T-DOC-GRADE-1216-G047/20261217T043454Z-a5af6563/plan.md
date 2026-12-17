---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-g047-20261217t043454z-a5af6563
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-G047
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-worktree-guide.md
---

# Review Plan: T-DOC-GRADE-1216-G047

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: exec worktree運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 作業ツリーを分けた実行と統合の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-G047/20261217T043454Z-a5af6563/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.exec-worktree-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-G047-b8ec2f9049-20261217T043442Z-a3`; cli:docs/ja/specdojo/guides/exec-worktree-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/exec-worktree-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 82
- `graded_at`: 2026-12-17T01:23:08.259Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 3 / minor 16 / note 1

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
| `vp-dev-testability` | 3 | 75 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 3 | 75 |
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

- `F001` [major/`vp-arc-cross-document-consistency`; line=347]: 「ベースブランチの取り込み」は `npm run worktree:sync` を一般の手順として示すが、specdojo:branch-workflow-guide は同 script を「配布物には含まれないため、利用者の環境では使えません」としており矛盾する。本体リポジトリの開発者向けと明記し、利用者には `git merge ＜統合先＞` の手順を示す必要がある。
- `F002` [minor/`vp-arc-cross-document-consistency`; line=63]: 標準手順は root へ戻ってすぐ `worktree merge` を実行するが、specdojo:git-branching-standard は「実行前に対象 project の develop であることを確認します」と求めている。merge の直前に `git branch —show-current` などの確認を加える必要がある。
- `F003` [note/`vp-arc-cross-document-consistency`; line=246]: 重ならない stage 済み変更は一時保存して merge 後に戻すとあり、実装の suspendStagedChanges と一致する。一方、specdojo:schedule-operation-guide の「auto実行中の注意点」は stage 済み変更があれば merge 前に停止するとしている。相手側の記述の更新が必要である。
- `F004` [minor/`vp-arc-conciseness`; line=267]: `—resume`・`—resume-from executor` の使い分け、統合先の取り込み、手動 merge が不要なことは、specdojo:exec-operation-guide の「blockedタスクの復帰」「register実行の再開」に詳しくある。ここは復旧の入口と参照だけに縮められる。
- `F005` [minor/`vp-arc-conciseness`; line=221]: mode 別の許可リストと停止時の出力・記録先は、specdojo:exec-config-guide の「commit 対象の許可リスト」の再掲である。末尾に参照があるため、要点の一文と参照にまとめられる。
- `F006` [minor/`vp-arc-conciseness`; line=315]: `git branch -d` だけを使い `-D` を使わない方針を、直前の表と remove の節に続けて言い直している。一か所にまとめても判断情報は失われない。
- `F007` [minor/`vp-arc-single-responsibility`; line=254]: merge の節に、register 項目の個票・イベントの競合解決と `waiting` 後の同期が詳しく入っているが、`exec worktree merge` は Schedule の task だけを対象とする。境界候補は「register・自動実行の統合規則」で、specdojo:exec-operation-guide へ移して参照すれば手動手順の責務が明確になる。カタログへの影響はなく、本書から移設先への参照だけが増える。
- `F008` [minor/`vp-dev-implementation-readiness`; line=200]: 実装は `agent` と `commit` を task worktree の外で実行すると `Run this command inside the task worktree` で拒否するが、commit の節にその前提がない。単独で節を読む人が root から実行して失敗するため、実行場所を明記する必要がある。
- `F009` [minor/`vp-dev-testability`; line=364]: 取り込み後の `npm run build && npm run docs:generate` は SpecDojo 本体の npm script であり、利用者のリポジトリにあるとは限らない。利用者向けに `specdojo build` を示し、本体向けのコマンドと分ける必要がある。
- `F010` [major/`vp-qe-done-criteria`; line=347]: 取り込み手順が配布物にない script に依存するため、利用者はこの章の作業を終えられず、正本との一致（DC-002）と作業の完結（DC-003）の条件を満たさない。利用者が実行できる Git の手順へ置き換える必要がある。
- `F011` [major/`vp-qe-omissions-consistency`; line=343]: 取り込みは「Git の標準機能で行います」と述べながら、示すのは `npm run worktree:sync` だけで、実体の `tools/worktree/sync.sh` は npm パッケージの `files` に含まれない。適用範囲の制約が抜けており、利用者は script 不在で失敗する。
- `F012` [minor/`vp-qe-omissions-consistency`; line=134]: 「作成または再利用した task worktree では」`npm ci` を実行するとあるが、`exec worktree prepare` で既存の worktree を再利用する場合、実装は生成物だけを作り直し、`npm ci` を実行しない（実行するのは resumeCheckpoint 指定時だけ）。install 失敗後の再実行で依存が揃ったと誤解させる。
- `F013` [minor/`vp-qe-omissions-consistency`; line=196]: `agent` は終了コードを「そのまま返します」とあるが、保護設定または Git 状態の変更を検知すると、agent が 0 で終わっても終了コード 1 になる。この例外を書き加える必要がある。
- `F014` [minor/`vp-ux-readability`; line=248]: 一段落に、手動 merge の既定、自動実行の subject、commit の畳み込み、commit 件数、失敗時の復元、`—ff-only` が混在している。手動と自動を小見出しか表で分けないと、手動の操作者が自分に当てはまる動作を見つけにくい。
- `F015` [minor/`vp-ux-readability`; line=136]: `PJR-D209`・`PJR-T01P`・`PJR-CSRM` は SpecDojo 自身の登録簿の ID で、配布先の読者は参照先も意味も確かめられない。理由は本文にあるため、ID を外すか説明を添える必要がある。
- `F016` [minor/`vp-ux-user-flow`; line=27]: コマンドの責務の表より前に、Git の一時的な失敗の再試行と `git worktree add` の部分状態の復旧が二段落続く。初見の読者が全体像に届くのが遅れるため、詳細の章へ移すほうがよい。
- `F017` [minor/`vp-ux-user-flow`; line=66]: 標準手順は `exec complete` で終わるが、人が書いたイベントはその人が commit する必要があると、後の「complete / blockの記録」で初めて分かる。手順の最後にイベントの commit か参照を加えないと、記録が未 commit のまま残る。
- `F018` [minor/`vp-ux-language-consistency`; line=350]: 同じ作業ツリーを「主の作業ツリー」「main worktree」と呼び、merge を実行する場所も「root worktree」「merge 先 worktree」と呼び分け、「exec branch」と「exec ブランチ」も混在する。どの場所で操作するかを迷わせるため、用語を揃えるか最初に定義する必要がある。
- `F019` [minor/`vp-ops-release-readiness`; line=359]: 環境変数 `SPECDOJO_WORKTREE_BASE_BRANCH` も本体専用の script だけが読む設定だが、その範囲が書かれていない。公開文書では、配布される CLI の機能と本体の開発用の機能を区別する必要がある。
- `F020` [minor/`vp-ops-operability`; line=263]: 競合時に Schedule タスクは `blocked` へ遷移するとあるが、これは自動 runner の動作である。手動の `exec worktree merge` は abort してエラーを返すだけで、状態を変えない。手動で競合した場合に、task が `doing` のまま残ることと次の操作を示す必要がある。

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
