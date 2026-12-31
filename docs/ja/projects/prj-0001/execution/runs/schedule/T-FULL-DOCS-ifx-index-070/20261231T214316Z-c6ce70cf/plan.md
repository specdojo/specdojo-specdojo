---
specdojo:
  id: prj-0001:xep-t-full-docs-ifx-index-070-20261231t214316z-c6ce70cf
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-ifx-index-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml
---

# Edit Plan: T-FULL-DOCS-ifx-index-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 外部システムI/F一覧
- `depends_on`:  -
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 外部システムとの連携を一覧（YAML）で定義する。SpecDojo自身の連携はAI provider CLIとGit/GitHubが中心
- `path`: `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-ifx-index-070/20261231T214316Z-c6ce70cf/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/ifx-index-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/ifx-index-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/ifx-index-sample.yaml`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[major/vp-po-purpose-alignment; line=73; anchor=`"source: 人・対話型オーケストレーター（SpecDojo は gh を起動しない。書き込みは人が実行する）"`; cause=document\]: `GitHub 連携を「SpecDojo は gh を起動しない」としているが、ifx-cmd-github-cli と実装では guarded-push —wait-checks と wait-checks が gh を起動して検査を読み取るため、承認対象のスコープと方式が誤っている。`
- F002 \[minor/vp-po-decision-readiness; line=20; anchor=`"# 実運用の採否は詳細契約の整備後に決める。"`; cause=document\]: `「詳細契約の整備後」の到達条件と、現時点で採否を判断できる連携・保留する連携の区別がなく、PO が承認か保留かを決めにくい。`
- F003 \[minor/vp-pm-plan-feasibility; line=92; anchor=`"# 外部結合テストの着手前に、各連携の確認と詳細契約の未決の解消を PM が確かめる。"`; cause=document\]: `未決の解消を「外部結合テストの着手前」に PM が確かめるとするが、対応する作業・起票の単位がなく、順序付けや進捗確認に使えない。`
- F004 \[minor/vp-pm-dependency-risk; line=67; anchor=`"# 未決を進める登録簿の項目はまだない。起票するまで、下の受入の保留を続ける。"`; cause=document\]: `Git の未決には追跡する登録簿の項目がなく、担当と解消時点を追えないまま受入の保留が続く。`
- F005 \[minor/vp-pm-dependency-risk; line=40; anchor=``"# タイムアウト時間・最大並列数・再試行回数の設定参照表現と未決定事項は、詳細仕様の `_UNDECIDED_` が正本である。"``; cause=document\]: `タイムアウト時間・最大並列数・再試行回数を未決として挙げながら、追跡先は並列数と再試行回数にしかなく、タイムアウトの未決が追われない。`
- F006 \[minor/vp-pm-dependency-risk; line=41; anchor=`"# 最大並列数は [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] の CF-U03、"`; cause=document\]: `最大並列数の追跡先とする PJR-Y2X4 は登録簿で done のため、この未決を今後追う項目がないことが読めない。`
- F007 \[minor/vp-pm-control-reporting; line=89; anchor=`"# [[prj-0001:pjr-cjmn-ifx-cmd-git-github|PJR-CJMN]] の対応結果にある。未決を進める登録簿の項目はまだない。"`; cause=document\]: `GitHub の未決を登録簿へ起票する担当と報告先がなく、転記すべき事項が引き継がれない。`
- F008 \[major/vp-ba-requirements-completeness; line=79; anchor=`"timing: 共有状態を確認する時、または人の判断条件を満たした成果物の共有操作を要求する時"`; cause=document\]: `GitHub 連携の発生条件と失敗時の扱いに、push 後や wait-checks 実行時に SpecDojo が検査の完了を待つ利用場面がなく、時間切れや検査失敗の扱いを業務観点で確認できない。`
- F009 \[major/vp-arc-cross-document-consistency; line=85; anchor=`"# 詳細契約は ifx-cmd-github-cli（draft）で整理した。SpecDojo が gh を起動する実装はなく、"`; cause=document\]: `「SpecDojo が gh を起動する実装はなく」は、ifx-cmd-github-cli の purpose「guarded-push —wait-checks と wait-checks が…完了を待つ」と実装 src/git/github-checks.ts に反する。`
- F010 \[minor/vp-arc-cross-document-consistency; line=10; anchor=`"# 対象の範囲は AI provider CLI と Git/GitHub のコマンド連携とする。"`; cause=document\]: `ifx-index は対象をコマンド連携に限るが、ifx-file-agent-evidence は「外部ファイル連携仕様」を名乗り based_on に ifx-index を宣言しており、一覧に対応する連携がないため、対象に含めるか対象外かを示す必要がある。`
- F011 \[minor/vp-arc-cross-document-consistency; line=88; anchor=``"# 同文書の `_UNDECIDED_` が正本で、判断の経緯は完了済みの"``; cause=document\]: ``受付結果の判定などを ifx-cmd-github-cli の `_UNDECIDED_` が正本とするが、同文書の `_UNDECIDED_` は API の利用上限とトークン種別・権限範囲だけで、受付結果の判定の未決はない。``
- F012 \[note/vp-arc-cross-document-consistency; line=89; anchor=`"# [[prj-0001:pjr-cjmn-ifx-cmd-git-github|PJR-CJMN]] の対応結果にある。未決を進める登録簿の項目はまだない。"`; cause=document\]: `ifx-cmd-github-cli は未決の追跡を完了済みの PJR-CJMN とするが、ifx-index は進める登録簿の項目がないとしており、詳細仕様側の記述をそろえるとよい。`
- F013 \[major/vp-arc-technical-constraints; line=73; anchor=`"source: 人・対話型オーケストレーター（SpecDojo は gh を起動しない。書き込みは人が実行する）"`; cause=document\]: `gh を起動しないという前提が誤りで、SpecDojo 側に必要な gh の版・認証・読み取り権限や時間上限という技術制約があることを一覧からたどれない。`
- F014 \[minor/vp-arc-technical-constraints; line=37; anchor=`"再実行による利用枠消費・重複変更を考慮し、作業担当へ再開判断を引き継ぐ。"`; cause=document\]: `利用制限・接続失敗で代替の agent（provider）へ自動で切り替わる場合があることが読めず、すべて作業担当が再開を判断する方式に見える。`
- F015 \[minor/vp-arc-conciseness; line=88; anchor=``"# 同文書の `_UNDECIDED_` が正本で、判断の経緯は完了済みの"``; cause=document\]: `未決の正本・判断の経緯・起票なしの説明が Git の項目と重複し、gh を起動しない旨も source と重なるため、共通のコメント1か所にまとめられる。`
- F016 \[major/vp-dev-implementation-readiness; line=85; anchor=`"# 詳細契約は ifx-cmd-github-cli（draft）で整理した。SpecDojo が gh を起動する実装はなく、"`; cause=document\]: `実装済みの gh による検査の読み取りが「実装はない」とされ、DEV が一覧を実装スコープの参照にすると該当する実装と改修対象を落とす。`
- F017 \[major/vp-qe-done-criteria; line=72; anchor=`"- name: GitHub との成果物共有状態の確認・更新"`; cause=document\]: `GitHub 連携の方式・実装有無が現行と食い違うため、スコープ承認・設計入力・テスト対象・実装スコープの完了条件を満たさない。`
- F018 \[major/vp-qe-verifiability; line=90; anchor=`"# 外部結合テスト着手前に接続・認証拒否・受付結果不明時の期待結果を確認するまで受入を保留する。"`; cause=document\]: `外部結合テスト前の確認対象が接続・認証拒否・受付結果不明だけで、SpecDojo が実行する gh の検査待ち（成功・失敗・時間切れ）をテスト対象として識別できない。`
- F019 \[minor/vp-qe-verifiability; line=70; anchor=`"# 外部結合テスト着手前に結果照合・競合時の期待結果を確認するまで、当該経路の受入を保留する。"`; cause=document\]: `保留を解除する「確認」の記録先と合格の状態が定まっておらず、解除できたかを pass / fail で判定できない。`
- F020 \[major/vp-qe-omissions-consistency; line=73; anchor=`"source: 人・対話型オーケストレーター（SpecDojo は gh を起動しない。書き込みは人が実行する）"`; cause=document\]: `source の記述が参照先 ifx-cmd-github-cli と矛盾し、SpecDojo の読み取り責務と人の書き込み責務の分担が欠けている。`
- F021 \[minor/vp-qe-omissions-consistency; line=14; anchor=`"# 以下のタイミング・失敗時の扱いは設計入力の仮定であり、現行実装の保証を表さない。"`; cause=document\]: ``仮定を示す `_ASSUMPTION_` ラベルと解消の条件がなく、実装に基づく記述と仮定の記述を区別できない。``
- F022 \[minor/vp-ux-readability; line=36; anchor=`"agent の報告タグの欠落はこの欠落に含めず、完了の判定は詳細仕様に従う。"`; cause=document\]: `「agent の報告タグの欠落はこの欠落に含めず」は「欠落」が重なり、説明のない「報告タグ」も出るため、何が完了扱いにならないのかを読み取りにくい。`
- F023 \[minor/vp-ux-user-flow; line=92; anchor=`"# 外部結合テストの着手前に、各連携の確認と詳細契約の未決の解消を PM が確かめる。"`; cause=document\]: `全連携にかかる確認と公開判断の条件が GitHub の項目内にあるため、他の連携の読者が見落とすので、行頭のコメントへ移す必要がある。`
- F024 \[note/vp-ux-language-consistency; line=11; anchor=`"# 人と AI Agent が同じ仕様・作業結果を引き継ぐための境界を整理する。"`; cause=document\]: `冒頭の「AI Agent」と後続の「agent」は表記をそろえるとよい。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/run/agent.ts`（implementation）: exec コマンド入口から到達するAI provider CLIの起動コマンド解決・非対話実行、Git操作（worktree作成・commit・push等）の実行箇所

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

- 外部連携の一覧・連携方式・タイミングが業務観点で整理されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 外部連携のスコープと方式を承認できること
- [ARC] 外部システム連携設計（プロトコル・認証・エラー処理）の入力として参照できること
- [QE] 外部結合テストの対象が識別できること
- [DEV] 外部I/F実装スコープの参照として使えること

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

`共通規約 sha256:9c8671ff71f06d1bee9c31b1a33f55d8b2f47442c9526bef5ee1aa0dc1a576e3` `docs/ja/projects/prj-0001/execution/conventions/9c8671ff71f06d1bee9c31b1a33f55d8b2f47442c9526bef5ee1aa0dc1a576e3.txt`
