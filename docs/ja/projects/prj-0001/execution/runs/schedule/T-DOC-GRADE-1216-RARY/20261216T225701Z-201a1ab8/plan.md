---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-rary-20261216t225701z-201a1ab8
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-RARY
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/template-authoring-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-RARY

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: Template 記述標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: template の構成と記入欄の書き方の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/template-authoring-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-RARY/20261216T225701Z-201a1ab8/result.md`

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

- F001 \[minor/vp-arc-cross-document-consistency; line=41; anchor=``"| `_BASED_ON_`             | `depends_on` を project ID 化した配列 |"``; cause=document\]: `` `_BASED_ON_` の置換元を「`depends_on` を project ID 化した配列」としているが、`src/catalog/document-target.ts` の `deliverableDocId` は既存文書の ID を優先し、`docs/＜lang＞/product/` 配下には project を付けないローカル ID を返す。`specdojo:document-metadata-standard` の「product や型の ID に project を付けない」とも食い違うため、「依存先の文書 ID に解決した配列」などへ直す必要がある。 ``
- F002 \[minor/vp-arc-cross-document-consistency; line=23; anchor=``"- YAML テンプレートも自身のメタ情報（`id` / `type` / `status` / `title` / `rulebook`）をトップレベルに実値で記述する。YAML catalog（`dct-*`）を除き、生成物のメタ情報はトップレベルの `metadata_template` フィールドに記述する（[document-metadata-standard.md](document-metadata-standard.md) の `生成物メタ情報雛形（metadata_template）`）。"``; cause=document\]: ``YAML テンプレートは `title` / `rulebook` を含む自身のメタ情報を実値で記述するとし、`dct-*` の例外を `metadata_template` にしか適用していない。`specdojo:document-metadata-standard` は `dct-*` の `title` / `rulebook` を生成物側の値として平坦に記述すると定め、`dct-project-management-template.yaml` も `rulebook: specdojo:dct-rulebook` と書いているため、例外の範囲を合わせる必要がある。``
- F003 \[minor/vp-arc-conciseness; line=67; anchor=`"- 見出しの順序、表の列、記入欄の配置は template を正本とする。rulebook は章の目的、必須・任意、記述上の規約を正本とする。"`; cause=document\]: `見出しの順序・記入欄の骨組みは template が正本という同じ判断を、適用範囲（13行目）、出力フォーマットと命名（20行目）、構成の原則（67行目）の3か所で述べている。適用範囲の1か所にまとめ、他の2か所は固有の規約だけを残せる。`
- F004 \[minor/vp-arc-conciseness; line=81; anchor=``"- 章番号なし見出し（例: `## 基本情報`）を使用しない（Markdown の場合）。"``; cause=document\]: ``章番号を付けることと末尾の `.` を省略しないこと（81・82行目）は構成の原則の65行目の裏返しであり、`{lower_snake}` を記入欄に使わないこと（86行目）は61行目の言い直しである。どちらか一方にまとめられる。``
- F005 \[minor/vp-arc-conciseness; line=93; anchor=``"- `grade apply` はテンプレートを変更せず、評価結果と finding を `execution/grade/results/` のサイドカーに書く。テンプレート本文に評価注釈を書き込まない。"``; cause=document\]: `` `grade apply` が結果をサイドカーに書き本文へ注釈を書かないという説明は、`specdojo:document-metadata-standard` の「継続品質評価（`grade`）」にある共通運用の再掲であり、テンプレート固有の判断を含まない。削るか参照に置き換えられる。 ``
- F006 \[minor/vp-dev-testability; line=91; anchor=`"- 対応成果物の rulebook 本文要件や schema が変わった場合は、テンプレートの構成・キーを追従させる。"`; cause=document\]: ``テンプレートの作成・変更後に行う検証（`lint:md`、`lint:fm`、`validate:schema:yaml`）も、YAML テンプレート先頭に必要な modeline と `# specdojo-schema: validate=false reason=template` も示されていない。`specdojo:document-metadata-standard` の「バリデーション」への参照を運用ルールに加える必要がある。``
- F007 \[minor/vp-qe-done-criteria; line=22; anchor=``"- テンプレートファイル自身の Frontmatter も `specdojo:` 名前空間配下に実値で記述する。`specdojo.id` は同梱なら `specdojo:<prefix>-template`、利用者作成なら `<kata_authority>:<prefix>-template` とし、`specdojo.type: template`、`specdojo.status: draft` を記述する。生成物の Frontmatter は自身 Frontmatter とは別に表現する。Markdown 成果物テンプレートは、[document-metadata-standard.md](document-metadata-standard.md) の `テンプレート自身のメタ情報と生成物 Frontmatter の分離` に従い、`specdojo:` 配下の `frontmatter_template` フィールドに `specdojo:` ラッパー込みの生成物 Frontmatter を記述する。"``; cause=document\]: ``完了条件 DC-002（今の実装・ほかの正本と食い違わない）を満たしていない。22行目の `status` の固定、23行目の `dct-*` の例外範囲、41行目の `_BASED_ON_` の説明が、実在のテンプレート・メタ情報標準・生成処理と合わない。``
- F008 \[minor/vp-qe-verifiability; line=84; anchor=`"- 埋めずに成果物として成立しない曖昧なプレースホルダを残さない。"`; cause=document\]: `「埋めずに成果物として成立しない曖昧なプレースホルダ」は何をもって曖昧とするかの条件も違反例もなく、31行目の「埋めれば成果物として成立する粒度」も同様に合否を判定できない。良い名称と悪い名称の例、または判定条件を添える必要がある。`
- F009 \[minor/vp-qe-verifiability; line=76; anchor=`"- 推奨表のカラム定義（例: 項目、必須、説明）を 1 つ以上提示する。"`; cause=document\]: `「推奨表のカラム定義を 1 つ以上提示する」は、表を必要としない成果物や YAML テンプレートにも適用されるのかが分からない。適用条件を示すか、Markdown で表を使う場合に限定する必要がある。`
- F010 \[minor/vp-qe-omissions-consistency; line=22; anchor=``"- テンプレートファイル自身の Frontmatter も `specdojo:` 名前空間配下に実値で記述する。`specdojo.id` は同梱なら `specdojo:<prefix>-template`、利用者作成なら `<kata_authority>:<prefix>-template` とし、`specdojo.type: template`、`specdojo.status: draft` を記述する。生成物の Frontmatter は自身 Frontmatter とは別に表現する。Markdown 成果物テンプレートは、[document-metadata-standard.md](document-metadata-standard.md) の `テンプレート自身のメタ情報と生成物 Frontmatter の分離` に従い、`specdojo:` 配下の `frontmatter_template` フィールドに `specdojo:` ラッパー込みの生成物 Frontmatter を記述する。"``; cause=document\]: ``テンプレート自身の `specdojo.status` を `draft` と固定で規定しているが、`bac-template.md` や `pm-plan-template.md` など多数の同梱テンプレートは `ready` であり、共通原則も `draft` / `ready` / `deprecated` を許す。文面どおりなら確定済みテンプレートが違反になるため、`draft` は新規作成時の初期値であると明記する必要がある。``
- F011 \[minor/vp-qe-omissions-consistency; line=28; anchor=`"- 未記入や後続作業を表す箇所は共通ラベル _TODO_ を使う。"`; cause=document\]: ``未記入や後続作業のラベルとして `_TODO_` だけを挙げ、判断待ちの `_UNDECIDED_` と仮置きの `_ASSUMPTION_` に触れていない。`pm-plan-template.md` や `stsd-template.md` などは実際に使い分けているため、共通ラベルの正本への参照と、雛形に置いてよい条件を補う必要がある。``
- F012 \[minor/vp-ux-language-consistency; line=46; anchor=`"| _TODO_                 | 後で記入・判断する箇所（記入プレースホルダ）                              | 担当 / 期限など           |"`; cause=document\]: ``記法一覧の `_TODO_` だけがインラインコードで囲まれておらず、表示時にアンダースコアが消えて斜体の TODO になる。28行目と85行目も同じで、実際に書くべき文字列が読み取れないため、ほかの記法と同じくインラインコードで表記する必要がある。``
- F013 \[major/vp-qe-config-validity; line=28; anchor=`"- 未記入や後続作業を表す箇所は共通ラベル _TODO_ を使う。"`; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
