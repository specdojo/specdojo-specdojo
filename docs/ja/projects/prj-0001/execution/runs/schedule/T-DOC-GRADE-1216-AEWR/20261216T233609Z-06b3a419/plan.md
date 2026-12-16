---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-aewr-20261216t233609z-06b3a419
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-AEWR
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md
---

# Edit Plan: T-DOC-GRADE-1216-AEWR

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての _TODO_ などの目印は残してよい。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: 人と組織の定義標準
- `depends_on`:
  - [[specdojo:standard-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: ロール・メンバー・担当・RACI の定義の書き方を定める
- `path`: `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-AEWR/20261216T233609Z-06b3a419/result.md`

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

- F001 \[minor/vp-ba-requirements-completeness; line=5; anchor=`"## 1. 目的"`; cause=document\]: ``「目的」に適用範囲と対象外の記述がなく、本標準がどの成果物（`pm-organization.md`・`pm-roles.yaml`・`pm-members.yaml`・`.specdojo/agent-members.yaml`・`pm-raci.md`・Schedule など）に適用され、何を各 rulebook・schema に委ねるのかを冒頭で確認できない。standard-authoring-standard.md が必須とする「目的・適用範囲」に合わせて明示する。``
- F002 \[major/vp-arc-cross-document-consistency; line=97; anchor=`"specdojo exec T-SCOPE-010 --by ba-agent"`; cause=document\]: ``本文の `specdojo exec T-SCOPE-010 —by ba-agent` は、command-reference.md の `specdojo exec claim —project prj-0001 —task ＜task-id＞ —by agent-1` および `specdojo exec —help` のサブコマンド一覧と食い違い、記載どおりに実行できない。「用語定義」の Executor にある `specdojo exec —by ＜nickname＞` も含め、現行のコマンド形に直す。``
- F003 \[minor/vp-arc-cross-document-consistency; line=276; anchor=``"| `members[].roles`              | 任意 | 対応する Role code のリスト。兼務の場合は複数記載する。汎用 agent は `[]` 可 |"``; cause=document\]: ``本文は `members[].roles` を「任意」で「汎用 agent は `[]` 可」とするが、docs/specdojo/schemas/v1/pm-members.schema.yaml は `roles` を必須とし、specdojo:pm-members-rulebook は人間 member に 1 件以上を求めて `roles: []` を禁止している。必須に直し、人間専用の表から汎用 agent の説明を外す。``
- F004 \[minor/vp-arc-cross-document-consistency; line=353; anchor=``"- Schedule の `owner` は、`pm-organization.md` に存在する Role code でなければならない。"``; cause=document\]: ``本文は Schedule の `owner` の照合先を `pm-organization.md` だけとするが、docs/specdojo/schemas/v1/sch-common.schema.yaml は「Must exist in pm-roles.yaml」とし、CLI の schedule 生成も `pm-roles.yaml` で検査する。採用判断の正本と機械検査の照合先の関係を示す。``
- F005 \[minor/vp-arc-technical-constraints; line=265; anchor=``"`pm-members.yaml` は、人間の実行主体の machine-readable な一覧を project ごとに管理する。agent の実行定義は repository 共通の `.specdojo/agent-members.yaml` に置き、CLI は両者を検証・合成して利用する。"``; cause=document\]: `` `pm-members.yaml` のフィールド一覧を本文に持ちながら、正本である `pm-members.schema.yaml`・`agent-members.schema.yaml`・`pm-roles.schema.yaml` への参照が文書全体に一つもなく、型・許可値・必須性をどこで確かめるかが分からない。各 schema を正本として参照する。 ``
- F006 \[major/vp-arc-conciseness; line=420; anchor=`"## 12. 禁止事項"`; cause=document\]: ``「禁止事項」の大半が「整合性ルール」の裏返しで、`owner` に nickname を書かない判断は「基本方針」「`owner` と `—by` の違い」「整合性ルール」「禁止事項」の 4 か所、agent に最終承認を持たせない判断と `I` を `owner` にしない判断はそれぞれ 3 か所で言い直されている。規範を 1 か所にまとめ、残りは削るか章タイトルでの参照に置き換える。``
- F007 \[minor/vp-arc-conciseness; line=231; anchor=`"## 5. 用語定義"`; cause=document\]: `「用語定義」の Role・Member・owner・Executor・Stakeholder・RACI の 6 行は「目的」の概念表と同じ定義の再掲である。一方の表に統合し、固有の項目（Role code・nickname・roles）だけを足せば判断情報は失われない。`
- F008 \[minor/vp-arc-conciseness; line=192; anchor=`"| Role code          | 採用   | 扱い                                           |"`; cause=document\]: `中規模・大規模のロール構成表の「扱い」列は「標準ロール」の責務列のほぼ写しで、固有の情報は「採用」列だけである。規模別の採用区分を 1 つの表にまとめ、責務は「標準ロール」に任せる。`
- F009 \[major/vp-dev-implementation-readiness; line=70; anchor=````"```yaml"````; cause=document\]: `` `pm-members.yaml` の説明に続く記述例が、人間の `po` と `type: agent` の `ba-agent`・`copilot` を同じ `members` に並べている。写すと schema（`type` は `human` 固定）と CLI の名簿読み込みの両方で拒否される。人間は `pm-members.yaml`、agent は `.specdojo/agent-members.yaml` の例に分ける。 ``
- F010 \[minor/vp-dev-implementation-readiness; line=371; anchor=````"```yaml"````; cause=document\]: ``「最小構成例」の `pm-members.yaml` に、本文の表が必須とする `version`・`project_id` と、schema が必須とする `id`・`type`・`status`・`title`・`rulebook` がなく、そのままでは検証を通らない。必須キーを補うか、抜粋と明記して specdojo:pm-members-template を参照する。``
- F011 \[minor/vp-dev-change-impact; line=409; anchor=`"| 更新トリガー                           | 見直し対象                                                |"`; cause=document\]: ``「見直し条件」の見直し対象に `pm-roles.yaml` がない。採用ロールの変更は `pm-organization.md` から `pm-roles.yaml` へ転記され、CLI の `owner` 検査に効くため、追従先として明示しないと更新漏れで schedule 生成が失敗する。``
- F012 \[minor/vp-dev-testability; line=351; anchor=`"## 9. 整合性ルール"`; cause=document\]: ``「整合性ルール」に、schema・CLI が機械検査する規約（nickname の一意性、`owner` の Role code の存在など）と人が照合する規約の区別がなく、検証方法への参照もない。確認手順を持つ specdojo:pm-members-rulebook と specdojo:pm-roles-rulebook への参照を添える。``
- F013 \[major/vp-qe-done-criteria; line=97; anchor=`"specdojo exec T-SCOPE-010 --by ba-agent"`; cause=document\]: ``完了条件 DC-002（今の実装・schema・ほかの正本と食い違わないこと）を満たさない。`specdojo exec` の例、`type: agent` を含む member の例、`members[].roles` の必須性が現行の CLI と schema に反しているため、これらを現行仕様に合わせる。``
- F014 \[minor/vp-qe-done-criteria; line=420; anchor=`"## 12. 禁止事項"`; cause=document\]: `完了条件 DC-001 について、「禁止事項」の各項目に standard-authoring-standard.md が求める違反例または理由がほとんど添えられていない。理由の列を持つ表にするなどして判定できる形にする。`
- F015 \[minor/vp-qe-verifiability; line=317; anchor=`"最小運用では 1 のみでよい。標準運用以上では 2 から 6 も適用する。"`; cause=document\]: `「最小運用」「標準運用以上」「拡張運用」が定義されず、「規模別の採用パターン」の小規模・中規模・大規模との対応も示されていない。RACI を使うべきか、担当展開の 2〜6 を適用すべきかを判定できず、「中規模以上では RACI の導入を検討する」と「標準運用以上で使用する」の強さも揃わない。区分を規模に統一するか対応を定義する。`
- F016 \[major/vp-qe-omissions-consistency; line=68; anchor=``"Member がどの Role に対応するかは、`roles` フィールドで表す。`pm-members.yaml` では `owner` という名前を使わない。"``; cause=document\]: ``「Member 側では `role` を使う」は `pm-members.yaml` の記法として agent を含む例と `roles: []` の汎用 agent を示すが、「ファイル別の責務」は `pm-members.yaml` を人間専用、`members[].type` を `human` 固定、agent は `.specdojo/agent-members.yaml` としており、同じ文書内で矛盾する。名簿の分離に合わせて前者を直す。``
- F017 \[minor/vp-qe-omissions-consistency; line=247; anchor=``"### 6.1. `pm-organization.md`"``; cause=document\]: ``「整合性ルール」が `members[].roles` の照合先とする `pm-roles.yaml` が、「ファイル別の責務」にも大規模の併用文書の表にも出てこない。`pm-organization.md` との役割の違い（採用判断の正本と機械可読な転記先）を含めて責務を追加する。``
- F018 \[minor/vp-ux-readability; line=3; anchor=`"People and Organization Definition Standard"`; cause=document\]: `英語名の直下に目的・概要（1〜3 文）がなく、読者は「目的」を読み進めるまで何を定める標準かが分からない。standard-authoring-standard.md に従い、主旨と使う場面を短く置く。`
- F019 \[minor/vp-ux-user-flow; line=247; anchor=``"### 6.1. `pm-organization.md`"``; cause=document\]: ``「ファイル別の責務」が `pm-organization.md`・`pm-members.yaml`・`pm-raci.md`・`prj-stakeholder-register.md` を挙げながら、対応する rulebook へのリンクを持たない。「communication 関連文書」は具体的なファイル名もないため、次に開く文書へ進めない。各 rulebook への wikilink を添える。``
- F020 \[minor/vp-ux-language-consistency; line=64; anchor=``"### 2.3. Member 側では `role` を使う"``; cause=document\]: ``member のフィールド名が、見出し「Member 側では `role` を使う」、「`ba-agent` の `role` も `BA`」、「最小構成例」では `role`、本文の規約・表・schema では `roles` と揺れている。実在するキーは `roles` だけなので統一する。``
- F021 \[minor/vp-ops-operability; line=418; anchor=`"| 実行ログに存在する nickname の変更要求 | 変更せず、新 nickname 追加または無効化で対応              |"`; cause=document\]: ``nickname の変更要求に「新 nickname 追加または無効化で対応」とするが、無効化（`disabled`）は agent 名簿だけにあり、`pm-members.schema.yaml` の人間 member には使えない。agent の旧名を新名へつなぐ `aliases` にも触れていない。人間と agent で対応を分けて書く。``
- F022 \[minor/vp-ops-agent-boundary; line=347; anchor=``"| 技術方針の最終決定           | 原則不可   | `ARC`             |"``; cause=document\]: `技術方針・品質基準の最終決定とリリース可否判断が agent 委任「原則不可」で、例外条件が書かれていないため、agent に最終判断を任せられる場合があると読める。「agent に最終承認責任を持たせない」規約に合わせて「不可」とし、最終判断の列も対応 Role の人間と明示する。`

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
