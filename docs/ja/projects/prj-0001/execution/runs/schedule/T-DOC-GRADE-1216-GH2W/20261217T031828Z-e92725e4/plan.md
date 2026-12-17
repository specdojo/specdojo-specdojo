---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-gh2w-20261217t031828z-e92725e4
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-GH2W
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/waza-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-GH2W

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: 技の全体ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: CLI の全体像と技ごとのガイドへの案内を示す
- `path`: `cli:docs/ja/specdojo/guides/waza-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-GH2W/20261217T031828Z-e92725e4/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=161; anchor=`"プロジェクトに紐づくコマンドは、次の順序で対象 project を解決します。"`; cause=document\]: ``「プロジェクトに紐づくコマンドは、次の順序で解決します」と一律に書いて `current_project` を3番目に置いていますが、catalog・schedule・build・register の実装は `current_project` を参照せず `projects` の先頭を使い、job は先頭へのフォールバックを持ちません。specdojo:specdojo-config-reference も「一部のコマンドは `current_project` を参照せず…複数 project では `—project` を明示してください」と記しています。「通常は `current_project` を使います」に従うと複数 project の構成で別 project を生成・更新するおそれがあるため、例外と `—project` の明示を追記する必要があります。``
- F002 \[minor/vp-arc-cross-document-consistency; line=193; anchor=``"全生成物をまとめて更新したい場合は `specdojo build` を使います。"``; cause=document\]: ``「全生成物をまとめて更新したい場合は `specdojo build` を使います」とありますが、specdojo:command-reference の「watch / build」は「schedule は track の明示と上書きの判断が必要なため、一括 `build` に含めません」としています。strategy を変えた後に一括 build だけで済むと誤解されるため、schedule が対象外であることを添える必要があります。``
- F003 \[minor/vp-arc-cross-document-consistency; line=221; anchor=``"register は立ち上げ時の未整理事項と進行中の計画外事項を扱い、schedule は成果物カタログから展開した計画済み作業を扱います。Jobは入力ごとに新しい反復作業のRunを生成し、routineはこれらを時刻条件で起動します。コマンドの詳細は [[specdojo:command-reference|CLIコマンドリファレンス]] を、使い分けは [[specdojo:exec-operation-guide|exec運用ガイド]] の `実行経路の使い分け` を参照します。"``; cause=document\]: `register を「立ち上げ時の未整理事項と進行中の計画外事項を扱い」と schedule に並べて説明していますが、specdojo:exec-operation-guide の「実行経路の使い分け」は、register を業務の起点・着手承認・完了判断を担う親、schedule をその子とし「同格の 2 経路ではなく」と明記しています。epic を起点とする現在の役割に合わせて直す必要があります。`
- F004 \[minor/vp-arc-conciseness; line=35; anchor=``"保存先を確認するときは `specdojo where <種類> --project <id>` を使います。種類は `exec`・`catalog`・`schedule`・`timeline`・`job`・`routine`・`playbook` の7つです。たとえば `specdojo where exec --project prj-0001` で実行記録の保存先を確認できます。"``; cause=document\]: `` `where` の7種類の列挙と `specdojo where exec —project prj-0001` の例は、specdojo:command-reference の「保存先の確認（where）」とほぼ同じ内容です。種類が増えるたびに2か所の更新が要るため、用途の1文と参照に縮められます。 ``
- F005 \[minor/vp-arc-conciseness; line=157; anchor=``"`project_context` は、`depends_on` と独立して成果物の edit / review plan に渡すプロジェクト共通文書の ID リストです。省略時は `[\"prj-overview\"]`、空配列 `[]` は opt-out を表します。project context は plan の参照範囲にだけ作用し、schedule、`based_on`、commit scope は変更しません。"``; cause=document\]: `` `project_context` の既定値、空配列の意味、`depends_on` などへ影響しないことの説明は、specdojo:specdojo-config-reference の「projectの非パスキー」と重複しています。設定リファレンスへの参照に置き換えても判断情報は失われません。 ``
- F006 \[minor/vp-dev-implementation-readiness; line=203; anchor=``"`catalog scaffold` は `--size` で選んだ成果物セットで `dct-*.yaml` を生成し、`deliverable scaffold` はその `dct-*.yaml` を辿って成果物ファイル本体（`prj-charter.md` など）を一括生成します。カタログ自体がサイズ別に生成済みのため、`deliverable scaffold` はプロジェクトのサイズ相当の成果物集合をまとめて材料化します。"``; cause=document\]: `` `deliverable scaffold` は `dct-*.yaml` を辿って成果物本体を一括生成すると説明していますが、実装は `kind: work` で `path` を持つ項目だけを生成し、`control` と `generated` を対象外にします。カタログにあるのに作られないファイルの理由が分からないため、対象条件を追記する必要があります。 ``
- F007 \[minor/vp-dev-implementation-readiness; line=209; anchor=``"| rulebook が template の文書 ID を宣言           | 宣言 ID の `*-template.md` / `*-template.yaml` から生成する。同じ rulebook 系統は template を共有できる。`frontmatter_template` を平坦化し、カタログから確定できる予約済み生成時プレースホルダを置換する（`_TODO_` などの記入プレースホルダは残す） |"``; cause=document\]: `` `*-template.md` と `*-template.yaml` の両方について `frontmatter_template` を平坦化すると書いていますが、YAML template で展開されるのは `metadata_template` です。template がない場合の YAML の雛形にも、次の行が挙げる `based_on`・H1・`overview`・`_TODO_` は入りません。Markdown と YAML の違いを書き分ける必要があります。 ``
- F008 \[major/vp-qe-done-criteria; line=161; anchor=`"プロジェクトに紐づくコマンドは、次の順序で対象 project を解決します。"`; cause=document\]: `完了条件 DC-002（今の実装・ほかの正本と食い違わないこと）を満たしていません。project の解決順序が catalog・schedule・build・register・job の実装および specdojo:specdojo-config-reference の注意書きと一致しないため、例外を反映する必要があります。`
- F009 \[minor/vp-qe-omissions-consistency; line=215; anchor=``"`deliverable scaffold` は成果物本体を一度だけ材料化し、以後は人手で記入・編集します。そのため、冪等な再生成をまとめる `specdojo build` には含めません（`build` に含めると記入済みの本文を上書きしてしまうため）。プロジェクト初期化時に `catalog scaffold` → `catalog validate` の後で 1 回だけ実行します。"``; cause=document\]: `` `build` に含めない理由を「記入済みの本文を上書きしてしまうため」としていますが、直前の表は「すでにファイルが存在する場合は上書きしない（`—force` を指定した場合のみ）」としており、理由が成り立ちません。既定では既存ファイルを飛ばす動作と整合する理由に直す必要があります。 ``
- F010 \[minor/vp-qe-omissions-consistency; line=62; anchor=`"### 1.3. 生成系動詞の標準"`; cause=document\]: `「生成系動詞の標準」は、動詞の使い分けと再実行・上書きの原則をこの guide で定めており、command-reference もここを参照先にしています。対応する standard はなく、guide 記述標準の禁止事項「規範を guide で新規に定義・再定義しない」に触れます。規範は standard へ移して参照するか、現行コマンドの読み方の説明に改める必要があります。`
- F011 \[minor/vp-ux-readability; line=183; anchor=`"# 2. sch-strategy-launch.yaml を用意し、track schedule を生成する"`; cause=document\]: ``代表フローの手順2は「`sch-strategy-launch.yaml` を用意し」とだけあり、用意する方法と前提（epic の範囲、`approach_rules`、`schedule strategy generate`）を示していません。ほかの手順は実行コマンドがあるのにここだけ進め方が途切れるため、生成コマンドか Quick Start の該当節への案内をこの手順に添える必要があります。``
- F012 \[minor/vp-ux-user-flow; line=54; anchor=`"| 技・機能         | 使う場面                                               | 操作ガイド                                                              |"`; cause=document\]: ``「技の名前」で評定（`grade`）と講評（`review`）を技として紹介していますが、直後の「技ごとのガイド」の表にはこの2つの行がなく、本文のどこからも specdojo:review-guide へ辿れません。技ごとの操作ガイドへの入口という目的に照らし、行を追加する必要があります。``
- F013 \[minor/vp-ux-user-flow; line=129; anchor=``"`.specdojo/specdojo.config.json` は複数プロジェクトを扱うためのレジストリです。"``; cause=document\]: ``「プロジェクト設定」の章に、全キーと既定値を持つ specdojo:specdojo-config-reference への参照がありません。例にない `roles_path` や `repos` などを調べたい読者が行き先を見失うため、章の冒頭で案内する必要があります。``
- F014 \[minor/vp-ux-language-consistency; line=46; anchor=``"| 講評     | `review`   | 評定を入力に、タスクの完了を判断する                                               |"``; cause=document\]: ``表の「CLI の機能」列で `review` を `register`・`exec`・`grade` と同じ形式で並べていますが、トップレベルの `specdojo review` コマンドはなく、存在するのは登録簿の状態を変える `register review` です。コマンドと誤解されるため、review は exec で実行する段であることを明記する必要があります。``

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
