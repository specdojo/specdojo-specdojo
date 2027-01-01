---
specdojo:
  id: prj-0001:xep-t-full-docs-bac-routine-070-20270101t004013z-35237720
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-bac-routine-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md
---

# Edit Plan: T-FULL-DOCS-bac-routine-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 業務受入条件（定期処理）
- `depends_on`:
  - [[bps-routine-required]]
  - [[bps-routine-register-schedule-cycle]]
  - [[bps-routine-job-run]]
  - [[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- `based_on`（対象成果物の frontmatter）: [[bps-routine-required]]、[[bps-routine-register-schedule-cycle]]、[[bps-routine-job-run]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- 個票の `入力`: なし
- `overview`: 定期実行対象選択から登録項目・Schedule・job runの反映までが業務として成立することを確認する
- `path`: `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-bac-routine-070/20270101T004013Z-35237720/result.md`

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

- F001 \[minor/vp-ba-requirements-completeness; line=125; anchor=`"- 開始状態: 条件に合う項目と合わない項目が登録簿にある。"`; cause=document\]: `C-13 は先行項目が完了した項目だけの実行を期待するが、開始状態に先行項目が未完了の項目がなく除外を確かめられないため、その項目を前提に加える。`
- F002 \[minor/vp-ba-requirements-completeness; line=53; anchor=``"| C-03      | 予定時刻を複数回過ぎた定義（`latest` と `all` の 2 件） | `latest` は最新の 1 回だけ、`all` は過ぎた回を古い順に要求する          |"``; cause=document\]: ``競合のない状態で `missed_run: skip` の定義が過ぎた予定時刻を実行せず記録もしないことを確かめるケースがないため追加する。``
- F003 \[minor/vp-ba-requirements-completeness; line=197; anchor=`"| C-22      | 別の端末が同じ実行機会を実行中                          | 要求を発行せず、理由と流し直し待ちが履歴に残る                                 |"`; cause=document\]: `lease を取れない場合のうち、実行機会が既に完了している場合（要求せず消化済みとする）のケースがないため追加するか対象外と明記する。`
- F004 \[minor/vp-ba-stakeholder-clarity; line=226; anchor=`"- 引き継ぎ先・内容・再開条件: PM が朝報告と記録から、再開・手直しの起票・破棄・定義の停止のいずれかを決め、登録簿または定義に残す。再開は原因を直したうえで利用者が承認する。"`; cause=document\]: `再開を承認する「利用者」が役割の表にも定義にもなく、直前で次の行動を決める PM との分担が分からないため、役割を特定する。`
- F005 \[minor/vp-arc-cross-document-consistency; line=194; anchor=``"| C-19      | 経過時間、または `latest`・`all` の予定時刻の定義が競合 | 待たずにスキップし、次の定時の起動で同じ機会を流し直す。待ちの理由が履歴に残る |"``; cause=document\]: `` `specdojo:job-definition-standard` の「`task.steps` を使う Job は project 実行 lock を排他的に取得するまで待つ」と C-19 の「待たずにスキップ」が食い違うため、C-19 の対象から steps Job を除くか期待結果を分ける。 ``
- F006 \[major/vp-arc-technical-constraints; line=83; anchor=`"| C-07      | ジョブ定義が指名した agent が名簿にない              | ジョブ定義を確定せず、差戻し理由を返す。名簿は自動で変えない |"`; cause=document\]: ``現行の `src/job/definition.ts` は定義の検証で agent 名簿を読まず Run の解決時に失敗するため、C-07 の期待結果が自動検証の要求か人の確定判断かを明示し、実装との差は未決事項か登録簿の候補にする。``
- F007 \[minor/vp-arc-technical-constraints; line=184; anchor=`"- 共通前提との差分: 同じプロジェクトで別の実行が進行中である、または複数の端末が同じ実行機会を取り合う。"`; cause=document\]: ``C-22 の成立に要る前提（project の同期が有効で `policy.lease` が `false` でない）がないため追記する。``
- F008 \[minor/vp-arc-conciseness; line=5; anchor=`"定期実行定義のうち実行すべきものだけを選び、ジョブの実行を job run として記録し、登録項目と Schedule のタスクへ結果を反映して、進まなかった理由を次の担当が追えることを確認する。"`; cause=document\]: `冒頭の段落は概要の対象者・業務価値・利用場面の箇条書きと同じ内容を述べているため、削るか箇条書きへまとめる。`
- F009 \[minor/vp-arc-conciseness; line=32; anchor=`"登録項目と Schedule のタスクの成否は、定期実行の結果だけで判断せず、登録簿と Schedule の実行記録で確かめる。判定は、PM と OPS が観測先を照合し、QE が期待結果との一致を確かめる。すべてのケースが一致したシナリオを合格とする。"`; cause=document\]: `PM・OPS の照合と QE の一致確認は役割の表と各判定方法の表にあるため、全ケース一致で合格という条件だけを残す。`
- F010 \[minor/vp-arc-conciseness; line=284; anchor=`"| _TODO_: 本書の条件は試行していない                                                       | 全シナリオ。文書の確定を受入の合格実績とは扱わない                                        | PM、QE       | 受入テスト設計の後に試行し、結果を PO が確かめる     | 登録簿の項目は未起票                                                         |"`; cause=document\]: `「文書の確定を受入の合格実績とは扱わない」は rulebook の共通の決まりの再掲なので、未試行という事実だけを残す。`
- F011 \[minor/vp-arc-conciseness; line=1; anchor=`"# 業務受入条件（定期処理）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:bac-sample）の 1.73 倍（8,221 字、sample は 4,743 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F012 \[minor/vp-arc-single-responsibility; line=264; anchor=`"### 2.9. 実装と設計の対応"`; cause=document\]: ``実装ファイルの対応表は受入条件ではなく設計・追跡の情報なので、設計書 `sysd-job-execution` かトレーサビリティへ移して参照に置き換える。``
- F013 \[minor/vp-dev-implementation-readiness; line=170; anchor=`"| C-18      | 再開と自動実行を順に行う step が失敗 | step ごとの成否が実行の要約に残り、定期実行の結果は失敗になる |"`; cause=document\]: `C-18 はどの step が失敗するかと後続 step を実行するかが定まらないため、失敗させる step と後続の期待結果を指定する。`
- F014 \[minor/vp-qe-done-criteria; line=264; anchor=`"### 2.9. 実装と設計の対応"`; cause=document\]: `実装が各条件を満たせる設計かの確認結果と、満たせない条件（C-07 など）が示されておらず DC-003 を確認できないため、未充足の条件を明示する。`
- F015 \[minor/vp-qe-verifiability; line=141; anchor=`"| C-14      | 選んだ項目の一部が失敗する               | 項目ごとの成否と理由が残り、失敗した項目を完了扱いにしない         |"`; cause=document\]: `C-14 は失敗した項目の到達状態（待機中など）を示しておらず「完了扱いにしない」だけでは合否がぶれるため、期待する状態を指定する。`
- F016 \[minor/vp-qe-verifiability; line=224; anchor=`"| C-26      | 利用上限や中断で要求先が結果を返す       | 統合せず、作業場所と理由が残り、解除後に同じ Run を再開できる |"`; cause=document\]: `C-26 は定期実行の結果（失敗・部分成功・スキップのどれか）を示していないため指定する。`
- F017 \[minor/vp-qe-omissions-consistency; line=83; anchor=`"| C-07      | ジョブ定義が指名した agent が名簿にない              | ジョブ定義を確定せず、差戻し理由を返す。名簿は自動で変えない |"`; cause=document\]: `C-07 はジョブ定義の確定の場面で概要の対象範囲の外にあるため、対象範囲に含めると明記するか別の BAC へ移す。`
- F018 \[minor/vp-qe-omissions-consistency; line=89; anchor=`"| C-05、C-06                  | PM、QE | 起動の処理の終了後       | 検証結果、定期実行状態、実行履歴 | エラーの対象と理由、ほかの定義の実行有無 |"`; cause=document\]: `BAC-02 の「引き継ぎ先・内容・再開条件」に対応する確認者・観測先・照合対象の行が判定方法にないため追加する。`
- F019 \[minor/vp-qe-omissions-consistency; line=244; anchor=`"- OPS が予定・開始時刻、job run、実行履歴、先行処理の生存を照合する。"`; cause=document\]: `C-29 は別の期日の判定を始める場面だが、操作は OPS の照合だけなので、起動の操作を加える。`
- F020 \[minor/vp-ux-language-consistency; line=226; anchor=`"- 引き継ぎ先・内容・再開条件: PM が朝報告と記録から、再開・手直しの起票・破棄・定義の停止のいずれかを決め、登録簿または定義に残す。再開は原因を直したうえで利用者が承認する。"`; cause=document\]: `Role code で役割を示す文書の中で「利用者」が未定義のまま使われているため、該当する Role code に統一する。`
- F021 \[major/vp-qe-config-validity; line=26; anchor=`"_ASSUMPTION_: PM・OPS・QE の確認の分担は、BPS の主担当と AC-01・AC-02 の確認者から置いた案であり、PO が本書を承認するときに決める。"`; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
