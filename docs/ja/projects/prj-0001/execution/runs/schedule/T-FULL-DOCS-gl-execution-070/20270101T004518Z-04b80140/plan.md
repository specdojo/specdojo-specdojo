---
specdojo:
  id: prj-0001:xep-t-full-docs-gl-execution-070-20270101t004518z-04b80140
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-gl-execution-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml
---

# Edit Plan: T-FULL-DOCS-gl-execution-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 用語集（実行）
- `depends_on`:
  - [[gl-common]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: exec のタスク・claim・worktree・executor・reporter・pipeline・親の検証・統合・routine・job など、実行の用語を定義する
- `path`: `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-gl-execution-070/20270101T004518Z-04b80140/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **BA（Business Analyst）**
- 責務: 仕様を書く人と読む人の利用者視点から、文書体系への要求、利用場面、受入条件を整理する。

このロールが重視するレビュー観点:

- 要件・受入条件の充足: 要件、受入条件、対象範囲、対象外が利用者視点で確認できる粒度になっているか。
- 関係者・利用場面の明確性: 関係者、利用場面、合意対象が読み取れるか。文書を確かめる・承認する役割の割り当ては本文に求めない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/gl-sample.yaml`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=332; anchor=``"source: \"`docs/specdojo/schemas/v1/routine.schema.yaml` の `policy`、[[stsd-routine-run|ステータス定義（定期処理の実行結果）]] の検討項目 `M-02`・`M-04`\""``; cause=document\]: ``前回指摘の前提だった M-04 の未決状態は解消されているが、参照先 `stsd-routine-run` 第6章が決定事項として示す M-02・M-04 を、本書は「検討項目」と呼んでいる。決定事項への参照と分かる表現へ更新する。``
- F002 \[minor/vp-ba-requirements-completeness; line=10; anchor=`"terms:"`; cause=document\]: ``実行を識別する単位の run（`run_id`）と、routine の方針で使う lock・lease の定義がない。用語を足すか、定義のある正本を注記で示す。``
- F003 \[minor/vp-arc-cross-document-consistency; line=156; anchor=``"notes: 段状態の `stages.executor`・`stages.reporter`・`stages.integrate` に対応する。段の `status` はタスク実行状態や証跡内の executor のプロセス結果（`stage.status`）と区別する。"``; cause=document\]: `` `pipeline-state.schema.yaml` の `stages` には `prepare` もあるが、executor・reporter・integrate の 3 段だけに対応すると書いている。`stages.prepare` を加える。 ``
- F004 \[minor/vp-arc-cross-document-consistency; line=380; anchor=`"definition: 実行中・停止中のタスクを定期的に調べ、異常や滞りに気付いて知らせる仕組み。"`; cause=document\]: ``実行の見張りガイドでは、見張りは設定した種類の止まりに再開などの手当ても打つが、定義は知らせる仕組みに限っている。手当てを含むことと、`exec watch`（記録を読むだけ）と `orchestrator watch-scan` の区別を示す。``
- F005 \[minor/vp-arc-cross-document-consistency; line=227; anchor=``"notes: Schedule では `exec resume` を使う。reporter だけの失敗では executor の編集を繰り返さず、証跡から報告を再開する。起点・停止段ごとの条件は実行仕様に従う。"``; cause=document\]: ``登録簿の項目は `exec resume` を使えず `exec run —register` の `—resume` で再開するが、Schedule のコマンドしか示していない。CLI の参照として登録簿側の入口を足す。``
- F006 \[major/vp-arc-cross-document-consistency; line=329; anchor=``"notes: \"取りこぼした予定（`missed_run`）と、前の回がまだ動いているときの重複（`overlap`）の扱いを決める。別の実行が lock を持っているために skip した回は、続けて 24 回までは次の `routine run --due` で流し直す。`missed_run: skip` の cron と、上限を超えた回は流し直さない。実行の前に lease を取る routine（project の同期が有効で、`lease` が `false` でないもの）は、同じ実行機会を完了済みとして扱い、流し直さない。\""``; cause=document\]: `` `stsd-routine-run` 第3.1.1・3.1.2節と決定 M-04 は、lease を取る定義でも busy スキップを未消化として流し直すが、本書は完了済みとして流し直さないとする。再実行要否を逆に案内するため、現在の決定に合わせ、詳細条件は参照先へ委ねる。 ``
- F007 \[minor/vp-arc-cross-document-consistency; line=329; anchor=``"notes: \"取りこぼした予定（`missed_run`）と、前の回がまだ動いているときの重複（`overlap`）の扱いを決める。別の実行が lock を持っているために skip した回は、続けて 24 回までは次の `routine run --due` で流し直す。`missed_run: skip` の cron と、上限を超えた回は流し直さない。実行の前に lease を取る routine（project の同期が有効で、`lease` が `false` でないもの）は、同じ実行機会を完了済みとして扱い、流し直さない。\""``; cause=document\]: `` `stsd-routine-run` 第3.1節では routine 自体の lock を取得できない場合は状態・履歴を記録せず停止し、第3.1.1節の流し直しは同じ project の別の実行による busy スキップを対象とする。本書の「lock を持っているために skip」では両者を混同するため、対象を busy スキップと明記する。 ``
- F008 \[minor/vp-arc-cross-document-consistency; line=329; anchor=``"notes: \"取りこぼした予定（`missed_run`）と、前の回がまだ動いているときの重複（`overlap`）の扱いを決める。別の実行が lock を持っているために skip した回は、続けて 24 回までは次の `routine run --due` で流し直す。`missed_run: skip` の cron と、上限を超えた回は流し直さない。実行の前に lease を取る routine（project の同期が有効で、`lease` が `false` でないもの）は、同じ実行機会を完了済みとして扱い、流し直さない。\""``; cause=document\]: `` `docs/specdojo/schemas/v1/routine.schema.yaml` の `policy.overlap` は予約項目で効果がなく、値も skip 固定だが、本書は重複時の扱いを決める項目として説明している。現在は lock により重複を防ぎ、overlap では動作を変更できないことを短く示す。 ``
- F009 \[minor/vp-arc-conciseness; line=329; anchor=``"notes: \"取りこぼした予定（`missed_run`）と、前の回がまだ動いているときの重複（`overlap`）の扱いを決める。別の実行が lock を持っているために skip した回は、続けて 24 回までは次の `routine run --due` で流し直す。`missed_run: skip` の cron と、上限を超えた回は流し直さない。実行の前に lease を取る routine（project の同期が有効で、`lease` が `false` でないもの）は、同じ実行機会を完了済みとして扱い、流し直さない。\""``; cause=document\]: ``流し直しの回数上限や lease の例外条件は `stsd-routine-run` の再掲である。`missed_run`・`overlap` の意味を残し、詳細は `source` への参照にする。``
- F010 \[minor/vp-dev-implementation-readiness; line=183; anchor=``"notes: \"成功・失敗のほか、流さなかった（`not_run`）、当てはまらない（`not_applicable`、理由を付ける）、人が確かめる（`requires_human`、sandbox で流せない検査だけ）を区別する。検査の出力は記録へのリンクで残す。\""``; cause=document\]: `` `validations.status` の成功と失敗の値 `passed`・`failed` が示されていない。ほかの 3 値と同じく schema の値を併記する。 ``
- F011 \[minor/vp-qe-done-criteria; line=390; anchor=`"- id: tm-overnight-run"`; cause=document\]: ``CLI の参照として使うという完了条件に対し、夜間実行に対応するコマンド（`orchestrator night`）が示されていない。注記か `source` で入口を示す。``
- F012 \[minor/vp-qe-omissions-consistency; line=344; anchor=`"definition: タスクをどの起点とコマンドから実行するかの道筋。登録簿・Schedule・定期実行の三つがある。"`; cause=document\]: ``「タスク起点」の区分（schedule・register・job）と実行経路の 3 つ（登録簿・Schedule・定期実行）が食い違って読める。定期実行と job 起点の関係、手動の `exec run —job` の扱いを示す。``
- F013 \[minor/vp-qe-omissions-consistency; line=278; anchor=``"notes: \"`task.analysis` に agent と判断内容を指定する。決定論的な手順は `task.command` の側に置く。\""``; cause=document\]: ``コマンドは `task.command` か `task.steps` のどちらかで書くが、決定論的な手順の置き場を `task.command` だけにしている。`task.steps` も含める。``
- F014 \[minor/vp-ux-language-consistency; line=283; anchor=`"term: Job の統合前 review"`; cause=document\]: `見出しは「Job の統合前 review」と大文字だが、ほかの見出しは「job run」や「ジョブ〜」である。表記を揃える。`
- F015 \[minor/vp-ux-language-consistency; line=48; anchor=``"notes: CLI は `exec claim`。状態追跡する自動実行では runner が記録する。plan の生成や worktree の準備だけではclaim にならない。"``; cause=document\]: `「だけではclaim にならない」は語の前の空白が抜けている。block の注記の「再開またはrelease」も同様に直す。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:docs/specdojo/schemas/v1/exec-common.schema.yaml`（implementation）: タスクの状態と event
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`（implementation）: 証跡と検証
- `cli:docs/specdojo/schemas/v1/pipeline-state.schema.yaml`（implementation）: pipeline の段
- `cli:docs/specdojo/schemas/v1/job.schema.yaml`（implementation）: job
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`（implementation）: routine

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

- 領域の主要用語が洗い出され、定義・別名・分類が正確に記述されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 用語スコープと定義の妥当性を承認できること
- [ARC] 技術実装・CLI の引数・schema の項目名の参照として使えること
- [QE] gl-common とほかの領域の用語集と重複せず、文書間の用語が一貫していること
- [ARC] schema の条件付きの決まり（if・then などで、状態や種類によって必須の項目が変わるもの）を、用語どうしの関係（どの状態・種類のときに使うか）として短く書き、条件を写さず schema を正本として参照していること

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

`共通規約 sha256:01dd2d9f0073228b8c2965b5f6e3361d603352a6a5c239583c98d26d3364857a` `docs/ja/projects/prj-0001/execution/conventions/01dd2d9f0073228b8c2965b5f6e3361d603352a6a5c239583c98d26d3364857a.txt`
