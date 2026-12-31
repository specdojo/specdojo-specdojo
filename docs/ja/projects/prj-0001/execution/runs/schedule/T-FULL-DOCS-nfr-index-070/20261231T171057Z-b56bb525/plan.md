---
specdojo:
  id: prj-0001:xep-t-full-docs-nfr-index-070-20261231t171057z-b56bb525
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-nfr-index-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-index.md
---

# Edit Plan: T-FULL-DOCS-nfr-index-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 非機能要件（全体構成）
- `depends_on`:
  - [[prj-0001:prj-comparison-of-alternatives]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 非機能要件を8カテゴリに分冊管理し、測定可能・検証可能な形で一元化する
- `path`: `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-nfr-index-070/20261231T171057Z-b56bb525/result.md`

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

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/nfr-index-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-purpose-alignment; line=5; anchor=`"本書は、SpecDojo（CLI、agent の実行と runner、文書の検査と生成、VS Code 拡張）の非機能要件を 8 カテゴリの分冊に分けたときの入口であり、各分冊と、検証・運用・判断記録への導線を示す。"`; cause=document\]: `非機能要件を定める根拠（プロジェクト目的、成果物カタログが挙げる prj-comparison-of-alternatives の D-01 評価軸など）への参照がなく、各カテゴリを扱う必要性を上位文書から説明できない。`
- F002 \[major/vp-po-decision-readiness; line=9; anchor=``"書かれている分冊は `nfr-security-safety` だけである。ほかの 7 分冊は未作成で、本書はその要求・基準値を定めない。未作成のカテゴリの要求は、分冊ができるまで要件として扱わない。"``; cause=document\]: `7分冊が未作成で要件として扱わないとするだけで、整備の優先順位、判断の時期、未整備の間の影響がなく、PO が全体方針を承認・保留・差し戻しのどれにするか判断できない。`
- F003 \[minor/vp-pm-plan-feasibility; line=11; anchor=`"## 2. カテゴリ一覧（8カテゴリ）"`; cause=document\]: `未作成の7分冊について着手の順序、依存、判断の時期が示されておらず、タスク化と順序付けに使いにくい。`
- F004 \[minor/vp-pm-dependency-risk; line=70; anchor=`"[[sysd-cross-cutting-policy|システム設計横断ルール]] の「未決事項と公開前確認」の Q1〜Q3 は、上限値と観測の目標を本書の分冊へ接続することを求めている。受ける分冊が未作成のため、接続はまだない。"`; cause=document\]: `Q1〜Q3 の接続先となるカテゴリと、未接続で影響を受ける作業（retry や時間制御の変更など）が示されず、依存の影響を判断できない。`
- F005 \[minor/vp-pm-control-reporting; line=70; anchor=`"[[sysd-cross-cutting-policy|システム設計横断ルール]] の「未決事項と公開前確認」の Q1〜Q3 は、上限値と観測の目標を本書の分冊へ接続することを求めている。受ける分冊が未作成のため、接続はまだない。"`; cause=document\]: `Q1〜Q3 の未接続を課題として書くだけで、追跡する登録簿の項目や対応方針がない。`
- F006 \[minor/vp-ba-business-value; line=17; anchor=`"| 信頼性         | 障害の抑止と誤動作の防止                                                             | 故障率、MTBF、エラー率                                                 | 未作成     |"`; cause=document\]: `機密性・安全性以外のカテゴリは一般的な目的だけで、SpecDojo の利用者や貢献者のどの業務課題に応えるかを説明できない。`
- F007 \[major/vp-ba-requirements-completeness; line=11; anchor=`"## 2. カテゴリ一覧（8カテゴリ）"`; cause=kata:rulebook; location=`nfr-index-rulebook「5. 本文要件」の見出し表と「6.2. カテゴリ一覧（8カテゴリ）」（目的と代表指標だけを求め、優先度を求めていない）`\]: `カテゴリの優先度がどこにも示されておらず、利用者視点でどの非機能要件を重視するかを確認できない。`
- F008 \[major/vp-arc-cross-document-consistency; line=57; anchor=``"検証先の `cbt-contracts`（「サービスの品質」の行）、テストの段と頻度を定める `cbt-policy`、受入条件の `sac-*` は、どれも未作成である。できたときは、行を分冊の文書 ID と要件 ID で識別し、要求と基準値を転記しない。"``; cause=document\]: `「sac-* はどれも未作成」は、実在する sac-security-safety（docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md、SAC-SEC-01〜18）および nfr-security-safety の関連ドキュメント導線の参照と矛盾する。`
- F009 \[major/vp-arc-technical-constraints; line=18; anchor=`"| 可用性         | 稼働の継続                                                                           | 稼働率、RTO、RPO                                                       | 未作成     |"`; cause=document\]: `技術前提（手元で動く CLI と runner であること、実行環境が受け持つ範囲など）がないまま稼働率・RTO・RPO などを代表指標に挙げており、実現可能性の前提として参照すると常駐サービスの要件と誤読しうる。`
- F010 \[major/vp-arc-conciseness; line=15; anchor=`"| カテゴリ       | 目的                                                                                 | 代表指標                                                               | 分冊の状態 |"`; cause=document\]: `「7分冊は未作成」を概要、カテゴリ一覧の状態の列、分冊一覧の備考、導線表の4か所で言い直しているため、状態は1か所にまとめる。`
- F011 \[minor/vp-arc-conciseness; line=61; anchor=`"| 信頼性         | （なし）。分冊が未作成                                                                                     | （なし）。分冊が未作成                                                                                                                 | （なし）。分冊が未作成                                                                                                               |"`; cause=document\]: `導線表の未作成7カテゴリは「（なし）。分冊が未作成」を21セルで繰り返しており、1行の注記にまとめられる。`
- F012 \[major/vp-dev-implementation-readiness; line=43; anchor=``"分冊を変えるときは、本書を最初に更新する。`sac-*` と `cbt-contracts` は未作成のため、できるまでは下表の該当する更新と完了条件を保留し、保留したことを変更の記録に残す。"``; cause=document\]: `sac-security-safety が実在するのに「sac-* は未作成のため更新と完了条件を保留する」と指示しており、分冊の改定時に受入条件の更新が漏れる。`
- F013 \[major/vp-dev-change-impact; line=43; anchor=``"分冊を変えるときは、本書を最初に更新する。`sac-*` と `cbt-contracts` は未作成のため、できるまでは下表の該当する更新と完了条件を保留し、保留したことを変更の記録に残す。"``; cause=document\]: `機密性・安全性の要件を変えると影響を受ける sac-security-safety が、未作成扱いのため影響範囲から外れる。`
- F014 \[major/vp-qe-done-criteria; line=1; anchor=`"# SpecDojo 非機能要件インデックス"`; cause=document\]: `完了条件のうち優先度の確認、全体方針の承認、技術的前提、テスト計画の起点が満たされておらず、未充足であることの明示もない。`
- F015 \[minor/vp-qe-verifiability; line=19; anchor=`"| 保守性         | 変更と復旧のしやすさ                                                                 | MTTR、変更リードタイム、ログの粒度                                     | 未作成     |"`; cause=document\]: `代表指標の「ログの粒度」は測る量と単位が定まらず、合否の判定に使えない。`
- F016 \[major/vp-qe-omissions-consistency; line=65; anchor=``"| 機密性・安全性 | `sac-security-safety`、`cbt-contracts` の `nfr-security-safety` / 各要件 ID の行（どちらも未作成。仮置き） | `opd-access-management`、`opr-incident-response`（どちらも未作成）。当面は [[specdojo:exec-config-guide\\|exec設定ガイド]] の案内を使う | [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria\\|PJR-K34B]]（受け持ちの分担、守りの 4 種類、新しい抜け道への対応の基準） |"``; cause=document\]: `機密性・安全性の検証の導線が sac-security-safety を「未作成。仮置き」としており、実在する受入条件への参照が欠けている。`
- F017 \[minor/vp-ux-readability; line=70; anchor=`"[[sysd-cross-cutting-policy|システム設計横断ルール]] の「未決事項と公開前確認」の Q1〜Q3 は、上限値と観測の目標を本書の分冊へ接続することを求めている。受ける分冊が未作成のため、接続はまだない。"`; cause=document\]: `Q1〜Q3 が何の論点かの説明がなく、初見の読者には影響が分からない。`
- F018 \[major/vp-ux-user-flow; line=65; anchor=``"| 機密性・安全性 | `sac-security-safety`、`cbt-contracts` の `nfr-security-safety` / 各要件 ID の行（どちらも未作成。仮置き） | `opd-access-management`、`opr-incident-response`（どちらも未作成）。当面は [[specdojo:exec-config-guide\\|exec設定ガイド]] の案内を使う | [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria\\|PJR-K34B]]（受け持ちの分担、守りの 4 種類、新しい抜け道への対応の基準） |"``; cause=document\]: `実在する sac-security-safety が wikilink でなく「未作成」と示され、読者が受入条件へ到達できない。`
- F019 \[minor/vp-ops-release-readiness; line=57; anchor=``"検証先の `cbt-contracts`（「サービスの品質」の行）、テストの段と頻度を定める `cbt-policy`、受入条件の `sac-*` は、どれも未作成である。できたときは、行を分冊の文書 ID と要件 ID で識別し、要求と基準値を転記しない。"``; cause=document\]: `下位文書の有無の記述が現状と合っておらず、ready 化の前に直す必要がある。`
- F020 \[major/vp-ops-operability; line=43; anchor=``"分冊を変えるときは、本書を最初に更新する。`sac-*` と `cbt-contracts` は未作成のため、できるまでは下表の該当する更新と完了条件を保留し、保留したことを変更の記録に残す。"``; cause=document\]: `更新手順が実在する受入条件の更新を保留させるため、この手順どおりに運用すると分冊と sac-security-safety の基準がずれる。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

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

owner として達成する狙い:

- 技術的制約・実現可能性の前提として参照できること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 非機能要件のカテゴリ構成と優先度が業務観点で確認できること
- [PO] 非機能要件の全体方針を承認できること
- [QE] 非機能テスト計画の起点として参照できること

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
