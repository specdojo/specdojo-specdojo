---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-7zwj-20261217t025951z-e6aa34ec
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-7ZWJ
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-config-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-7ZWJ

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: exec設定ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: タスクの実行の設定と agent の構成を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-config-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-7ZWJ/20261217T025951Z-e6aa34ec/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=960; anchor=``"保護対象の候補はパスの固定定義で分類し、実際に block する対象は `agentProtectedConfigPaths()` で確定します。`.specdojo/doc-index.json` は `index build` が再生成し commit しない既知の生成物なので、リポジトリの ignore 規則にも一致する場合だけ除外します。判定には `git check-ignore --no-index` を使い、過去に追跡されていた worktree でも生成物として扱います。任意の ignore 対象を除外すると、agent が `.gitignore` と新規設定を同時に作って回避できるため、除外は既知の生成物の固定リストに限定します。Git による判定が失敗した場合や ignore 規則から外れた場合は除外せず、保護側へ倒します。agent 前後の snapshot と commit 前の再検査はこの判定を共有します。`pm-members.yaml` は schema により人間だけを受け付ける通常成果物なので、この保護対象には含めません。"``; cause=document\]: ``保護対象から除外する既知の生成物を `.specdojo/doc-index.json` だけとして説明しているが、`src/exec/agent-protected-config.ts` の `GENERATED_PATHS` は、ignore 済みの `.claude/settings.local.json` と `.opencode/` の 4 件（`.gitignore`・`package.json`・`package-lock.json`・`bun.lock`）も除外する。`.claude/**` を例外なく保護すると読めるため権限境界を誤認する。除外リストを実装に合わせるか、正本への参照にする必要がある。``
- F002 \[minor/vp-arc-cross-document-consistency; line=720; anchor=``"4 つの provider には、オーケストレーターが場面ごとに読む skill も配ります。`specdojo-exec-in-session`（会話の中で登録簿の項目を実装する）、`specdojo-exec-recover`（止まった run を再開する）、`specdojo-close-check`（close の前に確かめる）、`specdojo-onboarding`（導入直後に設定を整える）、`specdojo-criteria-writing`（完了条件を書く）の 5 つです。正本 `templates/agent-skills/<name>/SKILL.md` を `.agents/skills/<name>/SKILL.md` へ置きます。Codex・OpenCode・Copilot は `.agents/skills` を読むため、正本だけを置きます。Claude Code は `.claude/skills` だけを読むため、正本を読ませるラッパー `templates/claude/skills/<name>/SKILL.md` を `.claude/skills/<name>/SKILL.md` へ併せて置きます。どちらも、既にあるファイルは `--force` なしでは上書きしません。"``; cause=document\]: ``skill を配る provider を「4 つ」とし Codex・OpenCode・Copilot・Claude Code だけを挙げているが、`src/shared/provider-scaffold.ts` の `SKILL_PROVIDERS` は `antigravity` を含む 5 つである。``
- F003 \[minor/vp-arc-cross-document-consistency; line=750; anchor=``"- コピー完了後、次の 2 点を案内メッセージとして出力します。配置ファイルのコミットが必要であること（worktree 実行の前提）、および `.specdojo/exec-defaults.yaml` の `providers.claude.command_template` に `--settings` の指定が必要であること。"``; cause=document\]: ``scaffold 完了後の案内を「コミット」と「`providers.claude.command_template` への `—settings` 指定」の 2 点としているが、`src/shared/provider-scaffold.ts` は「コミット」「選んだ provider の `command_template` の定義」「`.specdojo/agent-members.yaml` への member の定義」の 3 点を出力する。``
- F004 \[minor/vp-arc-cross-document-consistency; line=711; anchor=``"配置規則は provider 名から機械的に決まります（`agents/` 配下 → `.<provider>/agents/`、`rules/` 配下 → `.<provider>/rules/`、`skills/` 配下 → `.<provider>/skills/`、`opencode.json` → リポジトリ直下の `opencode.json`、それ以外のファイル → `.specdojo/<provider>/`、`README.md` はコピーしません）。provider ごとの配布内容は次のとおりです。"``; cause=document\]: ``配置規則と配布内容の表に、Copilot の `.github/agents/specdojo-orchestrator.md` と Codex の `.specdojo/codex/orchestrator.md` がない。`src/shared/provider-scaffold.ts` と `templates/codex/orchestrator.md` から、どちらも配布されることが分かる。``
- F005 \[minor/vp-arc-conciseness; line=866; anchor=`"command_template: 'codex exec --ephemeral --sandbox workspace-write -c approval_policy=\"never\" -c sandbox_workspace_write.network_access=false --model {model} -c model_reasoning_effort=\"{effort}\"'"`; cause=document\]: ``codex の `command_template` と `command_params` を、「exec-defaults」の provider 設定例とほぼ同じ内容で再掲している。権限に関わるフラグの説明だけを残し、設定例は参照にできる。``
- F006 \[minor/vp-arc-conciseness; line=859; anchor=``"**claude** は `provider 設定の配布と scaffold` のとおり、pipeline のロール別 `--settings` でパス単位に制限します。executor・review executor・reporter は `git push` と全 `gh` を deny します。対話型オーケストレーターの npm script は専用の `settings.orchestrator.json` を読み込み、保護設定を含む編集を妨げず、`git push` と `gh` の書き込みだけを deny して読み取りを allow します。`--permission-mode bypassPermissions` は使わず、`.claude/settings.json` の `disableBypassPermissionsMode: \"disable\"` で起動自体を拒否します。"``; cause=document\]: `` `bypassPermissions` を使わず `disableBypassPermissionsMode` で拒否する説明と、`settings.orchestrator.json` の権限の説明が、「provider 設定の配布と scaffold」の説明の言い直しになっている。どちらか一方へまとめられる。 ``
- F007 \[minor/vp-arc-conciseness; line=667; anchor=`"| ファイル                                                              | 内容                                                                                                    |"`; cause=document\]: `evidence ファイルの一覧表が、[[specdojo:exec-operation-guide]] の「executor / reporter pipelineの実行と復旧」にある表と大部分で重複している。一方を正本にして参照にできる。`
- F008 \[minor/vp-arc-single-responsibility; line=962; anchor=``"agentと親検証の子プロセスを起動する際は、`gitEnvironment()`で`GIT_DIR`、`GIT_WORK_TREE`、`GIT_COMMON_DIR`、index・object・replace関連のrepository固有環境変数を除去します。除去対象は`src/shared/git-environment.ts`の`GIT_LOCAL_ENV_VARS`を正本とします。Vitestの全3設定も共通setupを使ってtest module読込前に同じ変数をworkerから除去するため、Git hook経由で`npm test`が起動されても、テストfixtureはcwdの一時repositoryを参照し、linked worktreeのgitdirや共有configを参照しません。"``; cause=document\]: `Vitest の共通 setup、AST 検査、テスト fixture の identity など、SpecDojo 本体の開発者向けの規約が運用者向けの設定ガイドに入っている。境界候補は「本体開発者向けの Git 環境隔離・テスト規約」で、開発者向け文書へ移して参照にできる。分けた場合は文書一覧への登録が要る。`
- F009 \[minor/vp-arc-single-responsibility; line=696; anchor=``"- result の `changed_files` のパスは evidence の `changes` から、execution の evidence、project register とその派生ビュー、当該 result という runner 管理記録を除いて runner が機械生成します。除外後の変更一覧だけを reporter へ渡し、edit の変更説明は evidence のパスと対にして受け取ります。runner はパスで突き合わせるため、説明の順序は問いません。説明が不足したパスには Git の変更メタデータ（追加・変更・削除・名前の変更、行数）を記録し、変更ファイルが多い場合（50 件超）はディレクトリごとに集約して記録します。evidence にないパスの説明は捨てます。`outcome` と `block_reason` は stage の状態・終了コード・保護機構が保存した理由・executor / 親 runner の検証から機械生成します。reporter の JSON Schema は文章項目と対応づけ用のパスだけを受け付け、いずれかの検証が failed または `not_run` なら、reporter の文章にかかわらず機械判定は blocked です。ただし、executor が `not_run` または `not_applicable` と記録したコマンドを、親 runner が同じリポジトリで同じコマンドとして実行し成功していれば、親 runner の結果を正として executor の報告を無視します。さらに、`npm run <name>` に対応する script がない、`npx <package>` の package が `dependencies` / `devDependencies` にない、検査の対象となる種類の変更ファイルがない、または SpecDojo サブコマンドの設定上の適用条件を満たさないことを runner が機械的に確定できる場合、その `not_run` は block せず、edit result の申し送りへ「適用外の検証（runner の判定）」として追記します。変更ファイル種別で判定する対応は共通規約の検査表を正本とし、`validate:schema:file` は `*.yaml` / `*.yml`、Prettier は `*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`、markdownlint は `*.md`、`validate:history-links`（`specdojo-docs-lint history-links` を含む）は履歴蓄積ファイル（`pjr-*.md`（`pjr-index.md` を除く）、または executor 自身が変更した `execution/runs/<origin>/<item>/<run>/` 配下の `plan.md`・`result.md` や旧来の `exec/plans/**/*.md`・`exec/results/**/*.md`）の変更がある場合だけ適用対象とします。変更範囲の判定では、runner が生成・更新する `exec/` 配下（`plans/`・`results/`・`evidence/`・`events/`・`.locks/`）を executor の変更ファイルから除外し、rename は変更前後の両方を見て、プロダクトリポジトリのコマンドはそのリポジトリの変更だけで判定します。`typecheck` など、この対応に含まれない検査の判定は変更しません。SpecDojo の起動形は `specdojo <subcommand>`、`npx specdojo <subcommand>`、ソース／配布済み CLI の直接起動を認識し、`catalog validate`（`npm run validate:catalog` および `tools/catalog-validate-if-configured.mjs` を含む）は対象 project の `catalog_path` で判定します。対象 project は、コマンドの `--project <id>`、run の対象 project（runner が execution path に一致する project を設定から特定したもの）、`current_project` の順に決めます。別の project が `catalog_path` を持っていても、run の対象 project に `catalog_path` がなければ適用外です。対象 project に `catalog_path` があっても、executor の変更（runner が書く `exec/` 配下などの runner 管理記録を除き、rename は変更前後の両方を見ます）が `docs/ja/projects/` 配下に及ばない run では、plan の共通規約の検証表と同じく適用外とし、executor の `not_applicable` も受理します。変更が及ぶ run では従来どおり適用対象です。また、`<repo>:<path>` を引数に含むコマンド、`--prefix <repo>` 付きのコマンド、または `$SPECDOJO_REPO_<NAME>` / `${SPECDOJO_REPO_<NAME>}` を含むコマンドは、対象 project が `repos` で宣言したそのプロダクトリポジトリの `package.json` で script と依存を判定します（`--prefix` はリポジトリ名か設定の `path` と一致するものを対象にします）。設定が読めない、対象 project を特定できない、または適用条件を未定義のサブコマンドは機械的な救済をせず、通常の `not_run` として扱います。executor の failed は親 runner の成功や適用外判定で打ち消しません。`npm run check` のように npm script を `&&` でつないだだけの合成コマンドを executor が `not_run` とした場合は、対象リポジトリの `package.json` の script を展開し、構成する各コマンドが同じリポジトリの親検証か executor 自身の検証で通っていれば満たされたものとして扱います。`npm test` は、`npm run test:unit` と `npm run test:integration` の両方が通っていれば満たされたものとします。構成するコマンドの script の中身と同じコマンドを executor が直接実行して通した場合も満たします（`tsx` の起動の書き方の違いはそろえて比べます）。任意のシェルを含む script は展開しません。理由付きの `not_applicable` は block の理由にせず、runner が edit result の申し送りへ「適用外の検証: `<コマンド>`（<理由>）」として機械的に追記します。ただし、理由がない場合、変更ファイル種別を含む適用条件を満たした `npm run <name>` の script が存在する場合、または同条件を満たした `npx <package>` の package が `dependencies` / `devDependencies` に存在する場合は誤申告として blocked にします。SpecDojo サブコマンドは package の有無だけでは反証せず、既知の適用条件を設定から判定します。適用条件が未定義なら理由付きの agent の申告に従います。`specdojo index build`（`npx specdojo index build`・`node --import tsx src/specdojo.ts index build` などの起動形を含みます）は runner が担う検証です。出力先の `.specdojo/doc-index.json` は agent が書き込めず、index は worktree の準備と統合の前に runner が再生成するため、executor への指示では実行も記録もしないよう伝えます。executor が `not_run` / `not_applicable` と記録しても block の理由にせず、`not_run` の場合は edit result の申し送りへ「runner が担う検証: `<コマンド>`（<理由>）」として追記します。runner の再生成が失敗した場合は worktree の準備で run が止まるか、runner の検証の失敗として block するため、満たしたものとは扱いません。executor の failed は救済せず、ほかの SpecDojo サブコマンドの `not_run` の扱いも変えません。executor の `requires_human` は block の理由にせず、runner が edit result の申し送りへ「人の確認が必要: `<コマンド>`（<要約>）」として機械的に追記します。項目は review へ進み、人が確認してから close します。"``; cause=document\]: `検証結果の機械判定（適用外・充足・申し送り）の仕様は、設定値の選択とは独立して更新・参照される。境界候補は「evidence と検証判定の仕様」で、分ける場合は [[specdojo:exec-operation-guide]] と [[specdojo:plan-result-lifecycle-guide]] からの参照も更新する。`
- F010 \[minor/vp-dev-implementation-readiness; line=897; anchor=`"copilot -p \"$(cat)\" --no-color --no-ask-user"`; cause=document\]: ``「有効化する際も次の構成を維持します」とする copilot の `command_template` に `—model auto` がない。「agent の名簿の 2 段構成と移行」の表は model の書き場所を `—model auto` とし、`templates/init-exec-defaults.yaml` にも入っているため、例をそのまま写すと model の自動選択の指定が落ちる。``
- F011 \[major/vp-dev-testability; line=993; anchor=`"## 9. 変更手順"`; cause=document\]: ``「変更手順」に、phase・`.specdojo/agent-members.yaml`・`.specdojo/exec-defaults.yaml` を変えた後の検証コマンド、期待結果、失敗時の対応が一つもない。確認方法は名簿移行の手順 5 の `—dry-run` だけにあり、通常の設定変更をした読み手は、何を実行して正しさを確かめるかを判断できない。``
- F012 \[major/vp-qe-done-criteria; line=993; anchor=`"## 9. 変更手順"`; cause=document\]: `完了条件 DC-001〜DC-004 がいずれも未充足である。章番号のない章（DC-001）、保護対象の除外などの実装との食い違い（DC-002）、検証まで終えられない「変更手順」（DC-003）、codex の設定例や evidence 表の重複（DC-004）を直す必要がある。`
- F013 \[major/vp-qe-omissions-consistency; line=163; anchor=``"自動選択で rate limit を検知したら、まず待機なしで次の優先順 agent に切り替えて再実行します（次候補は別アカウント/プロバイダ想定）。全候補が rate limit の場合のみ `rate_limit_policy.on_critical.retry` の wait+backoff で再パスを行い、`max_attempts` 回（初回パスを 1 回目として数える）まで繰り返します。phase の `agent` で指名した場合は候補がその1件に固定されるため、別 agent へは切り替えません。この再試行は critical / non-critical を問わず全タスクに適用します。"``; cause=document\]: ``phase の `agent` で指名した場合は「別 agent へは切り替えません」と断定しているが、「エージェントの定義」では、同じ by-name agent の rate limit に `—on-rate-limit fallback` を選ぶと指定した agent へ 1 回切り替わると説明している。指名時の挙動を誤読するため、既定の `stop` の場合に限るなどの条件が必要である。``
- F014 \[minor/vp-qe-omissions-consistency; line=999; anchor=`"## Antigravity（agy）provider"`; cause=document\]: `「Antigravity（agy）provider」の章に番号がなく、連番を必須とする [[specdojo:guide-authoring-standard]] の「見出しレベルと章番号の原則」に反する。`
- F015 \[minor/vp-qe-omissions-consistency; line=861; anchor=``"**codex** はパス単位の permission 機構を持たず、sandbox（`read-only` / `workspace-write` / `danger-full-access`）の粒度で制御します。review でも result の記入が必要なため `read-only` にはできず、edit / review とも `workspace-write` を使います。command template には次を明示します。"``; cause=document\]: ``codex の review は「result の記入が必要なため `read-only` にはできず」とし、copilot でも review agent に result を記入させるとしているが、「evidence とログの引き渡し方針」では result は runner が描画し reporter はファイルを書かない。従来の単一 agent フローに限る話なら、その条件を書く必要がある。``
- F016 \[major/vp-ux-readability; line=696; anchor=``"- result の `changed_files` のパスは evidence の `changes` から、execution の evidence、project register とその派生ビュー、当該 result という runner 管理記録を除いて runner が機械生成します。除外後の変更一覧だけを reporter へ渡し、edit の変更説明は evidence のパスと対にして受け取ります。runner はパスで突き合わせるため、説明の順序は問いません。説明が不足したパスには Git の変更メタデータ（追加・変更・削除・名前の変更、行数）を記録し、変更ファイルが多い場合（50 件超）はディレクトリごとに集約して記録します。evidence にないパスの説明は捨てます。`outcome` と `block_reason` は stage の状態・終了コード・保護機構が保存した理由・executor / 親 runner の検証から機械生成します。reporter の JSON Schema は文章項目と対応づけ用のパスだけを受け付け、いずれかの検証が failed または `not_run` なら、reporter の文章にかかわらず機械判定は blocked です。ただし、executor が `not_run` または `not_applicable` と記録したコマンドを、親 runner が同じリポジトリで同じコマンドとして実行し成功していれば、親 runner の結果を正として executor の報告を無視します。さらに、`npm run <name>` に対応する script がない、`npx <package>` の package が `dependencies` / `devDependencies` にない、検査の対象となる種類の変更ファイルがない、または SpecDojo サブコマンドの設定上の適用条件を満たさないことを runner が機械的に確定できる場合、その `not_run` は block せず、edit result の申し送りへ「適用外の検証（runner の判定）」として追記します。変更ファイル種別で判定する対応は共通規約の検査表を正本とし、`validate:schema:file` は `*.yaml` / `*.yml`、Prettier は `*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`、markdownlint は `*.md`、`validate:history-links`（`specdojo-docs-lint history-links` を含む）は履歴蓄積ファイル（`pjr-*.md`（`pjr-index.md` を除く）、または executor 自身が変更した `execution/runs/<origin>/<item>/<run>/` 配下の `plan.md`・`result.md` や旧来の `exec/plans/**/*.md`・`exec/results/**/*.md`）の変更がある場合だけ適用対象とします。変更範囲の判定では、runner が生成・更新する `exec/` 配下（`plans/`・`results/`・`evidence/`・`events/`・`.locks/`）を executor の変更ファイルから除外し、rename は変更前後の両方を見て、プロダクトリポジトリのコマンドはそのリポジトリの変更だけで判定します。`typecheck` など、この対応に含まれない検査の判定は変更しません。SpecDojo の起動形は `specdojo <subcommand>`、`npx specdojo <subcommand>`、ソース／配布済み CLI の直接起動を認識し、`catalog validate`（`npm run validate:catalog` および `tools/catalog-validate-if-configured.mjs` を含む）は対象 project の `catalog_path` で判定します。対象 project は、コマンドの `--project <id>`、run の対象 project（runner が execution path に一致する project を設定から特定したもの）、`current_project` の順に決めます。別の project が `catalog_path` を持っていても、run の対象 project に `catalog_path` がなければ適用外です。対象 project に `catalog_path` があっても、executor の変更（runner が書く `exec/` 配下などの runner 管理記録を除き、rename は変更前後の両方を見ます）が `docs/ja/projects/` 配下に及ばない run では、plan の共通規約の検証表と同じく適用外とし、executor の `not_applicable` も受理します。変更が及ぶ run では従来どおり適用対象です。また、`<repo>:<path>` を引数に含むコマンド、`--prefix <repo>` 付きのコマンド、または `$SPECDOJO_REPO_<NAME>` / `${SPECDOJO_REPO_<NAME>}` を含むコマンドは、対象 project が `repos` で宣言したそのプロダクトリポジトリの `package.json` で script と依存を判定します（`--prefix` はリポジトリ名か設定の `path` と一致するものを対象にします）。設定が読めない、対象 project を特定できない、または適用条件を未定義のサブコマンドは機械的な救済をせず、通常の `not_run` として扱います。executor の failed は親 runner の成功や適用外判定で打ち消しません。`npm run check` のように npm script を `&&` でつないだだけの合成コマンドを executor が `not_run` とした場合は、対象リポジトリの `package.json` の script を展開し、構成する各コマンドが同じリポジトリの親検証か executor 自身の検証で通っていれば満たされたものとして扱います。`npm test` は、`npm run test:unit` と `npm run test:integration` の両方が通っていれば満たされたものとします。構成するコマンドの script の中身と同じコマンドを executor が直接実行して通した場合も満たします（`tsx` の起動の書き方の違いはそろえて比べます）。任意のシェルを含む script は展開しません。理由付きの `not_applicable` は block の理由にせず、runner が edit result の申し送りへ「適用外の検証: `<コマンド>`（<理由>）」として機械的に追記します。ただし、理由がない場合、変更ファイル種別を含む適用条件を満たした `npm run <name>` の script が存在する場合、または同条件を満たした `npx <package>` の package が `dependencies` / `devDependencies` に存在する場合は誤申告として blocked にします。SpecDojo サブコマンドは package の有無だけでは反証せず、既知の適用条件を設定から判定します。適用条件が未定義なら理由付きの agent の申告に従います。`specdojo index build`（`npx specdojo index build`・`node --import tsx src/specdojo.ts index build` などの起動形を含みます）は runner が担う検証です。出力先の `.specdojo/doc-index.json` は agent が書き込めず、index は worktree の準備と統合の前に runner が再生成するため、executor への指示では実行も記録もしないよう伝えます。executor が `not_run` / `not_applicable` と記録しても block の理由にせず、`not_run` の場合は edit result の申し送りへ「runner が担う検証: `<コマンド>`（<理由>）」として追記します。runner の再生成が失敗した場合は worktree の準備で run が止まるか、runner の検証の失敗として block するため、満たしたものとは扱いません。executor の failed は救済せず、ほかの SpecDojo サブコマンドの `not_run` の扱いも変えません。executor の `requires_human` は block の理由にせず、runner が edit result の申し送りへ「人の確認が必要: `<コマンド>`（<要約>）」として機械的に追記します。項目は review へ進み、人が確認してから close します。"``; cause=document\]: ``1 つの箇条書きに、変更一覧の生成、機械判定、適用外の条件、対象 project の決定順、合成コマンドの展開、`index build` の例外、`requires_human` の扱いが数千字で続く。どの条件で block になるかという主要な判断点を読み取れないため、状態と条件ごとの表や小見出しに分ける必要がある。``
- F017 \[minor/vp-ux-readability; line=333; anchor=``"`typecheck`（`npm run typecheck`）は Vitest と異なり型検査を行うため、executor が残した TypeScript の型エラーを検出します。Vitest は型検査を行わないため、`typecheck` を親検証に含めないと型エラーは test-unit を通過して統合時の pre-commit hook で初めて失敗するため、既定では `test-unit` の前に置いて早めに止めます（PJR-W66B）。"``; cause=document\]: `「Vitest は型検査を行わないため、…初めて失敗するため、既定では」と理由の接続が重なり、因果関係を追いにくい。文を分ける必要がある。`
- F018 \[major/vp-ux-user-flow; line=295; anchor=`"### 5.1. register の難易度別振り分け"`; cause=document\]: ``「register の難易度別振り分け」の節に、`connection_error_detection`、親検証の ID と `paths`、`commit_hook_skips`、`run.*`、`providers.*`、`agent_timeout_seconds` まで入っている。見出しから並列数・時間上限・親検証の説明を見つけられないため、`pipeline`・`run`・`providers` などの単位で小見出しに分ける必要がある。``
- F019 \[minor/vp-ux-user-flow; line=23; anchor=``"| agentを1件動かす                       | `設定ファイルの分担`、`phase の実行要件`、`エージェントの定義`、`provider 設定の配布と scaffold` |"``; cause=document\]: ``「agentを1件動かす」の行に、起動に必要な `providers.＜provider＞.command_template` を説明する「exec-defaults」の章が含まれていない。``
- F020 \[minor/vp-ux-language-consistency; line=415; anchor=``"`pipeline.commit_hook_skips` は、runner の統合の commit で流し直さない Git hook（lefthook のコマンド名）を宣言します。`covered_by` に並べた親の検証がその run ですべて `passed` のときだけ、commit を `LEFTHOOK_EXCLUDE` 付きで実行します。`not_applicable` や失敗した検証は代わりにならないため、その場合は hook を流します。人が手で commit するときの hook は変わりません。"``; cause=document\]: `同じ対象を「親検証」「親の検証」「親 runner の検証」「runner 検証」と書き分けており、別の検証と読まれ得る。「agent」と「エージェント」も混在しているため、用語をそろえる必要がある。`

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
