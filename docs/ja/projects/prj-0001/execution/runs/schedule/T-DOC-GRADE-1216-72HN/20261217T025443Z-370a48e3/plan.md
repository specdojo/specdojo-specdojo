---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-72hn-20261217t025443z-370a48e3
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-72HN
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/command-reference.md
---

# Edit Plan: T-DOC-GRADE-1216-72HN

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: CLIコマンドリファレンス
- `depends_on`:
  - [[specdojo:reference-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: CLI のコマンド・引数・終了コードを一覧にする
- `path`: `cli:docs/ja/specdojo/references/command-reference.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-72HN/20261217T025443Z-370a48e3/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **DEV（Developer）**
- 責務: CLI、schema、生成・検証処理などの実装・設定・技術的変更作業を担う。実装タスクが継続増加した場合に専任化を検討する。

このロールが重視するレビュー観点:

- 実装・設定作業への接続: 実装、設定、変更作業に必要な入力、制約、完了条件が読み取れるか。
- 技術的変更影響: 変更が既存成果物、schema、生成処理、コマンド、運用手順へ与える影響が識別されているか。
- 技術検証可能性: 実装・設定変更後に確認すべき lint、schema、build、生成コマンドが分かるか。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `_MISSING_`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-publication-accountability; line=52; anchor=``"初期値は PJR-9KF7 の案です。確定は PJR-XFVY で行います。この表は `src/shared/command-stability.ts` の `commandStability` と一致することをテストで確かめます。"``; cause=document\]: `安定度の初期値と確定の根拠を「PJR-9KF7 の案」「PJR-XFVY で行う」と開発側の登録簿 ID だけで示しており、公開文書の読者は内容も確定状況も確かめられない（PJR-8FC9、PJR-GH64、PJR-8KXJ、PJR-4N8Z、PJR-R7BQ も同様）。ID を外し、現在の扱いだけを書く必要がある。`
- F002 \[minor/vp-ba-requirements-completeness; line=9; anchor=``"- `specdojo` CLI の主要コマンド（init / config / kata / catalog / deliverable / schedule / register / exec / agent / orchestrator / grade / index / watch / build / where / routine / git / update / notice / test-docs / trace）"``; cause=document\]: `対象範囲のコマンド一覧に、本文で節や表を設けている project、doctor、playbook、job、devcontainer、guarded-push、coordinator がなく、読者はこれらが対象外だと受け取る。本文と安定度の表に合わせて列挙を直す必要がある。`
- F003 \[major/vp-arc-cross-document-consistency; line=969; anchor=``"Schedule タスクの `agent_pipeline`（`sch-strategy-<track>.yaml` の phase 設定）と同じ executor/reporter 2段階（`stage_role: executor` が成果物を編集・検証し、`stage_role: reporter` が evidence から result を描画する）は、`--register` の既定の実行方式です。register 項目は Schedule のような per-item のパイプライン宣言を持たないため、owner・role からの agent 選択は行いません。`--executor-by <nickname>` と `--reporter-by <nickname>` を **両方セットで** 指定すると、その agent で実行します。`--by` と `--executor-by` / `--reporter-by` をいずれも指定しない場合は、`stage_role: executor`（`mode: edit` または `mode` 未指定）と `stage_role: reporter` の agent から `priority` 順に自動で選びます。`stage_role` を持たない agent（翻訳専用など）は自動選択の候補に入りません。どちらかの段に該当する agent がいない場合は、`--executor-by` / `--reporter-by` の指定を求めるエラーで実行前に止まります。複数項目では `--executor-by PJR-0001=exec-a,PJR-0002=exec-b` のような項目別指定も使用できます。項目別指定は選択した全項目を含む必要があり、対象外 ID と指定漏れは実行前にエラーになります。片方だけの指定もエラーになります。"``; cause=document\]: ``agent 未指定の `exec run —register` は `stage_role` と `priority` の順だけで選び、段の片方だけの指定はエラーになると書いている。一方 `specdojo:exec-config-guide` と `src/exec/run/register-core.ts` では、個票の `difficulty` に対応する `routing` があれば先に使い、指定のない段も補う。実際と違う agent が動くと誤解するため、振り分けの優先順位を加えて直す必要がある。``
- F004 \[minor/vp-arc-cross-document-consistency; line=185; anchor=``"`package.json` がある場合、provider ごとのオーケストレーター起動スクリプトも追加します。Claude Code は `orch:opus`・`orch:sonnet`、Codex は `orch:sol`（`gpt-6.1-sol`）・`orch:luna`（`gpt-6-luna`）、OpenCode は `orch:opencode` です。既存のスクリプトは `--force` を付けても上書きしません。"``; cause=document\]: ``追加される起動スクリプトを Claude Code、Codex、OpenCode の分だけ挙げているが、`specdojo:orchestrator-operation-guide` は Antigravity の `orch:agy`・`orch:agy-neon` も挙げ、`src/shared/provider-scaffold.ts` には `orch:copilot` もある。対応する script をそろえる必要がある。``
- F005 \[minor/vp-arc-cross-document-consistency; line=1884; anchor=``"保存先は次のとおりです。表の「常時」は provider の指定にかかわらず mount します。GitHub CLI の設定と認証は `recommended` / `full` preset のときだけ保存します。"``; cause=document\]: ``名前付き volume の保存先の表に、`specdojo:remote-host-development-guide` が示す `＜リポジトリ名＞-specdojo-worktrees` と `＜リポジトリ名＞-specdojo-node-modules` がない。常時作る volume を把握できないため、表に加える必要がある。``
- F006 \[major/vp-arc-conciseness; line=1054; anchor=``"`--resume` は register の worktree モードで使う pipeline 実行専用オプションで、途中で止まった run を止まった段から再開します。対象 run は既存 worktree に残る最新の `pipeline-state.json` から特定し、再開段も state から決まります。executor が `running` のまま残っていれば、同じ plan/result と未コミット成果を保持した worktree 上で executor を再実行します。executor が成功済みで reporter が未完了なら、保存済みの `evidence.json` を使って reporter だけを再開します。親検証の失敗を成果物側で直す必要がある場合は `--resume-from executor` を併用すると、reporter 段から再開可能な run を executor 段へ戻せます。直前の失敗した親検証の ID と要約、または executor の block 理由は prompt の申し送りに含まれます。統合段から executor へ戻す指定、`--resume` を伴わない指定、`executor` 以外の値は拒否します。"``; cause=document\]: `` `—resume` の再開段の決まり方、evidence の再利用、統合先の取り込みと巻き戻しを数段落で説明しており、`specdojo:exec-operation-guide` の「register実行の再開」の再掲になっている。同じ型の再掲が同期ブランチ、Dev Container、Slidev の節にも広がるため、オプションの意味と終了条件だけを残して参照に置き換える必要がある。 ``
- F007 \[minor/vp-arc-conciseness; line=825; anchor=``"`sync.enabled: true` の project では、`--commit` は register のブランチ（既定は `project/<project-id>/sync/register`）を別 worktree で更新して push します。別 project への起票と `external_projects` 経由の起票も対象 project の設定に従います。schedule の実行イベントは exec-events のブランチ（既定は `project/<project-id>/sync/exec-events`）へ同じ経路で同期し、読み取りもそのブランチを参照します。互換の `register_sync.enabled: true` では、両方を 1 本のブランチ（既定は `project/<project-id>/register`）へ同期します。以下、この 1 本も専用ブランチと呼びます。同期のロックは専用ブランチごとに分かれ、register のブランチへの記帳は exec-events のブランチの記帳を待ちません。専用ブランチへの `--commit` は root の作業ツリーの `register lifecycle` 枠を取らず、run の統合を待ちません。元の worktree の `FETCH_HEAD` への fetch と、ブランチ・専用 worktree の作成の間だけ、リポジトリに 1 つの共通のロックを持ちます。`register branch-push` はブランチのロックと共通のロックを最後まで持ち、`register branch-merge` は fetch の間だけ共通のロックを持ちます。non-fast-forward は `pull --rebase` 後に再 push し、最大 3 回で停止します。通信・権限・衝突などの失敗時は記帳をローカルに残し、復旧先を標準エラー出力へ表示して終了コード 1 を返します。`--commit` のない register 操作と `--dry-run --commit` は同期しません。設定は [[specdojo:specdojo-config-reference|設定リファレンス]]、初期作成・復旧は `register branch-push` と [[specdojo:register-operation-guide|登録簿運用ガイド]] を参照してください。"``; cause=document\]: ``同期ブランチのロック、再 push の回数、失敗時の復旧が `specdojo:register-operation-guide` の「専用ブランチへの同期」と重複している。設定の有無による違いと参照先だけに絞れる。``
- F008 \[minor/vp-arc-conciseness; line=1872; anchor=``"生成する `devcontainer.json` は `${localWorkspaceFolder}/..` を、ホスト側の親ディレクトリ名に合わせた `/workspaces/<親名>` へマウントし、`workspaceFolder` をその中の `${localWorkspaceFolderBasename}` へ向けます。例えば `app1-workspace/app1-specdojo` で scaffold すると、作業ディレクトリは `/workspaces/app1-workspace/app1-specdojo` です。別リポジトリ構成の `repos` と `worktree_base` はプロジェクトリポジトリの外にあるため、親ディレクトリを共有することでプロダクトリポジトリと exec の worktree をコンテナから利用できます。`post-create.sh` はマウントした親ディレクトリ配下の Git リポジトリと worktree を `safe.directory` の対象にします。親ディレクトリ内のその他のファイルもコンテナから見えるため、コンテナへ公開しないファイルは同じ親ディレクトリに置かないでください。また、`shutdownAction: \"none\"` を指定してエディタ切断時もコンテナを即時停止させず、バックグラウンド処理や tmux セッションを維持できるようにします。"``; cause=document\]: ``親ディレクトリのマウント、`safe.directory`、`shutdownAction` の説明が `specdojo:remote-host-development-guide` と重複している。生成物の一覧と参照に置き換えられる。``
- F009 \[minor/vp-arc-single-responsibility; line=1433; anchor=`"### 8.2. SpecDojo 本体リポジトリの文書単位 grade pipeline"`; cause=document\]: `` `tools/grade/run-per-document.sh` の節は、npm package に含まれず公開物の利用者が実行できない開発用スクリプトの運用を扱い、`specdojo` CLI の対象範囲から外れている。本体開発者向けの文書へ分け、ここにはリンクだけを置く境界が適切である。カタログには移す先の文書の追加が要る。 ``
- F010 \[minor/vp-dev-implementation-readiness; line=1103; anchor=``"`pipeline.parent_validations`に指定できるIDは`validate-schema`、`typecheck`、`test-unit`、`test-integration`、`lint-ts`、`lint-fm`、`lint-md`、`lint-mermaid`、`lint-d2`、`build`、`format-check`です（各IDは組み込み許可リストの固定argvへ解決されます）。`pipeline.parent_validations`はtrialにも適用され、executor成功後・reporter起動前に各worktreeで実行されます。親検証結果は`source: runner`付きでevidenceへ保存し、失敗時はtrialを`failed`にします。比較記録と`trial status`はexecutor・親検証・全体の時間を分け、executorの検証報告総数と`passed` / `failed` / `not_run` / `requires_human`、親検証の状態と件数を別々に表示します。採用前に親検証の成功、executorの未実施・未報告、sandbox 外で人が行う確認を確認してください。"``; cause=document\]: `` `pipeline.parent_validations` に指定できる ID を 11 個だけと断定しているが、`src/exec/parent-validation.ts` の `ParentValidationId` には `lint-fm-changed`、`lint-md-changed`、`test-docs` もある。設定できる検証を使えないと誤解するため、正本への参照に替えるか 14 個にそろえる必要がある。 ``
- F011 \[major/vp-qe-done-criteria; line=1826; anchor=``"`devcontainer scaffold` は、指定された provider の CLI と、要求された追加機能を組み込んだ `devcontainer.json` と `post-create.sh` を生成します。あわせて、常時稼働ホストへの接続と tmux セッション維持のためのサンプルスクリプト（`.devcontainer/remote-host/specdojo-tmux.sh.sample`）と接続元 SSH 設定サンプル（`.devcontainer/remote-host/ssh-config.sample`）も生成します。provider は `claude`、`codex`、`opencode` を指定できます。`--editor emacs` / `--editor vim` を指定した場合は、それぞれ Emacs 用の `emacs/init.el` / Vim 用の `vim/vimrc` も生成します。Dev Container は任意の実行環境であり、既存の Node.js 環境を置き換える必須手順ではありません。"``; cause=document\]: ``完了条件 DC-002 が求める実装との一致を満たしていない。`devcontainer scaffold` の provider を `claude`・`codex`・`opencode` に限る記述、register の agent 選択、親検証の ID の一覧が実装と食い違うため、直してから再評価する必要がある。``
- F012 \[major/vp-qe-omissions-consistency; line=1826; anchor=``"`devcontainer scaffold` は、指定された provider の CLI と、要求された追加機能を組み込んだ `devcontainer.json` と `post-create.sh` を生成します。あわせて、常時稼働ホストへの接続と tmux セッション維持のためのサンプルスクリプト（`.devcontainer/remote-host/specdojo-tmux.sh.sample`）と接続元 SSH 設定サンプル（`.devcontainer/remote-host/ssh-config.sample`）も生成します。provider は `claude`、`codex`、`opencode` を指定できます。`--editor emacs` / `--editor vim` を指定した場合は、それぞれ Emacs 用の `emacs/init.el` / Vim 用の `vim/vimrc` も生成します。Dev Container は任意の実行環境であり、既存の Node.js 環境を置き換える必須手順ではありません。"``; cause=document\]: `` `devcontainer scaffold` の provider を `claude`、`codex`、`opencode` としているが、init の章では `antigravity` も指定できると書き、`src/devcontainer/scaffold.ts` も `antigravity` を受け付ける。この節だけを引いた読者は非対応と誤解するため、provider の一覧と volume の表に `antigravity` を加える必要がある。 ``
- F013 \[minor/vp-qe-omissions-consistency; line=614; anchor=`"主要オプション:"`; cause=document\]: `` `register` の主要オプションの表に `—difficulty`、`—from`、`—depends-on`、`—batch`、`—autopilot`、`—work-row`、`—append` などがない。特に `—difficulty` は batch のキーとしてしか現れず、許容値 `hard`・`medium`・`easy` と agent の振り分けへの影響を引けないため、表に加える必要がある。 ``
- F014 \[minor/vp-qe-omissions-consistency; line=147; anchor=``"`doctor` は、Node.js（`engines` の版）、Git とその `user.name`・`user.email`、agent の CLI（claude・codex・opencode・copilot のどれか）を確かめます。`--devcontainer` では Docker と Dev Container CLI（Dev Container の中では省く）、`--tmux` では tmux も確かめます。WSL で作業ツリーが `/mnt/` の下にある場合は警告します。必須のものが足りないと、入れ方を表示して終了コード 1 で終わります。あわせて、設定の各 project に当てはまる移行のお知らせ（本書の「移行のお知らせ（notice）」）を `[!!] notice <project-id>` の警告として示します。お知らせは終了コードを変えません。各 project の受信箱（`generated/pjr-inbox.md` と同じ判定）に未仕分けの項目があるときは、`[!!] inbox <project-id>` の 1 行で件数と読み方を示します。0 件の project は出さず、終了コードも変えません。"``; cause=document\]: `` `doctor` が確かめる agent の CLI を claude、codex、opencode、copilot のどれかとしているが、`src/doctor/doctor.ts` は `agy` も対象にしている。Antigravity の利用者が前提を満たさないと誤解するため、加える必要がある。 ``
- F015 \[minor/vp-qe-omissions-consistency; line=1680; anchor=``"| `agent run` | plan を stdin で agent へ渡し、標準出力をファイルへ保存する |"``; cause=document\]: `` `agent` のコマンド表が `agent run` だけで、init の章が案内し実装にもある `agent launch —provider antigravity —role ＜edit|review|report＞` がない。agent の章から引けるよう加える必要がある。 ``
- F016 \[minor/vp-ux-readability; line=837; anchor=``"`register branch-push` は、`sync` の `remote` と `branches` のブランチ（`register_sync` では `remote` と `branch`）へだけ push します。push の先を変える引数はありません。`--sync <種類>`（`register` または `exec-events`）を付けるとそのブランチだけ、省くと register、exec-events の順に 1 本ずつ処理し、止まった時点で後のブランチには進みません。2 本を処理するときは、各ブランチの出力の前に `[<ブランチ名>]` の行を出します。`register_sync` の project では `--sync` にかかわらず 1 本だけを扱います。同期が有効でない project では、理由を出して終了コード 1 で止まります。ブランチが手元にもリモートにも無ければ、統合のブランチ（`integration_branch`、省略時は `project/<project-id>/develop`）のリモートの先端（`<remote>/<integration_branch>`。fetch して読む）から作って push し、手元にしかない統合のブランチの commit を含めません。リモートにだけあれば手元のブランチを作るだけ、手元にだけあればそのまま push します。専用 worktree が無ければ同期と同じ置き場（`<worktree_base>/.sync/` の下。ローカル設定の `sync_worktree_root` があればその下。[[specdojo:specdojo-config-reference|設定リファレンス]] の「同期ブランチの専用 worktree の置き場」を参照）に作ります。既存の worktree がその置き場と違うときは、`Worktree:` の行に置き場と `git worktree remove` のコマンドを添えます。両方にあるときは復旧として、止まった rebase を続け、`pull --rebase` から push までを流し直します（non-fast-forward は同期と同じく最大 3 回）。衝突が残っていればファイルと直し方を、未 commit の変更があればその一覧を出して終了コード 1 で止まります。記帳済みのファイルとローカルの commit は消しません。push の前に `register branch-check` と同じ検査を流し、違反があれば push しません。リモートに統合のブランチが無いときだけ手元の先端から作り、その旨を案内します。このときリモートに無い commit が範囲の外として止まれば、先に統合のブランチを push してください。同期と同じロックの中で動きます。`--dry-run` は、作るブランチ・push する commit の範囲・検査の結果を示すだけで何も変えず（ロックも取らず、fetch もしません）、本番と同じ案内を出します。実際の実行が止まる場合（検査の違反・衝突・未 commit）は終了コード 1 を返します。"``; cause=document\]: `` `register branch-push` の作成条件、push、復旧、worktree の置き場、検査、`—dry-run` を 1 段落に詰めており、知りたい条件を読み分けにくい。オプションと状態別の動作を表か箇条書きに分ける必要がある。 ``
- F017 \[minor/vp-ux-readability; line=509; anchor=``"検証では、スキーマ適合に加えて、template との対応、placeholder の解決、パターンA / パターンBの整合、`local_id` の重複、`depends_on` の解決を確認します。未解決の placeholder や根拠の無い判断はエラーになり、`open_questions` へ移すよう促されます。スキーマ単体で検証する場合は次を実行します。"``; cause=document\]: ``「スキーマ単体で検証する場合は次を実行します。」の直後に `catalog scaffold —plan` の段落が入り、実行例と離れている。読者が別のコマンドの例と取り違えるため、導入文をコードブロックの直前へ移す必要がある。``
- F018 \[minor/vp-ux-user-flow; line=828; anchor=`""`; cause=document\]: `` `register branch-merge`、`branch-guard`、`branch-check`、`branch-push`、`branch-refresh` には小見出しもオプション表もなく、`—sync`、`—base`、`—remote-ref`、`—range` の意味を長い本文から探すことになる。目次から到達できる小見出しと表を設ける必要がある。 ``
- F019 \[minor/vp-ux-language-consistency; line=1988; anchor=``"1. `node_modules` に入っている `specdojo` の版と、上げる先の版を比べて示す。同じ版か、上げる先が古いときは版の更新を飛ばし、手順 4 だけを行う。"``; cause=document\]: `` `update` の手順 1〜4 だけが「示す」「行う」「飛ばす」の常体で、前後の「です・ます」体と混在している。リファレンス記述標準は 1 文書内の文体の混在を認めないため、敬体にそろえる必要がある。 ``
- F020 \[minor/vp-ux-language-consistency; line=837; anchor=``"`register branch-push` は、`sync` の `remote` と `branches` のブランチ（`register_sync` では `remote` と `branch`）へだけ push します。push の先を変える引数はありません。`--sync <種類>`（`register` または `exec-events`）を付けるとそのブランチだけ、省くと register、exec-events の順に 1 本ずつ処理し、止まった時点で後のブランチには進みません。2 本を処理するときは、各ブランチの出力の前に `[<ブランチ名>]` の行を出します。`register_sync` の project では `--sync` にかかわらず 1 本だけを扱います。同期が有効でない project では、理由を出して終了コード 1 で止まります。ブランチが手元にもリモートにも無ければ、統合のブランチ（`integration_branch`、省略時は `project/<project-id>/develop`）のリモートの先端（`<remote>/<integration_branch>`。fetch して読む）から作って push し、手元にしかない統合のブランチの commit を含めません。リモートにだけあれば手元のブランチを作るだけ、手元にだけあればそのまま push します。専用 worktree が無ければ同期と同じ置き場（`<worktree_base>/.sync/` の下。ローカル設定の `sync_worktree_root` があればその下。[[specdojo:specdojo-config-reference|設定リファレンス]] の「同期ブランチの専用 worktree の置き場」を参照）に作ります。既存の worktree がその置き場と違うときは、`Worktree:` の行に置き場と `git worktree remove` のコマンドを添えます。両方にあるときは復旧として、止まった rebase を続け、`pull --rebase` から push までを流し直します（non-fast-forward は同期と同じく最大 3 回）。衝突が残っていればファイルと直し方を、未 commit の変更があればその一覧を出して終了コード 1 で止まります。記帳済みのファイルとローカルの commit は消しません。push の前に `register branch-check` と同じ検査を流し、違反があれば push しません。リモートに統合のブランチが無いときだけ手元の先端から作り、その旨を案内します。このときリモートに無い commit が範囲の外として止まれば、先に統合のブランチを push してください。同期と同じロックの中で動きます。`--dry-run` は、作るブランチ・push する commit の範囲・検査の結果を示すだけで何も変えず（ロックも取らず、fetch もしません）、本番と同じ案内を出します。実際の実行が止まる場合（検査の違反・衝突・未 commit）は終了コード 1 を返します。"``; cause=document\]: `` `integration_branch` を、ほかの箇所の「統合ブランチ」と違って「統合のブランチ」と書いている。別の概念に見えるため、「統合ブランチ」に統一する必要がある。 ``
- F021 \[major/vp-qe-config-validity; line=1380; anchor=``"再評価時は、grade result サイドカーの `findings[]` から `rule`、`severity`、`line`、`anchor`、`message` を前回の指摘として plan へ含めます。`message` には表示用の `message_ja` があればそれを、なければ正本の `message` を示します。英語を正本にした旧記録は、日本語訳があれば日本語で示されます。agent は各指摘が現在も未解消かを確認し、未解消なら示された `message` を一字一句変えず（英語で示された場合も訳さず）、前回と同等以上の severity で今回の finding に含めます。`grade apply` は前回の正本 `message` と `message_ja` のどちらかに一致する finding を未解消と扱い、提出された severity が前回より軽ければ前回値へ戻し、対応する viewpoint level を severity 上限まで補正します。日本語で再掲された指摘はその日本語が新しい正本になり、英語の正本は再評価のたびに日本語へ移ります。前回の問題が解消され、別の軽微な問題だけが残る場合は、新しい finding の `message` に引き下げの根拠を含めます。前回の観点割り当てに判定を引きずられないよう各 viewpoint を現在の根拠から独立に評価し、前回指摘にない問題も検出します。前回の level、score、verdict や解消履歴は plan に引き継ぎません。`--target kata` では、旧い機械的な検査が `_ASSUMPTION_` まで major にした指摘（message が「未解決の _TODO_ / _ASSUMPTION_ が残っています。」）を前回の指摘として示しません。`vp-qe-config-validity` の機械的な検査が付けた指摘は、どの対象でも示しません。現在も残る目印は、`grade apply` の検査が改めて指摘します。適用結果は最新サイドカーへ上書きされ、成果物本文は変更しません。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や review への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

なし（`evidence_refs` 未指定またはカタログなし）。

実装エビデンスは現在動作の事実、rulebook は書き方、`depends_on` と個票の `入力` は意図された仕様の根拠として使い分ける。食い違いは実装へ無条件に合わせず、承認根拠のある現在動作だけを反映し、未承認の乖離は意図された仕様を保持して result に記録する。実装から目的・業務判断・将来方針を推測しない。

`depends_on` の「未作成」は参照できる本文がまだないことを示す。未作成の依存だけを理由に異常終了せず、存在する資料で進める。内容を推測で埋めず、必要な箇所は _TODO_ / _ASSUMPTION_ として、不足する根拠と次のアクションを残す。

### 4.1. 必要な型が存在しない・内容が薄い場合

- `not-needed` ではない rulebook / recipe が存在しない、または基準として機能しないほど内容が薄い場合は、その事実と判断を result の `進め方と型の適用` セクションに記録する。
- 不足分は、存在する他の型と `depends_on` 成果物（いずれも plan 記載の文書）、および既存の対象成果物で補う。型の欠落を理由にレビュー観点を未達にしない。
- 章構成は既存の対象成果物を骨組みとし、判断に迷う場合は rulebook の構成を正とする。
- 型そのものの整備が必要と判断した場合でも、本タスクの範囲を超える整備は行わず、申し送りに残す。

### 4.2. 既存記述の扱い

- 対象成果物に既存の記述がある場合は、まず内容を確認し、既存記述を尊重する。既存記述の破棄や全面的な書き換えは原則として行わず、既存記述を基礎として不足分を加筆・補強する。
- 次のいずれかに該当する箇所は、既存記述であっても修正対象とする。修正はいずれも該当箇所に閉じた最小限にとどめる。
  - `depends_on` の最新の決定事項と明確に矛盾する箇所。
  - 手順1で確認した rulebook の必須要素が欠落している箇所、rulebook の禁止事項に抵触している箇所、および rulebook が定める章構成に適合していない箇所。
  - 同一成果物内で同じ内容が複数箇所に重複している箇所。
  - rulebook の必須要素にも「完了の狙い」に示された `done_criteria` にも寄与していない記述。
- 上記のいずれにも該当しない場合（完成度・整合性・読みやすさの向上など）は、それだけを理由に修正しない。既存記述が rulebook の許容範囲内（例: 複数の構成が認められている場合の一方の選択）であれば、他章との見た目の整合を理由に、より詳細な構成や長い記述へ書き換えない。
- rulebook 不適合の修正は、既存記述の内容を保持したまま rulebook の章構成へ移し替え、欠落した必須要素を補い、禁止事項に該当する記述形式を改める作業として行う。内容の全面書き換えはしない。移し替え先が定まらない既存記述は、下記の削除対象に該当しない限り削除せず、内容が最も近い章に残したうえで、その判断を result に記録する。
- 重複記述は、内容が最も適切な1箇所を正本と定めて統合し、他の箇所は要約または正本の章への参照に置き換える。統合で情報が失われる場合は、不足分を正本側に取り込んでから他方を整理する。
- rulebook の必須要素にも `done_criteria` にも寄与していない記述は削除する。削除は既存記述の尊重の例外であり、判断根拠を result に記録することで担保する。
- 既存記述が古いか判断できない場合、rulebook への不適合か意図的な逸脱か判断できない場合、および必須要素・`done_criteria` に寄与するか判断できない場合は、破棄せず _TODO_ / _ASSUMPTION_ で論点を残す。
- 加筆・修正・統合・削除の判断根拠を result の `進め方と型の適用` セクションに残す。削除・統合した記述については、対象箇所と根拠が後から追える粒度で記録する。

### 4.3. 根拠のない具体化の禁止

- ファイルパス・コマンド・設定値など、実装や設定の実態を示す具体的な記述を新たに書き加える場合は、本セクションの宣言された参照範囲（rulebook / 併せて適用する rulebook / recipe、`depends_on` 成果物、`based_on`、プロジェクトコンテキスト、個票の `入力`、カタログの `brief`）で裏付けが取れる場合に限る。sample は別文脈の完成例であり、対象成果物の具体的な記述の裏付けにしない。
- 既存記述が曖昧・不完全（ファイル名のみでパスが無い、値が未確定など）であっても、裏付けが無ければ推測で具体化しない。完成度を上げる目的だけで、もっともらしい値を断定的に書き加えない。
- 裏付けが無く判断できない箇所は、既存の曖昧な記述を残したまま _TODO_ / _ASSUMPTION_ として論点を残す。

### 4.4. 判断根拠の記録

参照した文書・参照しなかった文書と、その判断根拠を result に残す。記録先は次のとおり。

- 参照した rulebook / recipe / sample の使い分け、矛盾時に rulebook を正とした箇所、欠落・薄い型の扱い、既存記述の加筆・修正・統合・削除の根拠、具体化を見送った箇所とその理由: result の `進め方と型の適用` セクション。

## 5. 完了の狙い

この成果物が満たすべき狙い（成果物カタログの `done_criteria`）を、owner ロールの狙いと下流ロールの入力適合に分けて示す。「進め方」に従って型に沿って記述する中で、owner の狙いを作成目標として満たすことを目指す。下流ロールの項目は、その文書から各ロールが自分の責務の成果物を作成できるよう入力として最低限成立させる範囲にとどめ、各ロールの内容を成果物に作り込まない（一文書一責務）。下流ロールの適合性検証や観点別の自己レビュー・修正ループは行わず、多観点での検証は後続の独立した review task に委ねる。

- 種類ごとの記述標準が定める構成・責務・書き方に沿っていること
- 記述が今の実装・schema・ほかの正本と食い違わないこと
- 読み手が、目的の作業や判断を本文と参照先だけで終えられること
- 同じ説明を 2 か所に持たず、正本への参照にしていること

## 6. 完了手順

1. 「このフェーズで行うこと」と「進め方」に従って成果物を更新する。
2. 「完了の狙い」を満たしているかを確認し、不足があれば加筆・補強する（観点別の自己レビューや再確認ループは行わない）。
3. 共通規約に従って、必要な整形・静的検査を実行する。
4. result に実施内容・変更ファイル・進め方と型の適用を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。

## 7. 異常終了の条件

- 実行に必要なツール・パッケージの依存を解決できない、対象ファイルのパスが特定できない、または lint/test 未解消の場合は異常終了する（終了コード 1）。
- 未作成の `depends_on` と `evidence_refs` の欠落だけでは異常終了しない。未作成の依存の内容は推測せず _TODO_ / _ASSUMPTION_ と次のアクションを残す。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
