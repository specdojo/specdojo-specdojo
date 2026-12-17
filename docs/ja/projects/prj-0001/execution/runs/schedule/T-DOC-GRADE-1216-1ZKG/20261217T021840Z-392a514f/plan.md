---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-1zkg-20261217t021840z-392a514f
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-1ZKG
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/deliverables-reference.md
---

# Edit Plan: T-DOC-GRADE-1216-1ZKG

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: 成果物リファレンス
- `depends_on`:
  - [[specdojo:reference-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 成果物の種類・目的・対応する型を一覧にする
- `path`: `cli:docs/ja/specdojo/references/deliverables-reference.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-1ZKG/20261217T021840Z-392a514f/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=157; anchor=``"| タスク実行ワークスペース | Task Execution Workspace | `execution/exec/` | `specdojo` コマンドによるタスク実行とイベント記録を管理する | タスク定義、実行結果、イベントログ、実行ロック | — |"``; cause=document\]: `` `execution/exec/` の主な内容に「タスク定義、実行結果」とあるが、specdojo:docs-structure-guide と specdojo:directory-layout-reference は plan・result の置き場を `execution/runs/＜出どころ＞/＜項目 ID＞/＜run ID＞/`、`execution/exec/` を events と .locks の置き場としている。読者が実行結果を誤った場所で探すため、`execution/runs/` の行を加え、`execution/exec/` の内容をイベントログと実行ロックに改める。 ``
- F002 \[minor/vp-arc-conciseness; line=304; anchor=`"- **System Design Index**：設計のSSOT（OpenAPI / AsyncAPI / migration / job定義 / config schema 等）への導線"`; cause=document\]: ``システム設計の冒頭の箇条書き4件（Index・Critical Flows・Cross-cutting Policy・Design System）は、直後の表の `目的` と `主な内容` をほぼ言い直している。さらに「コードに寄せる」方針も章の冒頭と後段の補足で2回述べている。箇条書きを削り、方針の説明を1か所にまとめても判断情報は失われない。``
- F003 \[minor/vp-dev-testability; line=14; anchor=``"- ドキュメント名は rulebook へのリンクです。`型` 列は rulebook の frontmatter の宣言から生成し、整備済みの型を文書へのリンクで示します。凡例は ru＝rulebook、sa＝sample、te＝template、re＝recipe で、未整備は `—`、不要と宣言した型は表示しません。"``; cause=document\]: `` `型` 列を rulebook の frontmatter から生成すると述べているが、鮮度を確かめる `npm run check:kata-column`（`specdojo index kata-column —check`）への案内がない。rulebook の宣言を変えた人が列の古さを検査できるよう、コマンドリファレンスの該当節への参照を添える。 ``
- F004 \[major/vp-qe-done-criteria; line=314; anchor=``"| 全体構成（リンク集） | System Design Index | `sysd-index` | システム設計のSSOTへの導線を1箇所に集約し、設計情報を迷子にしない | 内部API定義（OpenAPI等）/イベント定義（AsyncAPI等）/DBスキーマ（migration等）/バッチ定義（workflow/cron等）/設定スキーマ（config schema等）/コード配置規約（モジュール境界） | — |"``; cause=document\]: `DC-002 と DC-003 が未充足である。システム設計3種の型が未整備と表示され、判断基準の参照先の節も存在しないため、読者は本文と参照先だけでシステム設計の成果物を作る作業を終えられない。rulebook へのリンクと参照先の節名を現状に合わせる。`
- F005 \[major/vp-qe-omissions-consistency; line=314; anchor=``"| 全体構成（リンク集） | System Design Index | `sysd-index` | システム設計のSSOTへの導線を1箇所に集約し、設計情報を迷子にしない | 内部API定義（OpenAPI等）/イベント定義（AsyncAPI等）/DBスキーマ（migration等）/バッチ定義（workflow/cron等）/設定スキーマ（config schema等）/コード配置規約（モジュール境界） | — |"``; cause=document\]: `` `sysd-index`・`sysd-critical-flows`・`sysd-cross-cutting-policy` の3行は rulebook へのリンクがなく型の列も `—` だが、3種とも rulebook（status: ready）・sample・template・recipe が実在する。凡例に従うと未整備と誤読されるため、ドキュメント名を各 rulebook へのリンクにして型の列を再生成する。 ``
- F006 \[major/vp-qe-omissions-consistency; line=325; anchor=``"カテゴリ別に何を SSOT とし、何を個別ドキュメントとして書かないかの判断基準は [システム設計-全体構成 作成ルール](../rulebooks/sysd-index-rulebook.md) の `カテゴリ別の書き分け方針` を正本とします。"``; cause=document\]: ``判断基準の正本として `sysd-index-rulebook` の `カテゴリ別の書き分け方針` を挙げているが、この節は同 rulebook に存在せず、同梱文書のどこにも見つからない。読者が個別文書にしない範囲の根拠を確かめられないため、実在する節へ参照を直すか、正本側に基準を置いてから参照する。``
- F007 \[major/vp-qe-omissions-consistency; line=385; anchor=``"| [運用方針・設計](../rulebooks/opd-rulebook.md) | Operations Policy and Design | `opd-index` | 切替後の恒常運用を「あるべき姿」として定義し、運用品質（SLO/SLA・責任分界・統制）をSSOT化する | 運用の範囲・前提／SLO・SLA・KPI／体制・責任分界（RACI・当番・エスカレーション）／監視・アラート方針（指標・閾値・通知先・初動）／障害対応方針（優先度・停止判断・周知）／変更管理（リリース・設定変更・承認・ロールバック）／バックアップ・リストア方針（RTO/RPO）／権限・アカウント運用（棚卸し・監査ログ）／定期運用方針（バッチ・点検）／問い合わせ運用方針（窓口・分類・SLA）／関連ドキュメント導線（**opr-index/otp-index/cop-index** 等） | [ru](../rulebooks/opd-rulebook.md) — |"``; cause=document\]: `` `opd-index` の行が `opd-rulebook` へリンクしているが、同 rulebook は対象を `opd-＜term＞` だけとし、`opd-index` は `opd-index-rulebook` を正本とすると明記している。誤った規則を引くことになるため、`opd-index` の行を `opd-index-rulebook` へ向け、分冊の `opd-＜term＞` は別の行にする。 ``
- F008 \[major/vp-qe-omissions-consistency; line=9; anchor=`"- SpecDojo で扱うプロジェクト成果物とプロダクト成果物の全種別"`; cause=document\]: ``対象範囲を「全種別」としているが、非推奨でない rulebook を持つ `cdfd-overview`（全体概要）、`sysd-＜term＞`（個別システム設計）、`pm-orchestrator-playbook`（オーケストレーター運用メモ）の行がない。一覧にない成果物は存在しないと誤解されるため、行を追加するか対象範囲の宣言を実態に合わせる。``
- F009 \[minor/vp-qe-omissions-consistency; line=125; anchor=``"| [リスク登録簿](../rulebooks/pm-risk-register-rulebook.md) | Risk Register | `pm-risk-register` | `type=risk` の登録項目を抽出してリスク管理ビューを提供する | リスク ID、発生確率、影響度、対応策、担当、ステータス | [ru](../rulebooks/pm-risk-register-rulebook.md) [sa](../samples/pm-risk-register-sample.md) [te](../templates/pm-risk-register-template.md) — |"``; cause=document\]: ``リスク登録簿・課題ログ・変更要求ログがリンクする rulebook は3件とも status が deprecated で、単独の登録簿は書かず `register build` の生成ビューを使う扱いだが、表にも後続の文にもその注記がない。手で書く成果物と誤解されないよう、非推奨の rulebook であることと生成ビューであることを示す。``
- F010 \[minor/vp-ux-readability; line=385; anchor=``"| [運用方針・設計](../rulebooks/opd-rulebook.md) | Operations Policy and Design | `opd-index` | 切替後の恒常運用を「あるべき姿」として定義し、運用品質（SLO/SLA・責任分界・統制）をSSOT化する | 運用の範囲・前提／SLO・SLA・KPI／体制・責任分界（RACI・当番・エスカレーション）／監視・アラート方針（指標・閾値・通知先・初動）／障害対応方針（優先度・停止判断・周知）／変更管理（リリース・設定変更・承認・ロールバック）／バックアップ・リストア方針（RTO/RPO）／権限・アカウント運用（棚卸し・監査ログ）／定期運用方針（バッチ・点検）／問い合わせ運用方針（窓口・分類・SLA）／関連ドキュメント導線（**opr-index/otp-index/cop-index** 等） | [ru](../rulebooks/opd-rulebook.md) — |"``; cause=document\]: ``型の列は不要と宣言した型を省き、未整備を種類のない `—` で示すため、「ru の後に — が1つ」の表示では sample・template・recipe のどれが未整備か判別できない。未整備の記号に種類を添えるなど、どの型がないかを行だけで読めるようにする。``
- F011 \[minor/vp-ux-user-flow; line=325; anchor=``"カテゴリ別に何を SSOT とし、何を個別ドキュメントとして書かないかの判断基準は [システム設計-全体構成 作成ルール](../rulebooks/sysd-index-rulebook.md) の `カテゴリ別の書き分け方針` を正本とします。"``; cause=document\]: ``リンク先の rulebook を開いても案内された節名 `カテゴリ別の書き分け方針` が見つからず、個別文書として書かない範囲を調べる読者がそこで情報を見失う。到達できる節名に直す。``
- F012 \[minor/vp-ux-language-consistency; line=354; anchor=``"| [非機能要件 / 性能](../rulebooks/nfr-performance-rulebook.md) | Non-functional Requirements / Performance | `nfr-performance` | 応答性と処理能力を定義する | P95/P99レイテンシ、RPS(吞吐量)、リソース効率 | [ru](../rulebooks/nfr-performance-rulebook.md) [sa](../samples/nfr-performance-sample.md) — — |"``; cause=document\]: `性能の主な内容にある「RPS(吞吐量)」は日本語の用語として通じにくい中国語表記である。「RPS（スループット）」などに改め、同じ行の「処理能力」と対応が分かるようにする。`
- F013 \[minor/vp-ux-language-consistency; line=226; anchor=``"| [業務データ辞書 / 業務データ辞書](../rulebooks/bdd-rulebook.md) | Business Data Dictionary | `bdd-<term>` | データの意味や構造に関する共通理解を作る | 業務上の管理単位（エンティティ）とその属性（項目）の論理名・物理名・説明・制約 など | [ru](../rulebooks/bdd-rulebook.md) [sa](../samples/bdd-sample.yaml) |"``; cause=document\]: `「業務データ辞書 / 業務データ辞書」と分類名と成果物名が同じ語で並び、誤記か階層の表示か判別しにくい。個別成果物は「業務データ辞書」だけにするか、分類側の名称を変えて区別する。`
- F014 \[minor/vp-ops-operability; line=14; anchor=``"- ドキュメント名は rulebook へのリンクです。`型` 列は rulebook の frontmatter の宣言から生成し、整備済みの型を文書へのリンクで示します。凡例は ru＝rulebook、sa＝sample、te＝template、re＝recipe で、未整備は `—`、不要と宣言した型は表示しません。"``; cause=document\]: `` `型` 列を更新するコマンド（`specdojo build —only index`）への導線がなく、保守する人が生成列を手で直すおそれがある。コマンドリファレンスの index の節への参照を1つ添える。 ``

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
