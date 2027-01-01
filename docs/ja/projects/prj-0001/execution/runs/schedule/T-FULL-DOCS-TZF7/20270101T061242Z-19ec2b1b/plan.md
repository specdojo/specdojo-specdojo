---
specdojo:
  id: prj-0001:xep-t-full-docs-tzf7-20270101t061242z-19ec2b1b
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-TZF7
  name: "採点し直した指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md
---

# Edit Plan: T-FULL-DOCS-TZF7

## 1. このフェーズで行うこと

1 度直した後の採点（grade）で残った指摘を直す。「未作成」と書いた文書が今はあるかを確かめ、あれば参照と範囲の説明を今の中身に合わせる。人が決めるまで外せない _TODO_ と _ASSUMPTION_ の印は残し、それだけが残る指摘は直さない。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 業務受入条件（タスクの評価と完了）
- `depends_on`:
  - [[bps-deliverable-evaluation]]
  - [[bps-task-completion]]
  - [[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- `based_on`（対象成果物の frontmatter）: [[bps-deliverable-evaluation]]、[[bps-task-completion]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- 個票の `入力`: なし
- `overview`: 成果物の評価（grade・finding の確定）から、完了条件との照合と完了の記録までが業務として成立することを確認する
- `path`: `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-TZF7/20270101T061242Z-19ec2b1b/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/bac-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/bac-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=256; anchor=`"| _UNDECIDED_: 「一部不足」の条件（BAC-02・03・05〜08）               | 解消か受け入れの判断まで、完了条件の設計の充足（DC-003）は満たしたと扱わない                                 | _UNDECIDED_                    | 合格の判定前に、不足ごとに実装・設計を直すか運用で補うかを決める。BAC-02・03・07 の不足を進める登録簿の項目はまだない（BAC-08 の分も起票していない） | BAC-05・06 の判断は [[prj-0001:pjr-715z-incomplete-verdict-completion-policy\\|PJR-715Z]]、実装は [[prj-0001:pjr-7tjr-incomplete-verdict-completion-gate\\|PJR-7TJR]]（いずれも対応済みで、残る不足の追跡先はない） |"`; cause=document\]: ``「一部不足」の条件を直すか受け入れるかの判断者が `_UNDECIDED_` で、合格判定の保留を誰が解くか分からないため、判断者を定める。``
- F002 \[minor/vp-pm-plan-feasibility; line=256; anchor=`"| _UNDECIDED_: 「一部不足」の条件（BAC-02・03・05〜08）               | 解消か受け入れの判断まで、完了条件の設計の充足（DC-003）は満たしたと扱わない                                 | _UNDECIDED_                    | 合格の判定前に、不足ごとに実装・設計を直すか運用で補うかを決める。BAC-02・03・07 の不足を進める登録簿の項目はまだない（BAC-08 の分も起票していない） | BAC-05・06 の判断は [[prj-0001:pjr-715z-incomplete-verdict-completion-policy\\|PJR-715Z]]、実装は [[prj-0001:pjr-7tjr-incomplete-verdict-completion-gate\\|PJR-7TJR]]（いずれも対応済みで、残る不足の追跡先はない） |"`; cause=document\]: `不足を直すか運用で補うかを決める作業のうち、登録項目のない同梱 rulebook と完了条件の定義がない成果物の分は担当 Role code がなく、作業を割り当てられないため記載する。`
- F003 \[minor/vp-pm-control-reporting; line=256; anchor=`"| _UNDECIDED_: 「一部不足」の条件（BAC-02・03・05〜08）               | 解消か受け入れの判断まで、完了条件の設計の充足（DC-003）は満たしたと扱わない                                 | _UNDECIDED_                    | 合格の判定前に、不足ごとに実装・設計を直すか運用で補うかを決める。BAC-02・03・07 の不足を進める登録簿の項目はまだない（BAC-08 の分も起票していない） | BAC-05・06 の判断は [[prj-0001:pjr-715z-incomplete-verdict-completion-policy\\|PJR-715Z]]、実装は [[prj-0001:pjr-7tjr-incomplete-verdict-completion-gate\\|PJR-7TJR]]（いずれも対応済みで、残る不足の追跡先はない） |"`; cause=document\]: `同梱 rulebook の変化（BAC-02・07）と完了条件の定義がない成果物（BAC-03）の不足は追跡先の登録項目がなく、対応が漏れるおそれがあるため、起票して追跡先に加える。`
- F004 \[minor/vp-ba-requirements-completeness; line=224; anchor=`"- 権限を確認できるまで完了処理を開始せず、完了判断・記録を行わない。未定義の代理承認で進めない。権限を確認できた時点で開始する。停止時の引き継ぎ先と残す記録は未定である（メモ / 将来課題）。"`; cause=document\]: `BAC-09 の停止時の引き継ぎ先と残す記録が未定で、停止後の業務を利用者が確認できないため、業務プロセスで定めて期待結果に反映する。`
- F005 \[minor/vp-arc-cross-document-consistency; line=228; anchor=`"| C-09      | 記録者が担当のロールを持たない                            | 警告が出る。少人数の兼務を妨げないため、記録は止めない |"`; cause=document\]: `` `bps-task-completion` の「前提条件」は PM の権限を確認できなければ処理を開始しないとするが、C-09 は担当ロールを持たない記録者でも記録を止めないため、PJR-Q6GK の決定に合わせて双方の権限の定義をそろえる。 ``
- F006 \[minor/vp-arc-conciseness; line=256; anchor=`"| _UNDECIDED_: 「一部不足」の条件（BAC-02・03・05〜08）               | 解消か受け入れの判断まで、完了条件の設計の充足（DC-003）は満たしたと扱わない                                 | _UNDECIDED_                    | 合格の判定前に、不足ごとに実装・設計を直すか運用で補うかを決める。BAC-02・03・07 の不足を進める登録簿の項目はまだない（BAC-08 の分も起票していない） | BAC-05・06 の判断は [[prj-0001:pjr-715z-incomplete-verdict-completion-policy\\|PJR-715Z]]、実装は [[prj-0001:pjr-7tjr-incomplete-verdict-completion-gate\\|PJR-7TJR]]（いずれも対応済みで、残る不足の追跡先はない） |"`; cause=document\]: `合格判定を保留する条件は直前の段落で述べているのに、この行が DC-003 の扱いと「合格の判定前」を言い直しているため、段落か表の一方にまとめる。`
- F007 \[minor/vp-arc-conciseness; line=1; anchor=`"# 業務受入条件（タスクの評価と完了）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:bac-sample）の 1.82 倍（8,652 字、sample は 4,743 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F008 \[minor/vp-arc-single-responsibility; line=240; anchor=`"| シナリオ ID | 充足状況 | 不足・照合の限界                                                                                                                                                                                     |"`; cause=document\]: `受入条件と実装の適合状況の記録は更新時点と読者が異なるため、適合状況を登録項目か設計側の対応表へ分け、本書には参照と受入への影響だけを残す。`
- F009 \[minor/vp-dev-implementation-readiness; line=224; anchor=`"- 権限を確認できるまで完了処理を開始せず、完了判断・記録を行わない。未定義の代理承認で進めない。権限を確認できた時点で開始する。停止時の引き継ぎ先と残す記録は未定である（メモ / 将来課題）。"`; cause=document\]: `「権限を確認できない」が C-09 のロール不一致を含むかが定まらず、停止と警告のどちらを実装するか判断できないため、停止する条件を限定して書く。`
- F010 \[minor/vp-qe-done-criteria; line=243; anchor=`"| BAC-02・07  | 一部不足 | npm package に同梱した rulebook の変化を検出しない                                                                                                                                                   |"`; cause=document\]: `対応表に「一部不足」「不足」が残り DC-003 は未充足のため、不足ごとに是正するか受け入れるかを決めてから充足を判定する。`
- F011 \[minor/vp-qe-verifiability; line=154; anchor=`"- プロジェクト受入の未達を伴う場合は AC-04 の未達 ID、利用者影響、費用・負荷への影響、是正内容、担当、期限、再判定結果へつなげられる。不明な期限・上限や例外承認を本書で決めない。"`; cause=document\]: `プロジェクト受入の未達を伴う場合の期待結果（AC-04 の未達 ID、是正内容、担当、期限、再判定結果）に対応する判定方法がないため、確認者、確認時点、観測先を追記する。`
- F012 \[major/vp-qe-omissions-consistency; line=228; anchor=`"| C-09      | 記録者が担当のロールを持たない                            | 警告が出る。少人数の兼務を妨げないため、記録は止めない |"`; cause=document\]: `BAC-09 の期待結果は権限を確認できるまで完了記録を行わないとするが、同じシナリオの C-09 は記録を止めないため、権限未確認の停止と PJR-Q6GK が定める警告・理由必須のケースを別の前提に分ける。`
- F013 \[minor/vp-ux-readability; line=220; anchor=`"- 次のケースの主体が完了の記録を求める。"`; cause=document\]: `「次のケースの主体」が指す表は期待結果の後半にあり、操作の時点で誰が何をするか分からないため、主体の種類を操作に直接書く。`
- F014 \[minor/vp-ops-release-readiness; line=250; anchor=`"次の論点は本書では決めない。「一部不足」の条件と BAC-09 の未定事項が解消するか、受け入れる判断が出るまで、業務受入の合格を判定しない。"`; cause=document\]: ``合否を左右する未定事項が残ったまま `ready` で、rulebook の「確認完了の条件」を満たさないため、未定事項を解消するか、`ready` が保証する範囲を明記する。``
- F015 \[minor/vp-ops-operability; line=238; anchor=``"実装と設計の充足状況は次のとおり。2026-12-26 に実装・設計・テストの記述を読んで照合した結果（BAC-08 の評価不能記録は 2027-01-01 に `src/grade/run.ts` で確認）で、以後の変更は反映していない。照合の経緯は [[prj-0001:pjr-9t1p-task-completion-acceptance-check|PJR-9T1P]] を参照する。設計の正本は [[stsd-deliverable|ステータス定義（成果物）]]、[[stsd-task-execution|ステータス定義（タスク実行）]]、[[stsd-register-entry|ステータス定義（登録項目個票）]]、[[cdsd-execution|概念データストア定義（プロジェクト実行）]]、[[specdojo:exec-config-guide|exec設定ガイド]]、[[specdojo:review-guide|レビューガイド]] である。"``; cause=document\]: `確認状況は日付時点の照合結果だが、実装や設計が変わったときに誰がいつ更新するかがなく古い判定が残るおそれがあるため、更新の契機と担当、または参照先を示す。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/grade/grade.ts`（implementation）: 成果物の評価（grade）と finding の確定
- `cli:src/exec/run/in-place.ts`（implementation）: 完了条件との照合と完了の記録を含む実行の流れ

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

- 業務シナリオ・受入条件・前提・期待結果が業務観点で記述されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 受入条件の業務的妥当性と判定基準を承認できること
- [ARC] システム実装が受入条件を満たせる設計になっていること
- [QE] 受入テスト設計の基礎として活用できること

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
