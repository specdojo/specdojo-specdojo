---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-mr6e-20261217t032609z-964514ba
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-MR6E
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/project-move-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-MR6E

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: プロジェクト移行ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:specdojo-overview-guide]]、[[specdojo:specdojo-config-reference]]、[[specdojo:branch-workflow-guide]]、[[specdojo:id-and-file-naming-standard]]
- 個票の `入力`: なし
- `overview`: プロジェクトを別のリポジトリへ移す手順を示す
- `path`: `cli:docs/ja/specdojo/guides/project-move-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-MR6E/20261217T032609Z-964514ba/result.md`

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

- F001 \[minor/vp-arc-cross-document-consistency; line=67; anchor=``"- 対象 project で `sync.enabled`（または `register_sync.enabled`）が有効な場合、専用ブランチ（`project/prj-0002/sync/register`・`project/prj-0002/sync/exec-events`、`register_sync` では `project/prj-0002/register`）が取り込み済みであること。`--check` はこのブランチを点検しないため、手で行います。詳細は「2.1.1. 専用ブランチの取り込み」を参照してください。"``; cause=document\]: ``取り込む専用ブランチを register と exec-events の 2 本としているが、specdojo:command-reference の routine の節は「`register branch-merge` は報告ブランチを取り込みます」とし、実装（src/shared/register-branch.ts）も `project/＜project-id＞/sync/routine-reports` を 3 本目の対象にしている。日次報告のブランチを列挙と確認対象に加える必要がある。``
- F002 \[minor/vp-arc-technical-constraints; line=361; anchor=``"- 元リポジトリから `docs/ja/projects/prj-0002` の削除が完了していること。"``; cause=document\]: ``手順5は `packages/docs-site`・`sidebar-config.ts`・`npm run docs:build`・`npm run docs:dev` を元リポジトリが持つ前提だが、これらは SpecDojo 本体に固有の構成で、前提に書かれていない。文書サイトを持たないリポジトリや構成が違うリポジトリでは実行できないため、適用条件と、該当しない場合に読み飛ばせることを前提に示す必要がある。``
- F003 \[minor/vp-arc-conciseness; line=203; anchor=``"> 削除の前に、元リポジトリで `npx specdojo project move prj-0002 --check` を再実行し、`needs-cleanup` が無いことを確認します。この点検はファイル・Git の refs・登録簿を書き換えません。移すこと自体は自動化されていないため、移す操作は本ガイドの手順で行います。専用ブランチは点検の対象外なので、手順 1 の「専用ブランチの取り込み」を終えていることを別に確認します。"``; cause=document\]: `` `project move —check` の再実行の注記が、書き換えをしないこと・移行が自動化されていないこと（command-reference に記載済み）と、専用ブランチが点検の対象外であること（手順1の前提に記載済み）を言い直している。再実行の指示と参照だけに縮められる。 ``
- F004 \[minor/vp-arc-conciseness; line=391; anchor=``"- `npm run docs:build` がエラー終了せず正常に完了することを確認します。"``; cause=document\]: `` `npm run docs:build` の成功確認が「文書サイトを検証する」と「確かめ方」の 2 か所にあり、同じ確認の繰り返しになっている。片方にまとめられる。 ``
- F005 \[major/vp-dev-implementation-readiness; line=243; anchor=``"元リポジトリから、`agent_members_path`（既定 `.specdojo/agent-members.yaml`）、`run.exec_defaults` のファイル、Markdown の検査設定を写します。project 配下の人間の名簿は手順 1 に含まれます。agent の別名と owner の解決を確認し、`repos[].path`・`run.*` のリポジトリルート基準のパス、統合先ブランチ、provider のコマンド、親検証の npm scripts を新しい配置へ合わせます。元の設定をそのまま使って存在しない検査やパスを指さないようにしてください。"``; cause=document\]: ``写すファイルの一覧が agent の名簿・exec-defaults・Markdown の検査設定だけで、provider の設定（`.claude/agents/`、`.specdojo/claude/settings.*.json` など）が無い。配布される exec-defaults の claude の `command_template` は `—agent {agent}` と `—settings .specdojo/claude/settings.{mode}.json` でこれらを参照するため、記載どおりに移すと新リポジトリで agent を実行できない。provider の設定を写すか、`specdojo config scaffold —provider` で作る手順を加える必要がある。``
- F006 \[minor/vp-dev-implementation-readiness; line=257; anchor=``"`sync.enabled`（または `register_sync.enabled`）を写した project では、新リポジトリのリモートには専用ブランチがまだありません。設定を含む commit を新リポジトリの統合先ブランチごとリモートへ入れたあと、次を実行します。"``; cause=document\]: ``「統合先ブランチごとリモートへ入れたあと」とあるが、新リポジトリには `main` しか作っておらず、リモートの登録と統合先ブランチ（省略時は `project/prj-0002/develop`）の作成・push の手順が無い。`register branch-push` と外部起票の前提になるため、コマンドか specdojo:branch-workflow-guide の「project developを準備する」への参照を加える必要がある。``
- F007 \[minor/vp-dev-change-impact; line=298; anchor=``"リポジトリを分離した後も、元リポジトリから新リポジトリへ、また新リポジトリから元リポジトリへ相互に起票できるよう、双方の `specdojo.config.json` に `external_projects` を宣言します。"``; cause=document\]: ``宣言を変える対象が元と新の 2 リポジトリだけで、移した project を `external_projects` で既に参照している第三のリポジトリの `path`・`source_url` の更新に触れていない。specdojo:coordinator-orchestrator-guide の「新しいリポジトリへ移す」では、別リポジトリ側の別名の `path` を書き換えるとしている。更新しないと、起票と wikilink が旧リポジトリを指したままになる。``
- F008 \[minor/vp-dev-testability; line=288; anchor=``"- `npx specdojo register history --project prj-0002 --limit 10` で既存 event を読めることを確認します。登録簿の個票・event の件数と ID、実行記録を元のコピーと照合します。"``; cause=document\]: ``元を削除する前の点検が、project の認識・登録簿・ダッシュボードだけで、写した exec-defaults・名簿・provider の設定で agent を起動できるかを確かめるコマンドが無い。`doctor` は agent の CLI の有無しか見ないため、設定の写し漏れを残したまま元を削除してしまう。``
- F009 \[major/vp-qe-done-criteria; line=243; anchor=``"元リポジトリから、`agent_members_path`（既定 `.specdojo/agent-members.yaml`）、`run.exec_defaults` のファイル、Markdown の検査設定を写します。project 配下の人間の名簿は手順 1 に含まれます。agent の別名と owner の解決を確認し、`repos[].path`・`run.*` のリポジトリルート基準のパス、統合先ブランチ、provider のコマンド、親検証の npm scripts を新しい配置へ合わせます。元の設定をそのまま使って存在しない検査やパスを指さないようにしてください。"``; cause=document\]: `完了条件「読み手が、目的の作業や判断を本文と参照先だけで終えられること」を満たしていない。provider の設定を写す手順と、新リポジトリの統合先ブランチを用意する手順が本文にも参照先の案内にも無く、記載どおりに進めても agent の実行と同期を再開できない。`
- F010 \[minor/vp-qe-verifiability; line=71; anchor=`"git tag backup-prj-0002-before-move"`; cause=document\]: ``バックアップタグを作るコマンドが「専用ブランチの取り込み」より前にあり、書かれた順に実行すると、取り込みの merge を含まない時点にタグが付く。`sync` が有効な project では、後の「タグのツリーの SHA と新リポジトリのツリーの SHA が一致する」という確認が、正しく移行しても不一致になる。取り込みの後、切り出しの直前にタグを作る順にする必要がある。``
- F011 \[minor/vp-qe-omissions-consistency; line=67; anchor=``"- 対象 project で `sync.enabled`（または `register_sync.enabled`）が有効な場合、専用ブランチ（`project/prj-0002/sync/register`・`project/prj-0002/sync/exec-events`、`register_sync` では `project/prj-0002/register`）が取り込み済みであること。`--check` はこのブランチを点検しないため、手で行います。詳細は「2.1.1. 専用ブランチの取り込み」を参照してください。"``; cause=document\]: `「2.1.1. 専用ブランチの取り込み」と「4.4. 確かめ方」（本文 268 行）を章番号付きで参照しており、記述標準の「章への参照は章番号ではなく章タイトルで記載する」に反する。章番号が変わると参照が古くなるため、タイトルだけの参照に改める必要がある。`
- F012 \[minor/vp-ux-user-flow; line=327; anchor=``"`source_url` は、相手の文書への wikilink を文書サイトで相手のリポジトリの URL へ置き換えるための基点です。相手の既定のブランチのファイル表示の URL を書きます（[[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]] の「リポジトリをまたぐ wikilink」）。"``; cause=document\]: `` `source_url` の意味と書き方の説明が「新しい管理先から元を宣言する」にあるが、読み手は先に「元から新しい管理先を宣言する」の設定例で `source_url` を書く。説明を最初の設定例の前へ移す必要がある。 ``
- F013 \[minor/vp-ux-language-consistency; line=367; anchor=``"このリポジトリの文書サイトは `docs/ja/projects/` 配下からサイドバーを生成するため、ディレクトリ削除で表示対象から外れます。固定メニュー（`sidebar-config.ts` や `config.mts`）、トップページ、生成済みページにも参照があれば取り除きます。"``; cause=document\]: `「このリポジトリの文書サイト」が元リポジトリ・新リポジトリ・SpecDojo 本体のどれを指すか分からない。ほかの箇所でも、元を「元リポジトリ」「旧リポジトリ」「移行元」、新を「新リポジトリ」「新しい管理先」と呼び分けているため、呼称をそれぞれ一つにそろえる必要がある。`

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
