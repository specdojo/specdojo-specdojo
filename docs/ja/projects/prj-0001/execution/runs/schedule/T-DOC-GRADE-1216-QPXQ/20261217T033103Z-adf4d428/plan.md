---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-qpxq-20261217t033103z-adf4d428
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-QPXQ
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-worktree-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-QPXQ

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: exec worktree運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 作業ツリーを分けた実行と統合の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-QPXQ/20261217T033103Z-adf4d428/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=347; anchor=`"npm run worktree:sync"`; cause=document\]: ``「ベースブランチの取り込み」は `npm run worktree:sync` を一般の手順として示すが、specdojo:branch-workflow-guide は同 script を「配布物には含まれないため、利用者の環境では使えません」としており矛盾する。本体リポジトリの開発者向けと明記し、利用者には `git merge ＜統合先＞` の手順を示す必要がある。``
- F002 \[minor/vp-arc-cross-document-consistency; line=63; anchor=`"specdojo exec worktree merge --project <project-id> --task <task-id>"`; cause=document\]: ``標準手順は root へ戻ってすぐ `worktree merge` を実行するが、specdojo:git-branching-standard は「実行前に対象 project の develop であることを確認します」と求めている。merge の直前に `git branch —show-current` などの確認を加える必要がある。``
- F003 \[note/vp-arc-cross-document-consistency; line=246; anchor=`"merge 対象と重ならない stage 済み変更は、index の差分を一時保存して merge 後に戻します。部分 stage とバイナリも保持し、作業中のファイルは書き換えません。統合 commit に入るのは exec branch の変更と runner の記録だけで、別の grade が書いた未 commit の結果・criteria は作業ツリーに残ります。複数リポジトリの統合先にも同じ規則を適用します。merge が失敗した場合も stage を戻します。外部の Git 操作との競合で復元できなければ、復旧用の差分ファイルの場所を示して停止します。"`; cause=document\]: `重ならない stage 済み変更は一時保存して merge 後に戻すとあり、実装の suspendStagedChanges と一致する。一方、specdojo:schedule-operation-guide の「auto実行中の注意点」は stage 済み変更があれば merge 前に停止するとしている。相手側の記述の更新が必要である。`
- F004 \[minor/vp-arc-conciseness; line=267; anchor=``"hook や検査を直した後は、Schedule タスクでは `specdojo exec resume --project <project-id> --task <task-id>`、register 項目では元の `exec run --register ... --worktree --resume` を実行します。統合段から再開するため agent は再実行せず、保持した exec branch を merge します。親検証の失敗を成果物側で修正する必要がある register 項目は `--resume-from executor` を併用します。統合段で止まった Schedule タスクの成果物を直す場合は `specdojo exec resume --project <project-id> --task <task-id> --resume-from executor` を実行します。統合先を exec branch と worktree へ取り込んでから executor を再実行するため、worktree で `git merge` や `git merge --abort` を実行しません。保護対象の設定変更を人が統合先へ適用した場合も、通常の `--resume` が統合先を exec branch と worktree へ取り込んでから executor を再開するため、worktree で手動 merge しません。"``; cause=document\]: `` `—resume`・`—resume-from executor` の使い分け、統合先の取り込み、手動 merge が不要なことは、specdojo:exec-operation-guide の「blockedタスクの復帰」「register実行の再開」に詳しくある。ここは復旧の入口と参照だけに縮められる。 ``
- F005 \[minor/vp-arc-conciseness; line=221; anchor=``"上表の除外に加え、プロンプトインジェクション対策として commit 対象を mode 別の許可リストで絞ります。review は対象 task の result のみ、edit は result と plan の `targets` から解決した成果物（maintenance / bootstrap 系 approach は型のディレクトリも）だけを commit し、許可リスト外の変更が残っていれば `commit-scope: integration blocked` と対象パスを出力し、commit・統合・通常の worktree 撤去を止めます。対象パスと次のアクションは result の申し送りと `integrate.log` に残します。詳細は [[specdojo:exec-config-guide|exec 設定ガイド]] の `agent 権限とプロンプトインジェクション対策` を参照します。"``; cause=document\]: `mode 別の許可リストと停止時の出力・記録先は、specdojo:exec-config-guide の「commit 対象の許可リスト」の再掲である。末尾に参照があるため、要点の一文と参照にまとめられる。`
- F006 \[minor/vp-arc-conciseness; line=315; anchor=``"削除には常に `git branch -d` 相当を使い、`-D` 相当の強制削除は行いません。失敗・中断直後の実行は、未統合成果の調査と再開に必要なため worktree とブランチを対で保持します。人が worktree だけを撤去した場合や、撤去とブランチ削除の間でプロセスが中断した場合は `prune --dry-run` で孤立を確認し、統合済みのものだけを整理します。"``; cause=document\]: `` `git branch -d` だけを使い `-D` を使わない方針を、直前の表と remove の節に続けて言い直している。一か所にまとめても判断情報は失われない。 ``
- F007 \[minor/vp-arc-single-responsibility; line=254; anchor=``"register 項目の統合で競合したのが項目自身の記帳ファイル（個票・イベント・plan・result）だけの場合は、記帳ファイルを次のように解決して merge commit を作ります。`waiting` を複数回経た項目では、wait 時の同期 merge の後も統合先と exec branch の双方で記帳ファイルが変わるためです。解決後の commit は通常の `git merge` と同じく pre-commit hook を実行しません。"``; cause=document\]: ``merge の節に、register 項目の個票・イベントの競合解決と `waiting` 後の同期が詳しく入っているが、`exec worktree merge` は Schedule の task だけを対象とする。境界候補は「register・自動実行の統合規則」で、specdojo:exec-operation-guide へ移して参照すれば手動手順の責務が明確になる。カタログへの影響はなく、本書から移設先への参照だけが増える。``
- F008 \[minor/vp-dev-implementation-readiness; line=200; anchor=``"`commit` は agent が更新した result と成果物を exec branch へ commit します。"``; cause=document\]: ``実装は `agent` と `commit` を task worktree の外で実行すると `Run this command inside the task worktree` で拒否するが、commit の節にその前提がない。単独で節を読む人が root から実行して失敗するため、実行場所を明記する必要がある。``
- F009 \[minor/vp-dev-testability; line=364; anchor=`"npm run build && npm run docs:generate"`; cause=document\]: ``取り込み後の `npm run build && npm run docs:generate` は SpecDojo 本体の npm script であり、利用者のリポジトリにあるとは限らない。利用者向けに `specdojo build` を示し、本体向けのコマンドと分ける必要がある。``
- F010 \[major/vp-qe-done-criteria; line=347; anchor=`"npm run worktree:sync"`; cause=document\]: `取り込み手順が配布物にない script に依存するため、利用者はこの章の作業を終えられず、正本との一致（DC-002）と作業の完結（DC-003）の条件を満たさない。利用者が実行できる Git の手順へ置き換える必要がある。`
- F011 \[major/vp-qe-omissions-consistency; line=343; anchor=``"`worktree merge` は exec branch を現在のブランチへ統合する一方向のコマンドです。逆に worktree 側へベースブランチの最新を取り込む操作は Git の標準機能で行います。worktree はリポジトリの ref を共有するため、ローカルブランチの取り込みに `fetch` は不要です。"``; cause=document\]: ``取り込みは「Git の標準機能で行います」と述べながら、示すのは `npm run worktree:sync` だけで、実体の `tools/worktree/sync.sh` は npm パッケージの `files` に含まれない。適用範囲の制約が抜けており、利用者は script 不在で失敗する。``
- F012 \[minor/vp-qe-omissions-consistency; line=134; anchor=``"作成または再利用した task worktree では、tracked `package-lock.json` ごとに `npm ci --include=dev --prefer-offline --no-audit --no-fund` を実行し、root と独立 package の `node_modules` を worktree 内へ実体として配置します。依存関係を元 worktree と共有しないため、agent の sandbox は task worktree 内だけへの書き込みで build、typecheck、依存更新を実行できます。lock から入る依存は主の作業ツリーと同じになるため、npm cache にある tarball を再検証せずに使い、準備に要らない audit と fund の問い合わせは省きます（PJR-T01P）。"``; cause=document\]: ``「作成または再利用した task worktree では」`npm ci` を実行するとあるが、`exec worktree prepare` で既存の worktree を再利用する場合、実装は生成物だけを作り直し、`npm ci` を実行しない（実行するのは resumeCheckpoint 指定時だけ）。install 失敗後の再実行で依存が揃ったと誤解させる。``
- F013 \[minor/vp-qe-omissions-consistency; line=196; anchor=``"`agent` は retry、fallback、commit、merge、event 更新を行いません。終了コードは agent command の終了コードをそのまま返します。"``; cause=document\]: `` `agent` は終了コードを「そのまま返します」とあるが、保護設定または Git 状態の変更を検知すると、agent が 0 で終わっても終了コード 1 になる。この例外を書き加える必要がある。 ``
- F014 \[minor/vp-ux-readability; line=248; anchor=``"通常は `git merge --no-ff` 相当で統合します。自動実行（`exec run --register`・`--auto`・`--track`・`--task`、夜間の実行）では `exec(<task-id>): <task name>` を merge commit の subject に使い、統合先の first-parent を1タスク1commitにします。merge の直前に、exec branch の途中の commit（`prepare execution`・register の `start`・成果物・統合段の state・register の `review`、wait の後の取り込みの merge）を、木を先端のまま親を統合先との merge-base にした 1 件の commit へ畳みます。統合先に入る commit は、成功した 1 回の実行で畳んだ 1 件と merge commit の 2 件です。畳んだ commit の本文には、畳んだ commit の subject を `Folded-Exec-Commits:` の行で残します。畳む前の先端は exec branch の reflog に残り、merge が失敗した場合は exec branch を畳む前の先端へ戻すため、再開は畳む前と同じ履歴で進みます。手動の `exec worktree merge` は畳みません。`--ff-only` 指定時は fast-forward 可能な場合だけ統合します。"``; cause=document\]: ``一段落に、手動 merge の既定、自動実行の subject、commit の畳み込み、commit 件数、失敗時の復元、`—ff-only` が混在している。手動と自動を小見出しか表で分けないと、手動の操作者が自分に当てはまる動作を見つけにくい。``
- F015 \[minor/vp-ux-readability; line=136; anchor=``"npm link などで主の作業ツリーの `node_modules/<name>` が symlink・junction になっている依存は lock に残らず、`npm ci` だけでは worktree が公開版になって、runner 本体と worktree の中の `specdojo build`・`exec validate` の版が混ざります。そこで `npm ci` の後に、link 先の公開されるファイル一式（`npm pack --dry-run` と同じ規則で `package.json` の `files` などから決まる範囲）を worktree の `node_modules/<name>` へ実体のディレクトリとして写します（PJR-D209）。project の worktree と `repos` の worktree の両方が対象です。"``; cause=document\]: `` `PJR-D209`・`PJR-T01P`・`PJR-CSRM` は SpecDojo 自身の登録簿の ID で、配布先の読者は参照先も意味も確かめられない。理由は本文にあるため、ID を外すか説明を添える必要がある。 ``
- F016 \[minor/vp-ux-user-flow; line=27; anchor=``"worktree の checkpoint・commit・merge などで実行する Git コマンドが `fatal: detected dubious ownership` で失敗した場合、共通の Git 実行層は 2 秒、5 秒、10 秒と間隔を広げながら最大 3 回まで待って同じコマンドを再試行し、待ち時間・回数・理由を警告ログへ記録します。作業ディレクトリに `.git` があるにもかかわらず `Not a git repository` で失敗した場合も、一時的な ownership 判定の失敗として同じ間隔と上限を共有します。これらの失敗は所有者が一致していても一時的に起き、すぐの再試行では収まらないことがあるためです。作業ディレクトリに `.git` がない場合や、3 回とも失敗した場合は従来どおり失敗として報告し、それ以外の Git エラーをこの条件では再試行しません。"``; cause=document\]: ``コマンドの責務の表より前に、Git の一時的な失敗の再試行と `git worktree add` の部分状態の復旧が二段落続く。初見の読者が全体像に届くのが遅れるため、詳細の章へ移すほうがよい。``
- F017 \[minor/vp-ux-user-flow; line=66; anchor=`"specdojo exec complete \\"`; cause=document\]: ``標準手順は `exec complete` で終わるが、人が書いたイベントはその人が commit する必要があると、後の「complete / blockの記録」で初めて分かる。手順の最後にイベントの commit か参照を加えないと、記録が未 commit のまま残る。``
- F018 \[minor/vp-ux-language-consistency; line=350; anchor=``"`worktree:sync` はベースブランチを main worktree が checkout しているブランチから自動判定し、取り込み対象の commit を表示してから merge します。未commit変更がある場合は中断します。"``; cause=document\]: `同じ作業ツリーを「主の作業ツリー」「main worktree」と呼び、merge を実行する場所も「root worktree」「merge 先 worktree」と呼び分け、「exec branch」と「exec ブランチ」も混在する。どの場所で操作するかを迷わせるため、用語を揃えるか最初に定義する必要がある。`
- F019 \[minor/vp-ops-release-readiness; line=359; anchor=``"ベースブランチは `SPECDOJO_WORKTREE_BASE_BRANCH` でも指定できます。"``; cause=document\]: ``環境変数 `SPECDOJO_WORKTREE_BASE_BRANCH` も本体専用の script だけが読む設定だが、その範囲が書かれていない。公開文書では、配布される CLI の機能と本体の開発用の機能を区別する必要がある。``
- F020 \[minor/vp-ops-operability; line=263; anchor=``"上記以外の競合または commit hook の失敗で merge commit を作れなかった場合は、runner が `git merge --abort` を実行して統合先を開始前の状態へ戻します。Schedule タスクは `blocked`、register 項目は `waiting` へ遷移し、再開に使う exec branch と worktree は保持します。register の `wait` commit は abort 後に作るため、統合先へ `MERGE_HEAD` を残したまま部分 commit を試みません。block reason には hook の罫線や色を除いた失敗ステップ名、最初のエラー行、Vitest の末尾にある `FAIL`・`Test Files`・`Tests` の集計行を記録します。executor/reporter pipeline では checkpoint と統合段の commit / merge が失敗したときの stdout / stderr 全文と abort 結果を秘匿処理し、同じ run の `integrate.log` に保存します。"``; cause=document\]: ``競合時に Schedule タスクは `blocked` へ遷移するとあるが、これは自動 runner の動作である。手動の `exec worktree merge` は abort してエラーを返すだけで、状態を変えない。手動で競合した場合に、task が `doing` のまま残ることと次の操作を示す必要がある。``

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
