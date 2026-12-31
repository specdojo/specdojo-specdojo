---
specdojo:
  id: prj-0001:xep-t-full-docs-c922-20261231t204101z-69af4384
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-C922
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-execution-security.md
---

# Edit Plan: T-FULL-DOCS-C922

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（実行の守り）
- `depends_on`:
  - [[sysd-agent-settings]]
  - [[nfr-security-safety]]
  - [[sf-execution-guard]]
- `based_on`（対象成果物の frontmatter）: [[nfr-security-safety]]、[[sf-execution-guard]]、[[sysd-agent-settings]]
- 個票の `入力`: なし
- `overview`: agent の実行の守りの仕組みと理由、脅威・要件・守り・テスト・コードの対応、残る弱点を定義する
- `path`: `cli:docs/ja/product/040-system-design/sysd-execution-security.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-C922/20261231T204101Z-69af4384/result.md`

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

- F001 \[minor/vp-po-decision-readiness; line=355; anchor=``"| 親検証による、agent の書いたコードの実行            | `nfr-sec-004`          | 例外 `nfr-sec-ex-001` の代替統制。隔離しての実行の設計で扱う                                                                                                      |"``; cause=document\]: ``未対応の `nfr-sec-004` について、例外の期限と判断の予定（要件の「例外運用」または PJR-MTKX）への参照がなく、PO が本書から保留中の判断とその時期をたどれません。``
- F002 \[minor/vp-po-publication-accountability; line=280; anchor=``"- 検知できない変更: agentがほかのworktreeの中で行ったcommitやreset、reflogのメッセージを右の列の形に装った移動、branch・tagの作成、branchの削除、ほかのbranchから積まれたstashの取り出しと削除、reflogを残さないrepository（bare repositoryなど）でのbranchの移動、detached HEADのagent worktreeから積んだstash、`credential.helper`の上の形どうしの書き換え（`/tmp`の別のUUIDのスクリプトへの向け直しを含む）、lefthookの実行ファイルのパスを、agentのworktreeの外にある同じ中身の写しへ向け直す変更（比較の後に写しが差し替わっても検知しない）。agentがstageした内容、`gh-resolved`の書き換え、`core.attributesFile`・`core.excludesFile`が指すファイルの中身も検知しません。remote追跡の参照・`refs/replace`・notes・system configは比べません。"``; cause=document\]: `検知できない回り込みの経路を向け直し先まで具体的に列挙しており、「残る弱点」の「種類と対策だけを示し、個別の経路は非公開の報告で扱う」という公開方針と食い違います。`
- F003 \[minor/vp-arc-cross-document-consistency; line=152; anchor=``"- `node_modules/**`。起動前後で内容を比較するのは、親検証と hook が起動する `node_modules/specdojo`・`node_modules/@specdojo`・`node_modules/.bin` と、agent の起動の前に、作業ツリーの直下の `package.json` が依存（`dependencies`・`devDependencies`・`optionalDependencies`・`peerDependencies`）に挙げていた package です。依存が持つ依存、入れ子の `package.json` の依存、`node_modules/.cache` などの cache は比べないため、そこにある plugin の差し替えは検知しません。リンクで入れた package は、リンクの指す先だけを比べます"``; cause=document\]: `` `sysd-cross-cutting-policy` の `scp-SEC-002` の Enforcement は比較対象を `specdojo`・`@specdojo/*`・`.bin` だけとしていますが、本書は直下の `package.json` が依存に挙げる package も比較するとしており、どちらかの更新が必要です。 ``
- F004 \[major/vp-arc-conciseness; line=113; anchor=``"`workspace-write` は worktree 全域に書き込めるため、codex では「review agent が成果物を書き換える」「edit agent が `.github/` などタスク外ファイルを書き換える」ことを provider 側で防げません。この経路は runner の commit の範囲の検査で扱います。commit 対象は、schedule 由来の edit と、すべての review では mode 別の許可リスト方式とします。登録簿由来（`origin: register`）の edit は許可リストを使わず、`targets` を宣言していても除外リスト方式で commit します。`targets` 外の変更だけを理由には止まらないため、範囲は個票の確認と review で確かめてください。"``; cause=document\]: ``登録簿の edit が除外リスト方式で `targets` 外だけでは止まらないという同じ判断を、この段落、直後の表、`G-11` の行、「残る弱点」で言い直しているため、1か所にまとめて他は参照にしてください。``
- F005 \[minor/vp-arc-conciseness; line=139; anchor=``"- この許可リストは SpecDojo が行う commit に効き、agent 自身の commit は `G-08` の比較でも止めます。配布する設定でも **agent 自身に `git commit` を許可しないこと**を全 provider 共通の前提にします。claude は settings の allow に `git add` / `git commit` を含めません（`-p` 実行では未許可ツールは自動拒否されます）、codex は共有 `.git` が worktree 外にあるため sandbox が書き込みを遮断します、opencode は `bash` の許可リストで塞ぎます。"``; cause=document\]: ``agent に `git commit` を許可しないことと provider ごとの設定方法は、横断ルールと agent 設定の子設計の内容の再掲なので、参照に置き換えられます。``
- F006 \[minor/vp-arc-conciseness; line=204; anchor=``"executor / reporter pipelineのexecutor promptは、commitとrepository設定を親runnerが所有することを明記し、`git commit`およびlocal / global / system configの変更（`user.name` / `user.email`を含む）を禁止します。fixture commitに使うテスト用identityはVitest workerと子プロセスの環境変数だけへ注入し、fixtureを含むrepositoryのlocal configへは書き込みません。"``; cause=document\]: ``executor prompt の commit と設定変更の禁止は `scp-GIT-004` の再掲で、本書冒頭の「本書へ写さない」とも合わないため、参照にしてください。``
- F007 \[minor/vp-arc-conciseness; line=221; anchor=``"`git-dir`は、ほかのフィールドと保護対象の設定の比較より先に、Gitを起動せずファイルだけを読んで確かめます。`.git`を別の置き場へ向け直すと、その後に流すGitが、その置き場の設定（`core.fsmonitor`など）のコマンドを実行するためです。プロダクトのworktreeも同じに確かめます。変化があれば、runはそのworktreeでGitを流しません。global configと共有のlocal configも続けて比べ、見つけたフィールドをすべて示します。このとき流すGitには、agentの起動前に記録したGitディレクトリを使わせ、書き換えられた`.git`は読ませません。申し送りにはファイルから読んだ前後だけを記録します（`config.worktree`の中身は出しません）。再開・commit・merge・cleanupなど後のコマンドも、task worktreeを探す時点で、`.git`が元のrepositoryの`worktrees/`の直下を指し、共有ディレクトリが同じであることを確かめ、違えばGitを流す前に`worktree-git-pointer:`で止まります。worktreeの置き場を主の作業ツリーの中にしていて、worktreeの`.git`が消えた場合も、Gitが主のrepositoryを対象に動くため同じに止まります。in-placeの実行には、後のコマンドでのこの確かめがありません。"``; cause=document\]: ``後のコマンドでの `.git` の確認は「全体構成・主要フロー」と `G-14` の行で述べた内容の言い直しで、固有の細目だけに絞れます。``
- F008 \[minor/vp-arc-conciseness; line=241; anchor=``"変化を見つけたrunの親のプロセスと、並行のrun・別に流した登録簿のコマンド・人の操作には引き継がれず、変わった設定のままGitを流します。並行のrunは、自分のagentが終わったときの同じ比較か、次の段落の比べ直しで止まります。worktreeで流すjobの親のプロセスは、子の終了後に自分で同じ比較をして止まります。親はresultを持たないため、止めた理由は標準エラーと、worktreeにあるjob runの記録（`job-run.json`の最後の試行の`reason`）に残します。commitの前と統合の前の比べ直しで止まったときも同じです。`exec queue`・routine・watchのように、runを順に起動する側は比べないため、続く段がある場合は先に止めてください。`global-config`で止まった後は`~/.gitconfig`と`$XDG_CONFIG_HOME/git/config`の両方（`GIT_CONFIG_GLOBAL`を指定していればそのファイル）をエディタで開き、`local-config`・`info`で止まった後は`.git/config`と`.git/info/attributes`で、意図しない設定を確かめて除くまで、ほかのrunと登録簿のコマンドも含めてGitを流さないでください。"``; cause=document\]: `親や並行の run に引き継がれないという説明の再掲と、設定ファイルを開いて直す復旧手順が長く、仕様の「再開」と exec運用ガイドへの参照に置き換えられます。`
- F009 \[minor/vp-arc-conciseness; line=264; anchor=``"もう1つは`.env`です。repositoryの直下の`.env`はignore済みで、変更の一覧にも保護対象にも出ません。SpecDojoは、どのコマンドでも`.env`を環境変数へ取り込みません。そのため、agentが作業ツリーに書いた`.env`の値を、後で起動するagent・親検証・hookへ渡すこともありません。APIの鍵や`SPECDOJO_`で始まる設定は、`specdojo`を起動する側の環境変数に設定します。0.22.2までは`.env`を取り込んでいたため、これらの名前が残っていると`specdojo doctor`が名前だけを示して案内します。"``; cause=document\]: `` `.env` を取り込まないことは `G-02` の行と重なり、0.22.2 までの経緯と `doctor` の案内は設計判断に要らないため削れます。 ``
- F010 \[minor/vp-arc-conciseness; line=339; anchor=``"| commit と統合の直前の比べ直し（`G-13`）が無い                                 | 実装で直す。例外 `nfr-sec-ex-002` を閉じる                                                                                        | 実装済み（[[prj-0001:pjr-wnf1-recheck-git-config-before-commit\\|PJR-WNF1]]）                                  |"``; cause=document\]: `解決済みの食い違いと決定の表は PJR-KBH3 の内容の再掲で、適用範囲などの残る制約を除けば参照にまとめられます。`
- F011 \[major/vp-arc-conciseness; line=1; anchor=`"# 実行の守りの設計"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-head-office-product-lookup-sample）の 7.36 倍（39,154 字、sample は 5,323 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F012 \[minor/vp-arc-single-responsibility; line=200; anchor=``"Vitestの共通setupは、シェルから継承した`SPECDOJO_PROJECT`も除去します。これにより、オーケストレーターの対象projectがテストfixtureの設定に存在しなくても、unit・integrationのworkerとその子プロセスはfixture側の設定からprojectを解決できます。project選択を検証するテスト自身がsetupの後に設定する`SPECDOJO_PROJECT`は有効です。"``; cause=document\]: ``Vitest の共通 setup が `SPECDOJO_PROJECT` を除去する話は、テスト fixture の project 解決の設計で、agent の実行の守りに寄与しないため、テスト設計側へ移すことを検討してください。``
- F013 \[minor/vp-dev-testability; line=369; anchor=`"## 10. 検証観点・関連文書"`; cause=document\]: ``制約ごとの確認方法の表に、`G-01`（名簿の値の検証）と `G-07`（review の読み取り専用）の行がなく、これらを変えた後の確認対象と期待結果がこの表から分かりません。``
- F014 \[minor/vp-qe-verifiability; line=371; anchor=``"制約ごとの確認方法は次のとおりとする。テストは `npm run test:unit` と `npm run test:integration` で該当のケースが成功することを期待結果とする。受入の観点（`V-01`〜`V-13`）は仕様の「検証・受入観点」を正本とする。"``; cause=document\]: `「該当のケース」がどのケースかを本書の表からは特定できず（ファイル名のみ）、制約に対応するケースが欠けていても pass と判定できてしまいます。`
- F015 \[minor/vp-qe-omissions-consistency; line=287; anchor=``"ただし block は agent の記入を待たずに成立するため、記入を agent の遵守だけに委ねると申し送りが `_TODO_` のまま残ります。そのため `src/exec/protection-handoff.ts` が、block した時点で機構側から result の申し送り節へ次を自動記録します（`agent-config-write` / `agent-git-state-write` の双方が対象です）。"``; cause=document\]: ``申し送りの自動記録の対象を2機構としていますが、仕様の「止めたときの表示と記録」では `review-product-write`・`commit-scope`・`ready-promotion` も記録するため、この節だけでは記録の設計が欠けて読めます。``
- F016 \[minor/vp-ux-readability; line=241; anchor=``"変化を見つけたrunの親のプロセスと、並行のrun・別に流した登録簿のコマンド・人の操作には引き継がれず、変わった設定のままGitを流します。並行のrunは、自分のagentが終わったときの同じ比較か、次の段落の比べ直しで止まります。worktreeで流すjobの親のプロセスは、子の終了後に自分で同じ比較をして止まります。親はresultを持たないため、止めた理由は標準エラーと、worktreeにあるjob runの記録（`job-run.json`の最後の試行の`reason`）に残します。commitの前と統合の前の比べ直しで止まったときも同じです。`exec queue`・routine・watchのように、runを順に起動する側は比べないため、続く段がある場合は先に止めてください。`global-config`で止まった後は`~/.gitconfig`と`$XDG_CONFIG_HOME/git/config`の両方（`GIT_CONFIG_GLOBAL`を指定していればそのファイル）をエディタで開き、`local-config`・`info`で止まった後は`.git/config`と`.git/info/attributes`で、意図しない設定を確かめて除くまで、ほかのrunと登録簿のコマンドも含めてGitを流さないでください。"``; cause=document\]: `1段落に、引き継ぎの範囲、並行 run、job の親の記録、queue の扱い、復旧手順が詰め込まれていて、判断点を追いにくいため分けてください。`
- F017 \[minor/vp-ux-user-flow; line=196; anchor=`"### 5.3. Git の環境と状態の比較の細目"`; cause=document\]: ``この節には環境の隔離、状態の比較表、Git を流さない状態、比べ直し、`.env`、lefthook、残る範囲が小見出しなしで並び、目次から目的の内容に到達できません。``
- F018 \[minor/vp-ux-language-consistency; line=113; anchor=``"`workspace-write` は worktree 全域に書き込めるため、codex では「review agent が成果物を書き換える」「edit agent が `.github/` などタスク外ファイルを書き換える」ことを provider 側で防げません。この経路は runner の commit の範囲の検査で扱います。commit 対象は、schedule 由来の edit と、すべての review では mode 別の許可リスト方式とします。登録簿由来（`origin: register`）の edit は許可リストを使わず、`targets` を宣言していても除外リスト方式で commit します。`targets` 外の変更だけを理由には止まらないため、範囲は個票の確認と review で確かめてください。"``; cause=document\]: `1〜4章と6章以降は「である」調ですが、5.1〜5.5 の本文は「です・ます」調で、和欧文間の空白の有無も混在しているため、統一してください。`
- F019 \[minor/vp-ops-release-readiness; line=20; anchor=``"照合した実装は、0.23.0 に向けた `cli` のブランチ（2026-12-29）である。テストは、ファイルとケース名を読んで対応を取った。合否は親検証と受入条件で判定し、本書の対応表は実施済み・合格済みを表さない。"``; cause=document\]: `照合した実装が「0.23.0 に向けたブランチ」と日付だけで、ブランチ名や commit がなく、公開前に対応表がどの版で有効かを確かめられません。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/agent-protected-config.ts`（implementation）: 保護された設定の起動前後の比較
- `cli:src/exec/agent-git-state.ts`（implementation）: Git の状態と設定の起動前後の比較
- `cli:src/exec/parent-validation.ts`（implementation）: 親検証で実行するコマンドの許可リスト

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
