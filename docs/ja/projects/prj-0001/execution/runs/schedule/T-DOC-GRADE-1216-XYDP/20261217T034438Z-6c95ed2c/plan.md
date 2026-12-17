---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-xydp-20261217t034438z-6c95ed2c
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-XYDP
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-XYDP

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: オーケストレーター運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 対話型オーケストレーターの使い方を示す
- `path`: `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-XYDP/20261217T034438Z-6c95ed2c/result.md`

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

- F001 \[minor/vp-ba-stakeholder-clarity; line=9; anchor=``"- `specdojo` のプロジェクト実行管理（登録・計画・実行・状況確認）を、CLI を直接叩く代わりに対話で進めたい利用者"``; cause=document\]: ``対象読者は「対話で進めたい利用者」だけだが、`設定ファイルの構成` の SSOT 編集・`orchestrator:sync`・skill の配布原本の同期は SpecDojo 本体の保守者の作業である。保守者を対象読者に加えるか、章の冒頭で本体の保守者向けと断る必要がある。``
- F002 \[major/vp-arc-cross-document-consistency; line=187; anchor=``"- 破壊的変更や直接の `git push` は行いません。`git commit` は明示的に依頼した場合のみ行います。"``; cause=document\]: ``本文は「`git commit` は明示的に依頼した場合のみ行います」とするが、正本の `.agents/specdojo-orchestrator.agent.md` の `基本方針` は「register の状態遷移や worktree の統合など、runner 相当の記帳は承認なしに commit してよい」とし、`承認の聞き方` も任された範囲の feature ブランチでの commit を聞かずに行うとしている。利用者が実際の commit の動きを誤解するため、正本に合わせる必要がある。``
- F003 \[minor/vp-arc-cross-document-consistency; line=144; anchor=`"3. 実行予定のコマンドを、目的と影響範囲（生成・更新されるファイル）とともに提示します。"`; cause=document\]: ``本文は承認前に「実行予定のコマンドを、目的と影響範囲とともに提示します」とするが、`.agents/specdojo-orchestrator.agent.md` の `承認の聞き方` は「コマンドではなく」日本語で内容と影響を示し「コマンドは既定では見せず」としている。任された範囲では毎回の承認を求めない扱いも本文にないため、現在の聞き方に直す必要がある。``
- F004 \[minor/vp-arc-technical-constraints; line=119; anchor=`"利用者が公式 CLI でログインした後、リポジトリ内の設定を生成して起動します。"`; cause=document\]: ``Antigravity の起動手順に、`templates/antigravity/README.md` が必須とする「agy 1.4.12 以上と、同じ版の `specdojo` が PATH に必要」という前提がない。古い agy や PATH 未設定の環境で失敗した理由が読み取れないため、前提を補うか参照を置く必要がある。``
- F005 \[minor/vp-arc-conciseness; line=196; anchor=``"反映後は、まず同じ引数に `--dry-run` を付けてブランチ・remote・commit の範囲と件数を提示し、その送信ごとに承認を得て通常実行します。対象は project の統合ブランチ（`develop` または `project/<id>/develop`）と `feature/<id>/*`、`--repo` で宣言したプロダクトリポジトリを指したときはその統合ブランチ・`feature/<id>/*`・`feature/<topic>`・`hotfix/*` と、宣言した公開用のブランチ（`repos[].preview_branch`、統合ブランチの先端を fast-forward で送る）だけです（[[specdojo:git-branching-standard|Git ブランチ運用標準]] の「対話型オーケストレーターの push の範囲」）。承認後にブランチの先端や送信先・範囲が変わった場合は、表示と承認をやり直します。force・タグ・main・同期専用ブランチをこの入口で送ることはできません。同期専用ブランチは従来どおり `register branch-push` などに任せます。検査時の fetch、排他、環境変数による拒否の境界は [[specdojo:command-reference|コマンドリファレンス]] の guarded-push 節を参照してください。"``; cause=document\]: ``push で送れるブランチの一覧と force・タグ・main の除外は、直後に参照する [[specdojo:git-branching-standard]] の `対話型オーケストレーターの push の範囲` とコマンドリファレンスの guarded-push 節の再掲である。dry-run で示して送信ごとに承認を得る流れだけを残し、範囲は参照に置き換えられる。``
- F006 \[minor/vp-arc-conciseness; line=150; anchor=``"対象 project は、`--project <id>` → 環境変数 `SPECDOJO_PROJECT` → `specdojo.config.json` の `current_project` → `projects` 先頭、の順で解決します（[[specdojo:waza-guide|技の全体ガイド]] の `プロジェクト解決順序` を参照）。会話で対象を特定できない場合は確認します。"``; cause=document\]: ``project の解決順序 4 段は、同じ文で参照する [[specdojo:waza-guide]] の `プロジェクト解決順序` の再掲であり、参照だけに置き換えられる。``
- F007 \[minor/vp-arc-conciseness; line=164; anchor=`"| 観点                      | plan モードの plan（会話の下書き）                                 | プロジェクト登録簿（register）                                                                                                                                                              |"`; cause=document\]: `比較表の「識別」「状態の遷移とイベント」「履歴の永続性」の行は、直前の段落にあるランダムな名前・約 30 日での自動削除・正本台帳の説明を繰り返している。段落か表のどちらかへまとめられる。`
- F008 \[minor/vp-arc-single-responsibility; line=214; anchor=`"本文を変更する場合は、次の手順で全環境を同期します。"`; cause=document\]: ``本文の同期手順と skill の配布原本の検査は、SpecDojo 本体の開発時にだけ使う保守の主題で、対話の利用とは読者も更新時点も異なる。境界候補は `設定ファイルの構成` の同期手順以降で、`sysd-orchestrator-agent-settings` の `保守` へ移し、この guide からは参照にとどめる分割を検討する。``
- F009 \[minor/vp-dev-implementation-readiness; line=113; anchor=``"Codex の VS Code 拡張（`Codex – OpenAI's coding agent`）で名前付きの agent の定義を選ぶ仕組みは、公式の文書では確かめられていません（2026-10 時点で未確認）。そのため、会話開始時に SSOT である `.agents/specdojo-orchestrator.agent.md` の本文を最初の指示（プロンプト）として渡して対話を開始します。"``; cause=document\]: ``Codex 拡張で最初に渡す本文を `.agents/specdojo-orchestrator.agent.md` としているが、このファイルは npm package の `files` に含まれず、scaffold も配置しない。scaffold した利用者の手元にあるのは `.specdojo/codex/orchestrator.md` なので、利用リポジトリではそのパスを渡すと書く必要がある。``
- F010 \[major/vp-qe-done-criteria; line=37; anchor=``"`package.json` に、対話起動用の npm スクリプトを `orch:` 接頭辞で用意しています。Claude Code / Codex はモデル別に用意し、`:work` 付きは固定 worktree で起動します。"``; cause=document\]: ``実装・正本と食い違わないこと（DC-002）と、本文と参照先だけで作業を終えられること（DC-003）を満たしていない。起動スクリプトの表が現在の `package.json` とも scaffold の生成物とも一致せず、commit の方針も指示本文の正本と異なるため、この 2 点を直す必要がある。``
- F011 \[major/vp-qe-omissions-consistency; line=37; anchor=``"`package.json` に、対話起動用の npm スクリプトを `orch:` 接頭辞で用意しています。Claude Code / Codex はモデル別に用意し、`:work` 付きは固定 worktree で起動します。"``; cause=document\]: ``「`package.json` に `orch:` のスクリプトを用意しています」として 14 件を挙げるが、この guide を持つ specdojo-cli の `package.json` に `orch:*` は 1 件もない。scaffold も `:work` 付き・`orch:qwen`・`orch:gemma` を追加せず、`:work` が使う `tools/worktree/open-agent-worktree.sh` は npm package に含まれない。利用者が例の `npm run orch:sonnet:work` を打つと失敗するため、どのリポジトリの構成かを明示し、利用者向けの表は scaffold が追加するものに直す必要がある。``
- F012 \[minor/vp-qe-omissions-consistency; line=56; anchor=``"`specdojo init` と `config scaffold` が利用者の `package.json` へ追加するスクリプトは、Claude Code が `orch:opus`・`orch:sonnet`、Codex が `orch:sol`（`gpt-6.1-sol`）・`orch:luna`（`gpt-6-luna`）、Antigravity が `orch:agy`（`gemini-pro-orchestrator`）・`orch:agy-neon`（`gemini-pro-orchestrator-neon`）、OpenCode が `orch:opencode` です。Codex と Antigravity のスクリプトは、名前に対応するモデルを起動コマンドで明示します。"``; cause=document\]: `` `config scaffold` が追加するスクリプトの列挙に Copilot がない。`src/shared/provider-scaffold.ts` の `ORCHESTRATOR_NPM_SCRIPTS` は `orch:copilot` も追加するため、列挙に加える必要がある。 ``
- F013 \[minor/vp-qe-omissions-consistency; line=156; anchor=`"#### plan モードと register の性質の違い"`; cause=document\]: `` `plan モードと register の性質の違い` と `運用の流れ`（174 行目）の見出しに番号がない。guide 記述標準の `見出しレベルと章番号の原則` は番号なし見出しを認めないため、連番を付ける必要がある。 ``
- F014 \[minor/vp-ux-readability; line=77; anchor=``"固定 worktree から起動しても、project 設定と `repos[].path` は主 worktree を基準に解決します。provider の作業ディレクトリは固定 worktree のままです。この受け渡しに使う内部用の `SPECDOJO_ORCHESTRATOR_CONFIG_ROOT` は provider 起動前に除去されるため、対話中に実行する別の `specdojo` コマンドへは引き継がれません。"``; cause=document\]: `` `起動方法` では、使い方の説明の間に内部用の環境変数 `SPECDOJO_ORCHESTRATOR_CONFIG_ROOT` の受け渡しと除去の説明が入り、起動に必要な判断が埋もれている。利用者に要る「設定は主 worktree が基準」だけを残し、内部の仕組みは `sysd-orchestrator-agent-settings` への参照にする必要がある。 ``
- F015 \[minor/vp-ux-user-flow; line=83; anchor=`"### 2.1. 利用リポジトリへ設定を配置する"`; cause=document\]: ``起動の前提である `利用リポジトリへ設定を配置する` が、`npm run orch:*` の例より後ろにある。npm package の利用者が上から順に実行すると、script がない状態で起動を試すことになるため、設定の配置を先に置くか、章の冒頭で案内する必要がある。``
- F016 \[minor/vp-ux-language-consistency; line=18; anchor=``"- 夜間・見張りの運用（`orchestrator night`・`watch-*` など）は [[specdojo:register-operation-guide|登録簿運用ガイド]] と [[specdojo:command-reference|コマンドリファレンス]] を参照してください。"``; cause=document\]: ``同じ `specdojo:command-reference` を「CLIコマンドリファレンス」と「コマンドリファレンス」（18・196 行目）の 2 通りで表示している。別の文書と誤解されないよう、一方へそろえる必要がある。``
- F017 \[minor/vp-ops-operability; line=194; anchor=``"push の入口は `npx specdojo guarded-push --project <id> [--repo <name>] [--branch <branch>] [--remote <name>]` です。オーケストレーターが使うには、利用者の承認のもと指示本文と各環境の権限設定を更新し、この入口だけを毎回の承認対象にします。`git push` の deny と executor・reporter の禁止は維持します。反映前は従来どおり push を利用者へ引き渡してください。"``; cause=document\]: `` `guarded-push` を使うには指示本文と権限設定の更新が要り「反映前は従来どおり push を利用者へ引き渡してください」と書くが、現在の指示本文と Claude Code・Codex・OpenCode・Antigravity の配布設定には反映済みである。新しい利用者が追加作業を要すると誤解するため、対象を「更新前の設定を使い続けている既存リポジトリ」に限ると明記する必要がある。 ``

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
