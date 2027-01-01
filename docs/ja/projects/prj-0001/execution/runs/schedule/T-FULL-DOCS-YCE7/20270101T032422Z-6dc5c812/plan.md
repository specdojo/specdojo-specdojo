---
specdojo:
  id: prj-0001:xep-t-full-docs-yce7-20270101t032422z-6dc5c812
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-YCE7
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md
---

# Edit Plan: T-FULL-DOCS-YCE7

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 概念クラス図（プロジェクトの立上と計画）
- `depends_on`:
  - [[bdd-project-config]]
  - [[bdd-operations-config]]
  - [[bdd-register-entry]]
  - [[bdd-deliverables-catalog]]
  - [[bdd-schedule-strategy]]
  - [[bdd-schedule-track]]
- `based_on`（対象成果物の frontmatter）: [[bdd-register-entry]]
- 個票の `入力`: なし
- `overview`: プロジェクトの立上と計画に関わるエンティティ間の関係を図で定義する
- `path`: `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-YCE7/20270101T032422Z-6dc5c812/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **BA（Business Analyst）**
- 責務: 仕様を書く人と読む人の利用者視点から、文書体系への要求、利用場面、受入条件を整理する。

このロールが重視するレビュー観点:

- 業務価値との対応: 主要な定義・判断がどの対象者のどの業務課題・期待価値に応えるかを説明でき、主要な成果・方針がその目的に対応しているか。
- 要件・受入条件の充足: 要件、受入条件、対象範囲、対象外が利用者視点で確認できる粒度になっているか。
- 関係者・利用場面の明確性: 関係者、利用場面、合意対象が読み取れるか。文書を確かめる・承認する役割の割り当ては本文に求めない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/ccd-mermaid-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/ccd-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-ba-requirements-completeness; line=66; anchor=`"計画タスク \"0..*\" --> \"1\" 担当ロール : 主担当とする"`; cause=document\]: `マイルストーンと担当ロールの関連がありません。節目は任意の owner（Role code）を持つため、「マイルストーン 0..* 対 0..1 担当ロール」の関連を図と関連表に追加するか、扱わない理由を対象外に明記してください。`
- F002 \[minor/vp-ba-requirements-completeness; line=91; anchor=``"| 計画トラック - マイルストーン     | 親子     | `0..1` 対 `0..*` | トラック内の節目を構成する | トラックの計画には、その中の節目を任意で置ける（`docs/specdojo/schemas/v1/sch-track.schema.yaml` の `milestones`）。プロジェクトのマイルストーン計画に集める節目は、戦略から生成したものも含めてトラックの構成に含めないため、トラック側は0件または1件とする。 |"``; cause=document\]: ``「プロジェクトのマイルストーン計画」に節目を集めると書いていますが、この計画は図のクラスにも対象外にもありません。`bdd-schedule-track` は `project_id` で識別する独立のエンティティとしているため、クラスと節目への関連を加えるか、図に置かない理由を示してください。``
- F003 \[major/vp-arc-cross-document-consistency; line=116; anchor=``"| 担当ロール                           | project の識別子と Role code。Role code は project 内で一意                                                 | `prj-0001:bdd-operations-config`（未作成）             |"``; cause=document\]: `` `bdd-operations-config` は作成済みで担当ロールのキー（`project_id`・`code`）を定義していますが、本書は「未作成」としており、読者が正本を参照できず未照合と誤解します。wikilink に直して照合し、「未解決事項」の5辞書の記述と `based_on` も見直してください。 ``
- F004 \[major/vp-arc-cross-document-consistency; line=120; anchor=``"| 計画トラック                         | `project_id` と `track`。`track` は project 内で一意                                                        | `prj-0001:bdd-schedule-track`（未作成）                |"``; cause=document\]: `` `bdd-schedule-track` は作成済みで、計画トラック（`project_id`・`track`）と計画タスク・マイルストーン（`id`）を定義していますが、本書は計画トラックと計画要素の行で「未作成」としています。wikilink に直して照合し、「未解決事項」の記述と `based_on` も見直してください。 ``
- F005 \[major/vp-arc-cross-document-consistency; line=119; anchor=``"| スケジュール戦略                     | project の識別子と `track`。`track` は project 内で一意                                                     | `prj-0001:bdd-schedule-strategy`（未作成）             |"``; cause=document\]: `` `bdd-schedule-strategy` は作成済みで、スケジュール戦略のキーを `id`（戦略ID）と定義していますが、本書は「未作成」とし、主キーを project の識別子と `track` としています。辞書と照合して、図の主キーと対応表をそろえるか、食い違いと採用する根拠を「未解決事項」に記してください。 ``
- F006 \[major/vp-arc-cross-document-consistency; line=118; anchor=``"| 成果物定義                           | project の識別子と `local_id`。`local_id` はカタログの物理分割を通じて project 内で一意                     | `prj-0001:bdd-deliverables-catalog`（未作成）          |"``; cause=document\]: `` `bdd-deliverables-catalog` は作成済みで成果物カタログ（`id`）と成果物定義（`project_id`・`local_id`）を定義していますが、本書は両方の行で「未作成」としています。wikilink に直して照合し、「未解決事項」の記述と `based_on` も見直してください。 ``
- F007 \[minor/vp-arc-cross-document-consistency; line=82; anchor=``"| プロジェクト構成 - 担当ロール     | 参照     | `1` 対 `0..*`    | 作業責務を定める           | ロールは project ごとの責務として定義する。初期設定中は未定義でよいが、タスクの担当を確定する前に必要なロールを定義する。                                                                                                                                      |"``; cause=document\]: `` `bdd-operations-config` は標準の8ロールを定義ファイルがなくても使えるとしていますが、本書は担当確定の前にロールの定義が必要とだけ読めます。標準ロールの扱いを辞書に合わせてください。 ``
- F008 \[minor/vp-arc-cross-document-consistency; line=129; anchor=``"| 実装エビデンスの調査範囲 | `src/catalog/catalog.ts` では project ごとのカタログ解決、カタログ群の読込と検証の呼出しを確認した。`src/exec/strategy.ts` では、戦略を track ごとに読み、`local_id` から担当ロール（`owner_rules`）とフェーズの情報を解決することを確認した。`src/schedule/build.ts` では、戦略が選ぶカタログと `local_id` の存在・重複、担当の規則の網羅を検査してトラックのタスクと節目を作ることを、`src/register/epic.ts` では、epic が track を一つ指定し、同じ project 内で重複できないことを確認した。関連の多重度と食い違いはない。`src/exec/exec.ts` は再公開のみで根拠にしない。先行依存の循環の検査と、登録項目の起票元の解決は未照合である。 | 未照合の範囲の実装を調査入力へ追加し、照合する。未確認を実装との一致または乖離と判定しない。 |"``; cause=document\]: ``本書は先行依存の循環の検査をまとめて未照合としていますが、`bdd-schedule-track` の計画タスクは「欠けた先行依存と循環は計画の検証でエラーになる」と定義しています。計画要素の分はこの辞書と照合し、未照合の範囲を残る登録項目の分などに絞ってください。``
- F009 \[minor/vp-arc-conciseness; line=129; anchor=``"| 実装エビデンスの調査範囲 | `src/catalog/catalog.ts` では project ごとのカタログ解決、カタログ群の読込と検証の呼出しを確認した。`src/exec/strategy.ts` では、戦略を track ごとに読み、`local_id` から担当ロール（`owner_rules`）とフェーズの情報を解決することを確認した。`src/schedule/build.ts` では、戦略が選ぶカタログと `local_id` の存在・重複、担当の規則の網羅を検査してトラックのタスクと節目を作ることを、`src/register/epic.ts` では、epic が track を一つ指定し、同じ project 内で重複できないことを確認した。関連の多重度と食い違いはない。`src/exec/exec.ts` は再公開のみで根拠にしない。先行依存の循環の検査と、登録項目の起票元の解決は未照合である。 | 未照合の範囲の実装を調査入力へ追加し、照合する。未確認を実装との一致または乖離と判定しない。 |"``; cause=document\]: `確認したファイルごとの調査の経過を列挙しています。確認できた結論と未照合の範囲（循環の検査、起票元の解決）だけに縮めてください。`
- F010 \[minor/vp-arc-conciseness; line=111; anchor=``"主キーの対応名と識別範囲を示す。タスクの ID が導出値でも業務上の識別単位は維持する。未作成辞書との対応は既存の識別単位に基づく `_ASSUMPTION_` とし、辞書の物理名・属性定義は未照合である。"``; cause=document\]: ``未作成辞書との対応が未照合である旨の `_ASSUMPTION_` を、「未解決事項」でも言い直しています。片方を参照に置き換えてください。``
- F011 \[minor/vp-arc-conciseness; line=81; anchor=``"| プロジェクト構成 - 成果物カタログ | 参照     | `1` 対 `0..*`    | 管理対象を定める           | 各カタログの管理主体は一つの project。立上げ時は未定義でよく、対象領域の追加や物理分割により複数になる。構成から参照を外してもカタログ自体の廃棄判断とは分ける。                                                                                               |"``; cause=document\]: `親子や参照を外しても物理削除や廃棄を意味しないという趣旨は、表の前の説明にあります。各行（カタログ、登録項目など）での言い直しはまとめてください。`
- F012 \[minor/vp-arc-conciseness; line=1; anchor=`"# 概念クラス図（プロジェクトの立上と計画）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:ccd-sample）の 1.95 倍（5,872 字、sample は 3,006 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F013 \[minor/vp-dev-implementation-readiness; line=119; anchor=``"| スケジュール戦略                     | project の識別子と `track`。`track` は project 内で一意                                                     | `prj-0001:bdd-schedule-strategy`（未作成）             |"``; cause=document\]: ``実装モデルの入力となる戦略の主キーが、本書では project の識別子と `track`、`bdd-schedule-strategy` では `id` となっています。どちらを識別単位にするかを読み取れるようにしてください。``
- F014 \[minor/vp-dev-change-impact; line=128; anchor=``"| 未作成辞書との対応       | `_ASSUMPTION_` 第4章の5辞書との主キーの対応名・識別範囲・関連は未照合であり、図は既存の識別単位と多重度を維持する。登録項目・エピックの主キーと役割分担は作成済みの登録項目辞書に照合した。                                                                                                                                                                                                                                                                                                                                                                                                                                               | 辞書が作成された時点で名称・識別範囲・関連との対応を照合する。属性詳細の確定は辞書で行う。   |"``; cause=document\]: ``解消条件に、直す箇所（図、「関連定義と多重度の根拠」、「参照業務データ辞書」の該当行、`based_on`）がありません。追記してください。``
- F015 \[minor/vp-qe-done-criteria; line=66; anchor=`"計画タスク \"0..*\" --> \"1\" 担当ロール : 主担当とする"`; cause=document\]: `完了条件「エンティティ関係・属性が業務観点で正確に表現されていること」に対し、マイルストーンの担当ロールの関連が欠けています。補うか、対象外の理由を示してください。`
- F016 \[minor/vp-qe-verifiability; line=105; anchor=`"- 計画要素と登録項目の先行依存では自己参照・循環を禁止する。"`; cause=document\]: ``循環禁止は計画要素と登録項目の先行依存だけで、成果物定義の「先行成果物を必要とする」の自己参照・循環を不合格にするかが分かりません。`bdd-deliverables-catalog` では未決（ARC が判断）のため、未決であることを「未解決事項」に記してください。``
- F017 \[minor/vp-qe-omissions-consistency; line=11; anchor=`"- 本図は立上げ・計画途中の未展開状態も含む。図の主キーは業務上の識別単位であり、主キー以外の属性は第4章の辞書に委ねる。"`; cause=document\]: `章を「第4章」と番号で参照しています。章タイトル「参照業務データ辞書」に置き換えてください。同じ表記はほかの箇所（計画要素の補足、整合性確認、未解決事項）にもあります。`
- F018 \[minor/vp-qe-omissions-consistency; line=115; anchor=``"| プロジェクト構成                     | 設定に登録する project の識別子。設定内で一意                                                               | `prj-0001:bdd-project-config`（未作成）                |"``; cause=document\]: ``辞書の予定 ID を `prj-0001:` で修飾していますが、作成済みのプロダクトの辞書の ID（`bdd-register-entry` など）は修飾しません。予定 ID から project の修飾を外してそろえてください。``
- F019 \[minor/vp-qe-omissions-consistency; line=126; anchor=`"| 論点                     | 現在の扱い                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 解消責務・確認条件                                                                           |"`; cause=document\]: `列見出しは「解消責務・確認条件」ですが、どちらの行にも解消の責務を負う役割がなく、見出しと内容が合いません。rulebook が求める「解消の条件と直す箇所」に見出しを改め、内容をそろえてください。`
- F020 \[minor/vp-ux-readability; line=129; anchor=``"| 実装エビデンスの調査範囲 | `src/catalog/catalog.ts` では project ごとのカタログ解決、カタログ群の読込と検証の呼出しを確認した。`src/exec/strategy.ts` では、戦略を track ごとに読み、`local_id` から担当ロール（`owner_rules`）とフェーズの情報を解決することを確認した。`src/schedule/build.ts` では、戦略が選ぶカタログと `local_id` の存在・重複、担当の規則の網羅を検査してトラックのタスクと節目を作ることを、`src/register/epic.ts` では、epic が track を一つ指定し、同じ project 内で重複できないことを確認した。関連の多重度と食い違いはない。`src/exec/exec.ts` は再公開のみで根拠にしない。先行依存の循環の検査と、登録項目の起票元の解決は未照合である。 | 未照合の範囲の実装を調査入力へ追加し、照合する。未確認を実装との一致または乖離と判定しない。 |"``; cause=document\]: `一つのセルに、確認済みの事実、根拠にしないファイル、未照合の範囲が混在しています。未照合の論点を先に示し、確認済みの内容は分けて簡潔にしてください。`
- F021 \[minor/vp-ux-language-consistency; line=97; anchor=`"| 登録項目 - エピック               | 継承     | —                | 全体計画を担う種類         | epic は登録項目として識別・追跡し、track 全体の範囲と完了判断を担う。子 todo・Schedule との責務分担は [[bdd-register-entry\\|業務データ辞書（登録項目個票）]] に従う。                                                                                          |"`; cause=document\]: `「Schedule」が図のどの概念（スケジュール戦略、計画トラック、計画タスク）を指すかが分かりません。クラス名にそろえるか、対応を示してください。「track」「project」との表記の混在もそろえてください。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/catalog/catalog.ts`（implementation）: catalog コマンド入口から到達する成果物カタログ関連エンティティの型定義・参照関係
- `cli:src/exec/strategy.ts`（implementation）: exec コマンド入口から到達するSchedule戦略とカタログ・登録項目の参照関係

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

- エンティティ関係・属性が業務観点で正確に表現されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] スコープ範囲のエンティティを承認できること
- [ARC] データモデル・クラス設計の入力として参照できること
- [QE] テストデータ設計・整合性検証に活用できること
- [DEV] ER図・実装モデルの基礎として参照できること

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
