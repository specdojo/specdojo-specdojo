---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-4x6m-20261216t233402z-40d917d5
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-4X6M
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/job-definition-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-4X6M

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: Job 定義標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 定期に実行する Job の定義の書き方を定める
- `path`: `cli:docs/ja/specdojo/standards/job-definition-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-4X6M/20261216T233402Z-40d917d5/result.md`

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

- F001 \[minor/vp-arc-cross-document-consistency; line=154; anchor=`"{{specdojo}} grade run --run-id {{job_run_id}} --target kata --changed-only --project {{project_id}}"`; cause=document\]: ``記述例の `grade run` に `—in-place` がない。`specdojo:exec-config-guide` は「exec の worktree の中で動く入口は `—in-place` を明示しており」設定に影響されないと書き、実際の `job-grade-kata.yaml` も付けている。この例は `task.review` により exec の worktree で動くため、`run.grade_execution: worktree` の環境では grade がさらに別の worktree を作る。例にも `—in-place` を付ける必要がある。``
- F002 \[minor/vp-arc-technical-constraints; line=67; anchor=`"- runner はコマンド、終了コード、標準出力、標準エラーを bounded・redacted evidence として保存する。stdout / stderr は監査用ログへの参照に加え、analysis reporter が追加のファイル読取なしで判断できるよう evidence 本体にも同じ bounded 内容を含める。"`; cause=document\]: `stdout / stderr を「bounded」に保存するとだけ書かれ、上限値も超過時に後ろが切り捨てられることも示されていない。実装の上限は各 64 KiB で、69行目は analysis の根拠を stdout へ出力するよう求めているため、定義者は根拠が欠けるかを判断できない。上限と切り捨ての扱い、または値を示す正本への参照が必要である。`
- F003 \[major/vp-arc-conciseness; line=174; anchor=``"- 対象文書の列挙、段の順序制御、1件ごとの CLI 実行を `task.description` へ書かない。自然言語で書かれた script は Job の責務ではない。"``; cause=document\]: ``「決定論的手順を `task.description` に書かない」を 16・28・43・127・174 行の5か所で言い直している。規範は「判断と手順の切り分け基準」に一本化し、他の章は章タイトルでの参照か、そこにない違反例だけにすれば、判断情報を失わずに削れる。``
- F004 \[minor/vp-arc-conciseness; line=134; anchor=``"| `task.agent.executor`    | 任意 | `.specdojo/agent-members.yaml` の nickname 書式（`^[a-z0-9][a-z0-9_-]{0,62}$`）       |"``; cause=document\]: ``nickname の正規表現、終了コードの範囲、`agent` 以外のキーの禁止などは `job.schema.yaml` と同じ制約の再掲で、82・83・66行の本文とも重なる。12行目の「本文では制約を二重定義しない」に反するため、schema で検査できる値は参照に置き換え、表には schema で検査できない判定基準だけを残せる。``
- F005 \[minor/vp-arc-single-responsibility; line=117; anchor=``"- リポジトリを移した Job は `specdojo job checkpoint seed` で新しい checkpoint を記録してから再開する。移す前の checkpoint から未処理の分を引き継ぐ場合は `--carry-from <旧リポジトリ>` を付ける。新しい側の基点の tree の `task.paths`（`<repo>:` を外した部分）を旧 checkpoint の内容に置き換えた親なしの commit を作り、それを checkpoint の revision にする。次の Run の差分は、旧 checkpoint から移した時点までの変更と、その後の新しい側の変更を合わせたものになる。"``; cause=document\]: `` `job checkpoint seed —carry-from` が tree を置き換えて親なしの commit を作る内部の仕組みまで説明している。11行目が実行モデル（checkpoint）を `sysd-job-execution`、手順を `command-reference` に委ねており、両文書に同じ説明が既にある。境界候補は「定義者が守る規約」と「seed の動作・手順」で、後者は参照に置き換えられる。カタログへの影響はない。 ``
- F006 \[minor/vp-dev-implementation-readiness; line=146; anchor=````"```yaml"````; cause=document\]: ``記述例が `task` と `run` だけの断片で、schema が必須とする `id` と `name` を欠く。断片であることの断りもないため、そのまま写すと `job validate` で失敗する。`id`・`name` を加えるか、抜粋であることを明記する必要がある。``
- F007 \[minor/vp-dev-testability; line=184; anchor=``"- agent の指名を変更した場合は `specdojo exec run --job <job-id> --dry-run` で、解決された nickname とコマンドを確認する。`task.review` を宣言した Job では、同じ dry-run が review executor / reporter の nickname と解決元（`--review-by` / `--reporter-by`・`task.review.agent.*`・`auto`）を表示する。"``; cause=document\]: ``dry-run で「解決された nickname とコマンドを確認する」とあるが、`task.review` を宣言した Job では `runJobWorktreeMode` が review executor / reporter だけを表示して終わり、`task.agent`・`task.analysis.agent` の nickname も解決済みコマンドも表示・検査しない。記述例の Job もこれに当たるため、確認できる範囲と、残りの確認方法を書く必要がある。``
- F008 \[major/vp-qe-done-criteria; line=129; anchor=``"| `task.steps`             | 条件 | `command` の順次実行。第3.7節に従う                                                   |"``; cause=document\]: ``完了条件4件のうち3件が未充足である。章番号だけの参照（DC-001）、`—executor-by` と dry-run の記述と実装の食い違い（DC-002）、手順と判断の切り分けの5か所での言い直しと schema の再掲（DC-004）を解消する必要がある。``
- F009 \[minor/vp-qe-omissions-consistency; line=129; anchor=``"| `task.steps`             | 条件 | `command` の順次実行。第3.7節に従う                                                   |"``; cause=document\]: ``「第3.7節に従う」は章番号だけの参照で、`standard-authoring-standard` の禁止事項に反する。125行目と同じく章タイトル「command Job の順次実行」で参照する必要がある。``
- F010 \[minor/vp-qe-omissions-consistency; line=24; anchor=``"- 同じ論理実行に対して同じ Run を作れるよう、Job が使う値は `inputs`、`job_id`、`scheduled_at`、前回成功 checkpoint に限定する。Run ID 確定後の task と checkpoint では `job_run_id` も参照できる。"``; cause=document\]: ``Job が使う値を `inputs`・`job_id`・`scheduled_at`・checkpoint（と `job_run_id`）に限定し、43行目は command の引数を `inputs` から解決するとしているが、63行目は `{{project_id}}`・`{{specdojo}}`、115行目は `{{repo}}`・`{{repo_root}}` の使用を認め、記述例も使っている。参照できる値の一覧を1か所に揃える必要がある。``
- F011 \[minor/vp-qe-omissions-consistency; line=53; anchor=``"- `exec run --by` は単一 agent 実行としての単発の差し替え、`--executor-by` / `--reporter-by` は段ごとの差し替えとして、いずれも Job の指名より優先する。"``; cause=document\]: `` `—executor-by` は Job の指名より優先するとあるが、実装では reporter も決まっている場合だけ効く。`task.agent.reporter` も `—reporter-by` もない Job では無視されて Job の executor が動き、`task.review` を宣言した Job では子プロセスへ渡されない。効く条件を書く必要がある。 ``
- F012 \[minor/vp-qe-omissions-consistency; line=124; anchor=``"| `id`                     | ○    | `job-<slug>` 形式で、ファイル名の拡張子を除いた部分と一致する                         |"``; cause=document\]: ``判定基準の表に必須列があるのに、schema の必須項目 `name` がない。`checkpoint`（`values` / `advance_on`）と `task.lock_wait_seconds` も表になく、`checkpoint` の書き方は本文にもない。``
- F013 \[minor/vp-ux-readability; line=17; anchor=``"- `task.command` は materialize 時に入力を展開して Run へ凍結し、runner が agent の sandbox 外で直接実行する。"``; cause=document\]: ``「materialize」「Run へ凍結」「checkpoint」「evidence」が定義も参照もなく使われ始め、初見の読者は Job Definition と job run の関係を本文から補えない。初出で1文の説明を添えるか、`sysd-job-execution` の概念モデルへの参照を置く必要がある。``
- F014 \[minor/vp-ux-user-flow; line=11; anchor=``"- 位置づけ: 本標準は Job Definition の規範を定める。実行モデル（job run、冪等性、checkpoint）の設計は `sysd-job-execution`、運用手順は `routine-operation-guide` と `command-reference` に委譲する。"``; cause=document\]: ``実行モデルと運用手順の委譲先 `sysd-job-execution`・`routine-operation-guide`・`command-reference` がインラインコードだけで、リンクになっていない。23・110行では wikilink を使っており、委譲先こそ辿れるよう同じ記法に揃える必要がある。``
- F015 \[minor/vp-ux-language-consistency; line=105; anchor=``"- sequence は project 実行 lock を排他的に取得するまで待つ。`task.lock_wait_seconds` は待機上限の秒数（非負整数、既定 3600、0 は即時判定）。この Job の外側の `--if-busy` より定義を優先する。上限超過では precondition・段・analysis を実行せず、全段を延期として記録する。"``; cause=document\]: `` `task.steps` を使う Job を、章題では「command Job の順次実行」、ここでは断りなく「sequence」と呼び、実行単位も「Run」「job run」「論理 Run」が混在する。用語を統一するか、初出で対応を示す必要がある。 ``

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
