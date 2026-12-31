---
specdojo:
  id: prj-0001:xep-t-full-docs-zfkc-20261231t225318z-f7b76f72
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-ZFKC
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md
---

# Edit Plan: T-FULL-DOCS-ZFKC

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（対話型オーケストレーターエージェント設定）
- `depends_on`:
  - [[sysd-agent-settings]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 人との対話からSpecDojoコマンドを提案し、承認後に実行するオーケストレーターの責務・権限・起動構成を定義する
- `path`: `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-ZFKC/20261231T225318Z-f7b76f72/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **ARC（Architect）**
- 責務: rulebook、recipe、sample、template、成果物カタログの構造整合と技術制約を整理する。

このロールが重視するレビュー観点:

- 文書構造・配置・命名: frontmatter、ID、ファイル名、配置、見出し、リンクがプロジェクトの文書体系と整合しているか。
- 成果物間整合: 成果物について、成果物カタログ、Schedule、RACI、組織定義、メンバー定義、生成物と矛盾していないか。不整合の finding は突き合わせ先の文書 ID またはパスと、双方の相反する記述を特定する。rulebook、recipe、sample、template の内部・相互・適用先との整合は vp-qe-kata-conformance で判定し、この観点では扱わない。
- 技術前提・制約の明確性: 技術的な前提、制約、外部依存、構成判断が必要な範囲で明示されているか。
- 冗長性・簡潔性: 各節が固有の判断または手順に寄与し、同じ主張の繰り返し、表と本文の二重の説明、図をなぞる文、目的に要らない背景、正本の再掲がないか。共通の正本（ドキュメントメタ情報標準など）にある運用の記述（役割・status と承認・改訂と廃止・文書の品質の検査など）の再掲と、同じ判断を複数の章で言い直すことは冗長として扱う。判断に要る背景・制約・例外・完了条件が残されていれば下限を満たしているとする。長さだけでは減点しない。削る・まとめる・参照に置き換えることで判断情報を失わない箇所を具体的に特定できる場合は minor とし、その量が多い場合（同じ判断を 3 か所以上で言い直す、正本の再掲が章の大半を占めるなど、削れる量が本文の約 2 割以上）は major とする。grade plan に大きさの指標の上限超過が示された文書では、削れる箇所を行番号つきの finding で示す。上限を超えても、超えた分が判断に要る背景・制約・例外・完了条件で削れる箇所がなければ finding を付けない（指標の finding は note に下がり減点しない）。
- 文書責務の単一性: 文書の中心主題と責務境界が一つに定まり、各章がその責務に直接寄与しているか。独立して参照・更新できる主題が複数あり、対象読者・利用時点が異なる、または別々の sample・recipe・template に対応する場合は分割を検討する。分量や対応する型の数だけでは不備としない。同一主張の反復や正本の過剰な再掲は vp-arc-conciseness で判定し、この観点では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/sysd-head-office-product-lookup-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-pm-dependency-risk; line=81; anchor=``"- **OpenCode**: `permission.bash` を許可リスト方式とし、読み取り系 `specdojo`（`--help` / `project list` / `exec status` / `where exec` / `exec validate` / `* --help` / `* --dry-run`）は `allow`、その他の `specdojo *` は `ask` とする。`guarded-push` は `ask`、送信できない `push-range` は `npx specdojo` の形も `allow` とする。`.env` / `secrets/` の読み取りは `deny` する。規則はコマンドの文字列で照合するため、SSOT が提示する `npx specdojo` の形は `guarded-push` と `push-range` を除いてどの規則にも合わず、既定の `deny` で止まる（未充足の制約）。定義に `npx specdojo` の規則を足すまでは、`npm run orch:opencode` など `node_modules/.bin` が `PATH` に入る起動で `specdojo` の形を使う。また OpenCode は最後に合った規則を使うため、今の並び（`specdojo *` の `ask` が読み取り系の `allow` より後）では、読み取り系にも確認が出うる。"``; cause=document\]: ``OpenCode の `npx specdojo` の規則の不足を「未充足の制約」と記すが、対応を追う登録簿項目への参照がなく、後続の作業や解消の時期を追えない。``
- F002 \[minor/vp-arc-cross-document-consistency; line=69; anchor=``"| OpenCode / Qwen    | `.opencode/agents/qwen-orchestrator.md`    | frontmatter に `mode: primary` と `permission`、本文は SSOT と同一    |"``; cause=document\]: ``OpenCode の設定ファイルに `qwen-orchestrator.md` と `gemma-orchestrator.md` だけを挙げるが、`sysd-opencode-agent-settings` は対話型が `.opencode/agents/specdojo-orchestrator.md` を使うと定め、本書の起動方法も `—agent specdojo-orchestrator` を指定しており、配布される定義が構成表から抜けている。``
- F003 \[minor/vp-arc-conciseness; line=84; anchor=`"共通の禁止事項は次のとおりとする。"`; cause=document\]: `共通の禁止事項の 4 項目は、設計方針の「提案 → 承認 → 実行」と「安全既定」、責務分担表の責務外とほぼ同じ内容の言い直しであり、設計方針への参照に置き換えても判断情報を失わない。`
- F004 \[major/vp-arc-conciseness; line=73; anchor=`"各ラッパーの本文は SSOT とバイト単位で一致させる。個別 CLI の認証・provider・モデル選択・非対話起動の詳細は共通設定の各子設計に従う。"`; cause=document\]: `個別 CLI の認証・provider・非対話起動の詳細を子設計に従うとする文が、設計方針・設定ファイル構成・起動方法で繰り返されており、1 か所にまとめられる。`
- F005 \[minor/vp-arc-conciseness; line=137; anchor=``"Antigravity は `orchestrator launch --provider antigravity` が宣言済みルートの権限をセッション内に生成する。`references` は読み取り専用とし、user-level 設定は変更しない。詳細は [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]] に従う。"``; cause=document\]: ``「保守」末尾の Antigravity の段落は、宣言済みルートの権限を起動時に生成すること、`references` を読み取り専用とすること、永続設定を変えないことを述べるが、「起動方法」の入口と agy の段落に同じ内容がある。子設計へのリンクだけを「起動方法」へ移せば、段落を削っても判断情報を失わない。``
- F006 \[minor/vp-arc-conciseness; line=13; anchor=``"- 利用者が方針を任せた範囲の操作（起票、`exec run` と再開、完了条件を確かめた項目の close、手元での取り込み、小さな直しの feature ブランチでの commit）。続けて行い、まとめて報告する。"``; cause=document\]: `承認を省く操作の範囲を「正本は SSOT の指示本文」としながら、続く箇条書きで SSOT の「承認の聞き方」の内容を再掲している。承認判断に要る要点と SSOT への参照に縮めても判断情報を失わない。`
- F007 \[minor/vp-arc-conciseness; line=1; anchor=`"# SpecDojo オーケストレーターエージェント設定"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-head-office-product-lookup-sample）の 1.8 倍（9,560 字、sample は 5,323 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F008 \[minor/vp-dev-implementation-readiness; line=120; anchor=``"- `orch:opus:attach`・`orch:sonnet:attach` は `specdojo orchestrator attach` を、ほかは `specdojo orchestrator launch` を入口とする。"``; cause=document\]: `` `orch:opus:attach` の入口が `orchestrator attach` であることしか示されず、`launch` と異なる動作（利用上限の後の再開の合図、登録簿の通知）と、その仕様の参照先がない。 ``
- F009 \[minor/vp-dev-change-impact; line=135; anchor=`"- モデル・権限・provider の変更は本文ではなく各ラッパーの frontmatter / TOML 側で行い、共通設定の各子設計と整合させる。"`; cause=document\]: ``権限の変更先を各ラッパーの frontmatter / TOML とするが、120行では対話起動する Codex の承認・sandbox は Codex の設定に従うとしており、`sysd-codex-agent-settings` の第6章も共有設定を `.codex/config.toml` と定めている。Codex の権限変更では有効な設定と起動時の上書きを確認するよう例外を示さないと、起動に反映されない agent 定義だけを変更しうる。``
- F010 \[minor/vp-dev-testability; line=144; anchor=``"| 起動と権限        | `tests/src/orchestrator/launch.test.ts`。宣言済みルートだけを書き込み可能にし、`references` は読み取り専用にする            |"``; cause=document\]: ``検証先として `tests/` の各ファイルと期待結果は示されているが、それを流すコマンド（`npm run test:unit` / `npm run test:integration`）と、どのファイルがどちらに属するかが示されていない。OpenCode の権限規則の確認先は手動手順で補われたため、残る不足はこの点に限る。``
- F011 \[minor/vp-qe-verifiability; line=154; anchor=``"- Codex: 定義の `approval_policy` が `on-request`、`sandbox_mode` が `workspace-write` で、sandbox の外への操作で確認が出る。"``; cause=document\]: ``Codex の合格条件は「定義の `approval_policy`」と `sandbox_mode` の値を見るが、本書の起動方法では Codex は agent の定義を選ばずに指示本文を初期プロンプトで渡し、承認・sandbox は Codex の設定（本体では `.codex/config.toml`）に従うとしている。定義の値が正しくても実際の起動に効くとは限らないため、確認対象を起動時に有効な設定とする必要がある。``
- F012 \[minor/vp-qe-omissions-consistency; line=40; anchor=`"## 3. 実行フロー"`; cause=document\]: `失敗の確認と再開は運用ガイドへの参照で補われたため重大度を下げるが、実行フローにコマンド失敗・権限拒否・承認の取消しで止まる分岐がなく、設計としての失敗境界を読み取れない。`
- F013 \[minor/vp-qe-omissions-consistency; line=157; anchor=`"承認の取り方、失敗した操作の確認、再開は [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] と [[specdojo:exec-operation-guide|exec運用ガイド]]、全体の所在は [[sysd-index|システム設計索引]] を参照する。"`; cause=document\]: ``関連文書に `sysd-cross-cutting-policy` への参照がなく、秘密情報や agent の権限の禁止を Rule ID（`scp-SEC-001`、`scp-CFG-002` など）で参照していないため、rulebook の記述ガイドを満たさない。``
- F014 \[minor/vp-ux-readability; line=81; anchor=``"- **OpenCode**: `permission.bash` を許可リスト方式とし、読み取り系 `specdojo`（`--help` / `project list` / `exec status` / `where exec` / `exec validate` / `* --help` / `* --dry-run`）は `allow`、その他の `specdojo *` は `ask` とする。`guarded-push` は `ask`、送信できない `push-range` は `npx specdojo` の形も `allow` とする。`.env` / `secrets/` の読み取りは `deny` する。規則はコマンドの文字列で照合するため、SSOT が提示する `npx specdojo` の形は `guarded-push` と `push-range` を除いてどの規則にも合わず、既定の `deny` で止まる（未充足の制約）。定義に `npx specdojo` の規則を足すまでは、`npm run orch:opencode` など `node_modules/.bin` が `PATH` に入る起動で `specdojo` の形を使う。また OpenCode は最後に合った規則を使うため、今の並び（`specdojo *` の `ask` が読み取り系の `allow` より後）では、読み取り系にも確認が出うる。"``; cause=document\]: ``OpenCode の箇条書き 1 項目に、許可の規則、秘密の読み取り拒否、`npx specdojo` が拒否される制約、回避策、規則の並びの問題が詰め込まれ、設計の内容と現状の制約を区別して読み取りにくい。``
- F015 \[minor/vp-ux-user-flow; line=93; anchor=``"`specdojo-orchestrator` は各 CLI の agent 選択機構で起動する。設定ファイルの配置は `設定ファイル構成` のとおりで、非対話起動の具体的なフラグは共通設定の各子設計（[Claude Code エージェント設定](sysd-claude-agent-settings.md) / [Codex エージェント設定](sysd-codex-agent-settings.md) / [GitHub Copilot エージェント設定](sysd-github-copilot-agent-settings.md) / [OpenCode エージェント設定（Ollama）](sysd-opencode-agent-settings.md)）に従う。edit / review agent と異なり、本エージェントは対話セッションで使うことを主用途とする。"``; cause=document\]: `起動方法の子設計の一覧に Antigravity がなく、その権限と子設計へのリンクは「保守」の末尾に置かれているため、agy の利用者が起動の章から必要な設計へ直接進めない。`
- F016 \[minor/vp-ops-operability; line=126; anchor=``"- `open-agent-worktree.sh` はブランチ `worktree/<name>` と配置 `../worktrees/<name>` を対応させ、未作成なら `git worktree add` で作成し、既存の場合は実際のブランチとの一致を検証してから、その worktree 内で agent を起動する。"``; cause=document\]: `失敗後の確認と再開は運用ガイドへの参照で補われたため重大度を下げるが、既存 worktree のブランチが一致しない場合に起動せず終了することと、その後の復旧の方法または参照先が書かれていない。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `.claude/agents/specdojo-orchestrator.md`（implementation）: 対話型オーケストレーターの責務・承認フロー
- `.codex/agents/specdojo-orchestrator.toml`（implementation）: Codexでのオーケストレーター起動構成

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

owner として達成する狙い:

- 技術的制約・依存関係が識別できること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 設計トピックの採用理由・制約が業務要件と整合していること
- [PO] 設計方針を承認できること
- [QE] テスト設計・検証観点の参照として使えること
- [DEV] 実装の基礎として参照できること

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
