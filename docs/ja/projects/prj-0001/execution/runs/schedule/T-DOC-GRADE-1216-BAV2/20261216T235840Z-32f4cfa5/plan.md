---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-bav2-20261216t235840z-32f4cfa5
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-BAV2
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/schema-versioning-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-BAV2

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: Schema 版管理標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: schema の変更と版の上げ方の決まりを定める
- `path`: `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-BAV2/20261216T235840Z-32f4cfa5/result.md`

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

- F001 \[minor/vp-po-decision-readiness; line=83; anchor=``"- 見直しの条件: `v2` を実際に出すとき（検査の選択処理の対応状況を、その時点で確かめ直す）。"``; cause=document\]: ``見直し条件が「検査の選択処理の対応状況を確かめ直す」とだけ書き、Markdown の版の宣言・選択処理、`v1` の残りを doctor で検出する処理が現時点で未対応であることを示していないため、承認時に何が未決か判断できない。未対応の事項を `_UNDECIDED_` などで明示する必要がある。``
- F002 \[major/vp-arc-cross-document-consistency; line=59; anchor=``"- 版を上げるときは、`templates/notices/<id>.yaml` に移行のお知らせを必ず足す（must）。`applies_when` には `v1` を参照するファイルが残っていることを宣言的に書き、`versions.min` は `v2` を同梱する版にする。"``; cause=document\]: ``本標準は `applies_when` に「`v1` を参照するファイルが残っていること」を書けと定めるが、`docs/specdojo/schemas/v1/notice.schema.yaml` と `src/notice/notice.ts` の条件はパス・ファイル名の glob・設定キーの有無だけで、ファイルの中身（modeline や `schemaRules`）を判定できない。`specdojo:record-event-versioning-guide` も「ファイルの中の `v` は判定できません」と書いている。今の条件で書ける形に直すか、条件の追加が前提だと明記する必要がある。``
- F003 \[major/vp-arc-cross-document-consistency; line=55; anchor=``"- 利用者側の書き替えは、機械的に直せるものは `specdojo update` の移行スクリプトで行い、できないものは移行のお知らせの `steps` に書く。"``; cause=document\]: ``本標準は機械的な書き替えを「`specdojo update` の移行スクリプトで行い」と書くが、`src/update/run.ts` の `runUpdate` は移行スクリプトを実行せず、お知らせを表示するだけである。移行の道具は `specdojo:record-event-versioning-guide` のとおり利用者が `dist/migrations/` の入口を自分で流すため、利用者が update だけで移行が済むと誤解する。``
- F004 \[minor/vp-arc-cross-document-consistency; line=29; anchor=``"| `enum` への値の追加                                    | 互換。読み手が未知の値を許す場合に限る。          |"``; cause=document\]: ``本標準は `enum` への値の追加を「読み手が未知の値を許す場合に限る」とするが、`specdojo:record-event-versioning-guide` は同じ schema 群の `type`・`action` の値の追加を、古い CLI が未知の値で止まっても版を上げず CHANGELOG で注意する扱いにしている。ガイドが扱うのはイベントの `v` なので、schema 群の版との適用関係か例外を書く必要がある。``
- F005 \[major/vp-arc-technical-constraints; line=47; anchor=``"- 読み手（検査・生成）は、文書側が `v1` を宣言していれば `v1` で、`v2` を宣言していれば `v2` で検査する。宣言のない文書は、同梱の最新版で検査せず、移行が済むまで `v1` で検査する。"``; cause=document\]: ``「文書側が `v1`／`v2` を宣言していればその版で検査する」とあるが、Markdown の frontmatter には版を宣言する欄がなく、検査は `.remarkrc.yaml` の glob だけで schema を選ぶ。modeline のない YAML も `v1` で検査されず、`validate-yaml-schema.ts` がエラーにする。宣言の手段と、未対応の選択処理が前提であることを書かないと、この規則は実施できない。``
- F006 \[minor/vp-arc-conciseness; line=66; anchor=`"| 項目                | 基準                                                   |"`; cause=document\]: ``「値制約・判定基準」の表は、版の表記（適用範囲）、`v1` を残す期間（`v1` を残す期間と読み方）、お知らせの必須（移行のお知らせと `specdojo update`）の言い直しである。固有の情報は CHANGELOG に書く中身だけなので、それを基本方針へ移せば表は削れる。``
- F007 \[minor/vp-arc-conciseness; line=75; anchor=``"- 互換を壊す変更を `v1` のまま入れない（既存の利用者の検査が突然落ちるため）。"``; cause=document\]: ``禁止事項の「互換を壊す変更を `v1` のまま入れない」「凍結した `v1` に必須キーを足さない」「お知らせを付けずに `v2` を同梱しない」は、規範本体の must と凍結の規則を裏返しただけである。規範本体にない違反例に絞るか、まとめる余地がある。``
- F008 \[minor/vp-dev-implementation-readiness; line=62; anchor=``"- 同じ版で `v1` と `v2` の両方を使える間は、お知らせを `versions.below` で打ち切らず、`v1` が残る間は出し続ける。"``; cause=document\]: ``「`versions.below` で打ち切らず、`v1` が残る間は出し続ける」の「`v1` が残る」が、パッケージの同梱を指すのか利用者の参照を指すのか分からない。「残す期間は `versions.below` に合わせる」という規則と合わせて読んでも `versions.below` に置く版（`v1` を削除する版など）が一意に決まらないため、値の決め方を 1 つに書く必要がある。``
- F009 \[minor/vp-dev-change-impact; line=54; anchor=``"- VS Code 用の設定（`devcontainer` の scaffold が書く `yaml.schemas`）と、`$ref` で他の schema を指す schema も同じ版へ揃える。"``; cause=document\]: `` `v2` を足すときに揃える対象に、CLI 本体の `schemas/v1/` の直書き（`src/schedule/schedule.ts`・`src/grade/result.ts`・`src/catalog/plan.ts`・`src/register/events.ts` など）と `package.json` の `validate:schema:*` が挙がっていない。このままだと、生成する modeline と検査が `v1` に残る。 ``
- F010 \[minor/vp-dev-testability; line=24; anchor=``"次の変更は `v1` のまま行う（must）。既存の文書・YAML が、変更前後のどちらの schema でも検査を通ることを条件とする。"``; cause=document\]: ``「既存の文書・YAML が変更前後のどちらの schema でも検査を通ること」を条件にしているが、schema を変えた人がどのコマンド（`npm run validate:schema`・`npm run lint:fm` など）と対象で確かめるかがなく、互換の判定を再現できない。``
- F011 \[major/vp-qe-done-criteria; line=59; anchor=``"- 版を上げるときは、`templates/notices/<id>.yaml` に移行のお知らせを必ず足す（must）。`applies_when` には `v1` を参照するファイルが残っていることを宣言的に書き、`versions.min` は `v2` を同梱する版にする。"``; cause=document\]: ``完了条件「記述が今の実装・schema・ほかの正本と食い違わないこと」を満たしていない。`applies_when` で `v1` の参照の残りを判定する規則と、`specdojo update` が移行スクリプトを行うとする記述が、現在の notice schema と update の実装に合わず、未対応である旨の明示もない。``
- F012 \[minor/vp-qe-verifiability; line=29; anchor=``"| `enum` への値の追加                                    | 互換。読み手が未知の値を許す場合に限る。          |"``; cause=document\]: `` `enum` への値の追加は「読み手が未知の値を許す場合に限る」とあるが、許さない場合に `v2` へ上げるのかが「`v2` に上げる変更」に書かれていない。「読み手」が古い CLI か検査か生成かも示されないため、判定が分かれる。 ``
- F013 \[minor/vp-qe-omissions-consistency; line=41; anchor=``"- 上のいずれかを避けるために `v1` へ「暫定の例外」を足すのは禁止とする。"``; cause=document\]: ``「次のいずれかに当たる変更は `v2` に上げる」の一覧に、「`v1` へ暫定の例外を足すのは禁止」という禁止事項が混ざっている。一覧の条件として読むと意味が通らないため、一覧の外か禁止事項の章へ移す必要がある。``
- F014 \[minor/vp-ux-readability; line=33; anchor=``"| 必須キーの追加で、既存の文書を直す移行を同じ版内で行う | 不可。下の「`v2` に上げる変更」に該当する。       |"``; cause=document\]: ``「`v1` のまま行う」変更の表に「必須キーの追加…不可」の行が 1 つだけ混ざっている。表の見出しだけを見た読者が許される変更と取り違えるため、「`v2` に上げる変更」の例へ移すとよい。``
- F015 \[minor/vp-ux-user-flow; line=59; anchor=``"- 版を上げるときは、`templates/notices/<id>.yaml` に移行のお知らせを必ず足す（must）。`applies_when` には `v1` を参照するファイルが残っていることを宣言的に書き、`versions.min` は `v2` を同梱する版にする。"``; cause=document\]: ``お知らせの `applies_when`・`versions`・`steps` の書き方を定める正本（`notice.schema.yaml`、`specdojo:command-reference` の「移行のお知らせ（notice）」）へのリンクが本文に 1 つもない。イベントの版を扱う `specdojo:record-event-versioning-guide` への案内もなく、読者が定義の参照先を自分で探すことになる。``
- F016 \[minor/vp-ux-language-consistency; line=48; anchor=``"- `v1` を削除する版は CHANGELOG の「破壊的変更」に載せ、削除前に `doctor` が `v1` の参照の残りを報告できる状態にする。"``; cause=document\]: ``移行に関わる記載先が、版を上げるときは「移行の注意」、`v1` を削除するときは「破壊的変更」と分かれているが、使い分けの説明がない。`specdojo:docs-structure-guide` は各版の移行の注意を「移行の注意」に書くと定めているため、見出しをそろえるか、併記の要否を書く必要がある。``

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
