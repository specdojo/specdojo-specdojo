---
specdojo:
  id: prj-0001:xep-t-full-docs-9sdq-20270101t095912z-eb705d1e
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-9SDQ
  name: "残った重い指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-critical-flows.md
---

# Edit Plan: T-FULL-DOCS-9SDQ

## 1. このフェーズで行うこと

2 度直した後の採点（grade）で残った major だけを直す。ほかの文書と食い違う指摘は、両方の文書と実装（specdojo-cli の src）を読んで正しいほうを確かめ、対象の文書を正しいほうに合わせる。対象の文書が正しく相手が誤りなら、対象は変えず、相手の文書名と直し方を handoff に書く。人の判断が要る点は値を作らず _TODO_ のまま残す。minor と言い回しは変えない。「未作成」と書いた文書が今はあるかを確かめ、あれば参照と範囲の説明を今の中身に合わせる。人が決めるまで外せない _TODO_ と _ASSUMPTION_ の印は残し、それだけが残る指摘は直さない。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（重要フロー）
- `depends_on`:
  - [[sysd-index]]
  - [[cdfd-overview]]
  - [[cdfd-uc-register]]
  - [[cdfd-uc-schedule]]
- `based_on`（対象成果物の frontmatter）: [[sysd-index]]
- 個票の `入力`: なし
- `overview`: 事故や仕様誤解の原因になりやすい重要フローのみを可視化する（最大5フロー）
- `path`: `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-9SDQ/20270101T095912Z-eb705d1e/result.md`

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
- 文書責務の単一性: 文書の中心主題と責務境界が一つに定まり、各章がその責務に直接寄与しているか。独立して参照・更新できる主題が複数あり、対象読者・利用時点が異なる、または別々の sample・recipe・template に対応する場合は分割を検討する。分量や対応する型の数だけでは不備としない。同一主張の反復や正本の過剰な再掲は vp-arc-conciseness で判定し、この観点では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/sysd-critical-flows-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/sysd-critical-flows-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-pm-control-reporting; line=216; anchor=`"OPS／ARC は対象 ID・停止段階・保持情報・影響・再開条件を PM へ渡す。記録先は [[prj-0001:pjr-index|登録簿]] と [[prj-0001:pm-decision-log|決定ログ]] とする。"`; cause=document\]: `「管理記録への引渡し」が記録先を登録簿と決定ログとするだけで、「検知と責任」の検知条件（承認不足、競合、部分更新、retry 枯渇など）ごとの記録種別（issue・risk・change-request・decision）と対応方針、判断先がないため、雛形の表の形で分ける必要があります。`
- F002 \[minor/vp-arc-technical-constraints; line=158; anchor=`"- **永続化点・再実行**: claim／終了 event、result、evidence、統合 commit。lock 内で最新状態を再読込し、重複 claim と provider 上限超過を防ぐ。"`; cause=document\]: `scf-004 は claim event の記録後に runner が block を記録できずに終了した場合（scf-005 は再開を確保した直後の終了も）の残る状態と次の手がなく、doing のまま残る claim を誰がどう照合して解放・再開するかを示す必要があります。`
- F003 \[minor/vp-arc-conciseness; line=255; anchor=`"| CF-U03 / scf-004／005 | 枠・retry の適用値の妥当性と claim 排他の境界が未確認。quota で再開時刻がある場合、実装は AC-05 に反して自動再開の対象にする                                                                        | 並列・自動再開の受入を保留。quota は [[opr-incident-response\\|障害対応手順]] の暫定措置 | OPS が有効値を整理、ARC が境界確認 → PM が検証依存を計画。quota の差は PO が実装・方針のどちらを改めるか判断 | 自動運転前に有効値と手順をそろえ運用条件を判断。変更は change-request                                                              |"`; cause=document\]: `quota で再開時刻があると実装が AC-05 に反して自動再開の対象にする、という説明は scf-005 の「失敗・再開」にもあるため、事実の説明は片方にまとめ、CF-U03 は PO の判断論点と暫定措置への参照に絞れます。`
- F004 \[minor/vp-arc-conciseness; line=162; anchor=`"- **受入 AC-04**: PM／DEV が重複 claim の拒否、枠内実行、統合の直列化、終了後の依存再計算を確認できる。変更範囲が重なる項目は先行項目の統合まで準備を待ち、agent 終了だけで予約を解放しない。未統合の失敗では後続を停止し、停止条件では新規投入が増えない。"`; cause=document\]: `AC-04 の「統合まで準備を待ち、agent 終了だけで予約を解放しない」は直前の「変更範囲の排他」の予約と解放の規則の言い直しなので、AC-04 は確認する結果だけにするか、排他の項を参照にまとめられます。`
- F005 \[major/vp-arc-conciseness; line=1; anchor=`"# SpecDojo システム設計重要フロー"`; cause=document\]: `大きさの指標: 文書の運用・検証の章が本文の 32%（3,560 字）を占め、上限（minor 20%・major 30%）を超えています。共通の正本（ドキュメントメタ情報標準など）にある運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換えてください。`
- F006 \[minor/vp-dev-testability; line=243; anchor=``"| V-02 / scf-002 / AC-02     | 統合の成功と完了の記録、統合の失敗の扱い（自分）                                       | `npm run test:integration -- exec/worktree.integration.test.ts exec/worktree-ops.integration.test.ts exec/register-resume-merge-conflict.integration.test.ts exec/pipeline-e2e-resume-integrate.integration.test.ts`                               | AC-02 を満たし、競合解消後のresumeで同じ試行を継続                                                                               |"``; cause=document\]: ``V-02 は契約「統合の成功と完了の記録」を挙げるのに、`cbt-contracts` が置き場とする `exec/pipeline-e2e.integration.test.ts` が実行方法になく、V-04 も AC-04 の枠内実行に当たる `exec/resource-limits.integration.test.ts` を欠くため、記載どおりに流しても該当契約を確かめられません。``
- F007 \[minor/vp-qe-verifiability; line=242; anchor=`"| V-01 / scf-001 / AC-01     | 該当行なし（外部 hosting）                                                             | PR review／保護設定を人間が確認                                                                                                                                                                                                                    | 承認なし・古いSHAでは昇格できず、AC-01 を満たす（実効性未確認：CF-U02）                                                          |"`; cause=document\]: `V-01 の「PR review／保護設定を人間が確認」では、確認する保護条件、試す操作（承認なし・古い SHA での merge 拒否、merge SHA から個票への逆引き）、残す証跡が決まらず、確認者によって AC-01 の合否が変わり得るため、手順と記録先を示すか正本の該当節を指す必要があります。`
- F008 \[minor/vp-qe-omissions-consistency; line=5; anchor=`"順序、排他、再実行、監査、人間承認を誤ると成果物・task 状態・参照整合性を損なう5フローを扱う。判断と復旧を引き継げるよう、境界・永続化点・失敗時保持・再開条件を共有する。通常の単一 task の操作説明と provider 固有の設定値は対象外とする。"`; cause=document\]: `概要に「最大5件の管理方針」（6件目の候補が出たときの統合・置換・対象外の判断）がなく、rulebook の本文要件と雛形の記入欄を満たしていません。`
- F009 \[note/vp-qe-omissions-consistency; line=250; anchor=`"CF-U は本書内の追跡 ID で、CF-U02〜04 は留保。既存の受入条件と証跡の対応表は [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]]（完了済み）にある。残る未充足事項は下表で管理し、対応を始めるときに PM が新しい項目を起票する。"`; cause=document\]: `「CF-U02〜04 は留保」とありますが、CF-U05 の行も「未決の解消まで留保」としているため、対象の範囲の書き方をそろえると誤読を防げます。`
- F010 \[minor/vp-ux-readability; line=246; anchor=``"| V-05 / scf-005 / AC-05     | 利用制限・接続障害の扱い（自分）、provider の失敗の見分け（相手、リリースの個票）      | `npm run test:unit -- exec/limit.test.ts exec/run/pinned-rate-limit.test.ts exec/run/resume.test.ts`、`npm run test:integration -- exec/concurrent-claims.integration.test.ts`                                                                     | 有限retryと AC-05。quota は再開時刻なしなら自動再開せず、ありは終了コード0でも AC-05 未充足（CF-U03）。外部CLIとの実照合は未確認 |"``; cause=document\]: `「ありは終了コード0でも AC-05 未充足」は主語と条件が省かれ、テストが何を期待し何を不合格とするかを読み取りにくいため、「quota で再開時刻がある場合は現実装が自動再開の対象にするので、テストが通っても AC-05 は未充足と判定する」のように書き分ける必要があります。`
- F011 \[note/vp-ux-language-consistency; line=125; anchor=`"- **失敗・再開**: 未使用先・参照元・変更範囲の検証不合格なら書き込みを始めない。一括更新の途中失敗を部分成功と扱わず、個票・イベント・参照を始める前の状態へ戻し、原因を除いて同じ操作をやり直す。戻せないファイルが示されたときと、プロセスの強制終了で差分が残ったときは、ARC が照合して戻してから再開する。"`; cause=document\]: `「個票・イベント・参照」の「イベント」だけがほかの箇所の「event」と表記が異なります。`
- F012 \[major/vp-qe-config-validity; line=202; anchor=``"全フローの設計上の必須記録は `flow_id`、対象 ID、actor、timestamp、result。_TODO_: `flow_id` の保存先・実装適合と既存 ID による代替の可否は CF-U05 で判断する。分散 trace の採用も未確認のため、以下のキーで照合し、外部への trace 伝搬は仮定しない。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/run/shared.ts`（implementation）: agent 並列処理・利用制限後の延期再開を含む exec run の流れ
- `cli:src/exec/worktree.ts`（implementation）: worktree の作成と統合の流れ
- `cli:src/register/register.ts`（implementation）: register の遷移と ID 衝突の復旧の流れ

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

- フローの境界・永続化点・再実行性・失敗時挙動が定義されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 重要フローの選定理由と業務影響が確認できること
- [PO] 重要フローの内容を承認できること
- [QE] 重要フローのテストシナリオ設計に活用できること
- [DEV] フロー実装の共通理解として参照できること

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
