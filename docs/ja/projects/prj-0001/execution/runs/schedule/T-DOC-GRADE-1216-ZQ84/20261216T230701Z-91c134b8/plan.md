---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-zq84-20261216t230701z-91c134b8
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-ZQ84
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/document-metadata-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-ZQ84

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: ドキュメントメタ情報標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書のメタ情報の項目・許可値・運用の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/document-metadata-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-ZQ84/20261216T230701Z-91c134b8/result.md`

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

- F001 \[major/vp-pm-control-reporting; line=348; anchor=``"- 改訂・廃止の過程で生じた未決事項、恒久的なリスク、課題、変更要求、決定事項は、文書内の未確定ラベル（`_TODO_`, `_UNDECIDED_`, `_ASSUMPTION_`）のまま放置せず、PJR（リスク登録簿 `pm-risk-register`、課題管理簿 `pm-issue-log`、変更要求ログ `pm-change-request-log`、決定記録 `pm-decision-log`、または PJR 登録項目）へ担当 Role code と転送先レコードを明記して引き継ぎます。"``; cause=document\]: ``未決事項・リスク・課題・変更要求の転記先として `pm-risk-register`・`pm-issue-log`・`pm-change-request-log` を挙げているが、これらは `register build` が個票から生成するビューで、直接書くと再生成で失われる。転記先は `item_type`（`risk`・`issue`・`change-request`・`decision`）の個票とし、生成ビューは閲覧先として区別する必要がある。``
- F002 \[major/vp-arc-cross-document-consistency; line=348; anchor=``"- 改訂・廃止の過程で生じた未決事項、恒久的なリスク、課題、変更要求、決定事項は、文書内の未確定ラベル（`_TODO_`, `_UNDECIDED_`, `_ASSUMPTION_`）のまま放置せず、PJR（リスク登録簿 `pm-risk-register`、課題管理簿 `pm-issue-log`、変更要求ログ `pm-change-request-log`、決定記録 `pm-decision-log`、または PJR 登録項目）へ担当 Role code と転送先レコードを明記して引き継ぎます。"``; cause=document\]: ``本書はリスク・課題・変更要求を `pm-risk-register`・`pm-issue-log`・`pm-change-request-log` へ引き継ぐとしている。一方、`docs/ja/specdojo/rulebooks/pm-risk-register-rulebook.md`・`pm-issue-log-rulebook.md`・`pm-change-request-log-rulebook.md` はいずれも `status: deprecated` で、「単独の登録簿・ログは書かず、項目の起票と個票で記録」「一覧は `register build` が作る」と定めており、相反する。``
- F003 \[minor/vp-arc-cross-document-consistency; line=79; anchor=``"- `docs/ja/specdojo/exec-templates/` 配下の exec / result テンプレートは、plan / result 生成処理が消費する内部テンプレートである。型の `type: template` 文書ではないため、ファイル自身の Frontmatter は持たない。本文先頭に `_FRONTMATTER_` を置き、生成処理が `specdojo:` 名前空間形の Frontmatter を注入する。"``; cause=document\]: ``本書は `exec-templates/` 配下のテンプレートが本文先頭に `_FRONTMATTER_` を置くと一律に述べている。実際の `xp-common-conventions-template.md`・`xep-common-conventions-template.md`・`xrp-common-conventions-template.md` は plan へ注入する断片で、`_FRONTMATTER_` を持たない。断片を例外として示す必要がある。``
- F004 \[major/vp-arc-conciseness; line=290; anchor=``"Markdown 文書の最新の継続品質評価は、プロジェクトの `<execution_path>/grade/results/` 配下にサイドカーとして記録します。本リポジトリの文書は `<doc-id>.yaml`、`project.repos` に宣言したリポジトリの文書は `<repo 名>/<doc-id>.yaml` に保存し、`<repo 名>` には `repos[].name`、ファイル名には文書 ID の `:` を `.` に置き換えた値を使います。成果物の Frontmatter と本文には grade や finding を書き込みません。サイドカーは最新状態のスナップショットであり、`specdojo grade apply` は同じリポジトリ・文書 ID のファイルを冪等に上書きします。履歴は job run と evidence、合意形成は review result が担います。成果物の現在品質を参照するときは、サイドカーの `content_hash` が現在のファイル全体と一致することを確認します。"``; cause=document\]: ``「継続品質評価」の保存先、上書き、`done_criteria` の詳細ファイル、前回指摘の引き継ぎ、翻訳と `grade localize` の検証、level の補正は、`command-reference.md` の grade の説明とほぼ同じ内容の再掲である。Frontmatter に grade を書かないこととサイドカーの所在だけを残し、項目は `grade-result.schema.yaml`、動作は command-reference への参照に置き換えれば、判断情報を失わずに節の大半を削れる。``
- F005 \[minor/vp-arc-conciseness; line=159; anchor=`"- 名前空間化せず、トップレベルに項目を置く（共通原則を参照）。"`; cause=document\]: `独立 YAML を名前空間化しない規則を、共通原則（本文61行）、テンプレートの分離（本文82行）、この行の3か所で述べている。共通原則の1か所にまとめられる。`
- F006 \[minor/vp-arc-conciseness; line=57; anchor=``"- sample は完成した成果物の最小例であり、Markdown・YAML・JSON とも、`type` には見本にする成果物の type を書く。sample であることは `id` とファイル名の `-sample`、`samples/` への配置、対応 rulebook の `sample` 宣言で表す。"``; cause=document\]: ``sample の `type` に成果物の type を書き、`id` とファイル名の `-sample` で識別する規則を、本文49行とこの行で繰り返している。続く本文58行も同じ主題なので、1項目に統合できる。``
- F007 \[minor/vp-arc-single-responsibility; line=288; anchor=``"### 6.2. 継続品質評価（`grade`）"``; cause=document\]: `「継続品質評価」は、成果物の Frontmatter に書かないサイドカーの形式と、翻訳・severity 補正という grade の処理を定めており、メタ情報の記述者とは読者も更新契機も異なる。境界候補は grade サイドカーの規約で、command-reference か grade 用の独立した文書へ移し、本書からは参照だけを残すとよい。移す際は、この節を参照する文書と索引の更新が要る。`
- F008 \[minor/vp-dev-testability; line=378; anchor=``"- `npm run -s lint:md` で Markdown を検証する。"``; cause=document\]: ``「バリデーション」の章で示すコマンドは `npm run -s lint:md` だけで、Frontmatter と YAML の検証は「スキーマで検証する」としか書かれていない。`lint:fm` と `validate:schema` は共通原則などに散在するため、対象ごとの実行コマンドをこの章に示す必要がある。``
- F009 \[major/vp-qe-done-criteria; line=348; anchor=``"- 改訂・廃止の過程で生じた未決事項、恒久的なリスク、課題、変更要求、決定事項は、文書内の未確定ラベル（`_TODO_`, `_UNDECIDED_`, `_ASSUMPTION_`）のまま放置せず、PJR（リスク登録簿 `pm-risk-register`、課題管理簿 `pm-issue-log`、変更要求ログ `pm-change-request-log`、決定記録 `pm-decision-log`、または PJR 登録項目）へ担当 Role code と転送先レコードを明記して引き継ぎます。"``; cause=document\]: `DC-002 について、廃止済みの単独登録簿を転記先に示す記述が現行の登録簿の正本と食い違う。DC-004 について、「継続品質評価」の節が command-reference の内容を再掲している。DC-001 について、記述標準が必須とする「禁止事項」の章がなく、省略理由も示されていない。`
- F010 \[minor/vp-qe-verifiability; line=327; anchor=``"- 旧文書は `status: deprecated` に移行し、新文書が `status: ready` へ昇格した時点で置き換えを完了とします。軽微な修正や誤字修正は同一文書の改訂とし、`supersedes` による新文書作成は行いません。"``; cause=document\]: ``新文書を作って `supersedes` を使う条件が「大幅な見直し」、使わない条件が「軽微な修正」とされているだけで、その間の改訂をどちらに扱うか判定できない。ID の変更を伴うか、参照元の更新が必要かなど、判定できる条件を示す必要がある。``
- F011 \[minor/vp-qe-omissions-consistency; line=350; anchor=`"## 7. 成果物の値制約"`; cause=document\]: `` `standard-authoring-standard.md` が必須とする「禁止事項」の章がなく、省略理由もない。生成物の直接編集、`type: sample` の新規使用、`deprecated` 文書の参照などの禁止が各章に散らばり、違反の一覧として確かめられない。 ``
- F012 \[minor/vp-qe-omissions-consistency; line=356; anchor=``"- `status` の値は `draft` / `ready` / `deprecated` で共通だが、意味の重みは成果物カタログの `kind` によって異なる。"``; cause=document\]: `` `status` の意味は `kind` によって異なるとしながら、`work` と `generated` しか説明していない。`dct.schema.yaml` と `dct-rulebook.md` が定める `control` の文書で、`ready` が何を表し、誰が昇格させるかを判断できない。 ``
- F013 \[minor/vp-qe-omissions-consistency; line=303; anchor=``"| `findings`          | `id` / `severity` / `rule` / `line` / `anchor` / `message` / `message_ja` の指摘一覧 |"``; cause=document\]: ``サイドカーの項目表で、`findings` の内訳に `cause` がなく、`source_hashes`・`size_metrics`・`evidence_baseline` の行もない。いずれも `grade-result.schema.yaml` に定義済みで、表が現行の形式に追従していない。``
- F014 \[minor/vp-qe-omissions-consistency; line=118; anchor=`"status: ready"`; cause=document\]: `` `pm-plan` の雛形の例が、生成物の `status` を `ready` としている。本書の「新規作成時に `draft` を書き」（本文359行）と食い違い、実際の `pm-plan-template.md` の `status: draft` とも異なる。例を `draft` に直す必要がある。 ``
- F015 \[minor/vp-ux-readability; line=315; anchor=``"executor は判定根拠と新しい finding を日本語で出力し、その原文を `message` と `message_ja` の両方に保存します（PJR-YYDS、2026-11-16。それまでは英語を正本にしていました）。英語の finding は、日本語訳のない旧サイドカーの英語の正本が原文のまま再掲された場合などに限られます。`tools/grade/run-per-document.sh` は、英語 finding が残る場合だけ機械変換後に `gemma26-translator` で日本語へ翻訳し、`message_ja` に保存します。`grade run` は翻訳しません。モデルへ渡すのは英語文だけの配列であり、対応する index はコード側で管理します。`grade translation-plan` は元のインラインコードをそのまま残し、新しいインラインコードやバッククォートを加えず、固有名詞・識別子以外の英語の語句を日本語へ訳すよう求めます。`grade localize` は件数が一致するとき、各訳文が空でないこと、仮名を含むこと、元の文と訳文のインラインコードの多重集合が一致することを検証し、合格した項目だけを採用します。不合格項目は1件ずつ1回だけ再翻訳し、再び不合格なら `message_ja` に正本の `message` を保存します。件数が一致しない場合は全項目を不合格とします。"``; cause=document\]: `finding の言語、翻訳 script、訳文の検証条件、再翻訳、失敗時の扱いを1つの段落に続けて書いており、どれが守るべき規則でどれが処理の説明かを見分けにくい。残す規則だけを箇条書きに分ける必要がある。`
- F016 \[minor/vp-ux-user-flow; line=395; anchor=``"翻訳の `specdojo.translated_from` は正本の `locale`、翻訳時の正本ファイル全体の SHA-256 `source_hash`、翻訳日 `date` を記録します。旧形式の `commit` は読み込めますが鮮度判定には使いません。運用は [[specdojo:command-reference|コマンドリファレンス]] を参照してください。"``; cause=document\]: ``Frontmatter の項目である `translated_from` の説明が「バリデーション」の章の末尾に見出しなしで置かれ、「成果物の任意項目」の表にも載っていない。翻訳のメタ情報を探す読者が目次から到達できないため、任意項目の章へ移す必要がある。``
- F017 \[major/vp-qe-config-validity; line=134; anchor=``"| 記入プレースホルダ   | 作成者 / AI Agent    | 生成後の本文記入時           | _TODO_, `_RISK_TITLE_` |"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
