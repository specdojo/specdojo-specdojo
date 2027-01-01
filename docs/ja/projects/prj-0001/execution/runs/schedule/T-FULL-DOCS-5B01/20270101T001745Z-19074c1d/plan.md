---
specdojo:
  id: prj-0001:xep-t-full-docs-5b01-20270101t001745z-19074c1d
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-5B01
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md
---

# Edit Plan: T-FULL-DOCS-5B01

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 業務受入条件（登録簿ライフサイクル）
- `depends_on`:
  - [[bps-register-required]]
  - [[bps-register-response]]
  - [[bps-register-resume-audit]]
  - [[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- `based_on`（対象成果物の frontmatter）: [[bps-register-required]]、[[bps-register-response]]、[[bps-register-resume-audit]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- 個票の `入力`: なし
- `overview`: 登録項目の起票から対応・終了判断・再開までが業務として成立することを確認する
- `path`: `cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-5B01/20270101T001745Z-19074c1d/result.md`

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

- F001 \[minor/vp-po-purpose-alignment; line=12; anchor=`"- 根拠: [[bps-register-required|登録簿・必須プロセス]]、[[bps-register-response|登録簿・対応・調査]]、[[bps-register-resume-audit|登録簿・再開・監査・ID復旧]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の AC-01・AC-02・AC-04。この受入だけでプロジェクト全体の受入を満たすとは扱わない。状態と遷移の正本は [[stsd-register-entry|登録項目個票のステータス定義]] とする。"`; cause=document\]: `根拠に AC-01・AC-02・AC-04 を挙げているが、どのシナリオがどの AC のどの部分を支えるかが書かれておらず、各シナリオの「根拠」にも AC が現れない。特に AC-04（未達 ID・是正内容・期限・再判定結果の記録）に当たるシナリオを特定できないため、AC ごとに対応するシナリオ ID を示すか、対応のない AC を根拠から外す。`
- F002 \[minor/vp-pm-dependency-risk; line=145; anchor=``"根拠: [[stsd-register-entry|登録項目個票のステータス定義]] の「共通条件と審査・承認」と `T-09`〜`T-24`・`T-41`・`T-43`。承認者と証跡は同章の type 別の表を正本とする。"``; cause=document\]: ``BAC-06 は `stsd-register-entry` だけを根拠とし、承認者と証跡の正本もここに置いているが、本書の `based_on` にもカタログの `depends_on` にもこの文書がない。遷移 ID や承認者の表が変わっても、宣言済みの依存からは影響を検出できない。`based_on` とカタログへ追加するか、BPS 側の根拠を併記する。``
- F003 \[minor/vp-pm-control-reporting; line=252; anchor=``"| BAC-07      | `src/register/transition-commands.ts`                                    | 一部不足。完了日時の削除と終端以外の拒否はある。再開の理由と承認は必須でなく、待機中への再開では新しい待機理由を指定できない       |"``; cause=document\]: `待機中への再開で新しい待機理由を指定できないことは、「承認・証跡・理由を強制するか」とは別の機能不足だが、メモ / 将来課題の表に論点・担当・追跡先がない。変更要求の候補として1行加えるか、既存の論点に含めて扱いを明記する。`
- F004 \[minor/vp-ba-requirements-completeness; line=153; anchor=``"- 権限者が判断し、判断を記録する。統合後の review を有効にした `todo`・`issue` の実行では runner が完了を記録し、`handoff` は受け取った主体が記録する。"``; cause=document\]: ``BAC-06 は根拠に `T-43` を含め、操作でも `handoff` の受け取りに触れているが、期待結果 C-13〜C-18 に受け取りのケースがない。正本が定める「受け取った主体が内容を読み、要約を結論へ記録し、承認は要らない」を受入で確かめられず、`note`・`handoff` が却下と延期の対象外であることも C-14・C-15 から読めない。`handoff` のケースと、C-14・C-15 の対象 type を加える。``
- F005 \[minor/vp-ba-stakeholder-clarity; line=16; anchor=``"| `BA`・`QE` | 各シナリオの結果を記録から判断できること（AC-01 の確認者） |"``; cause=document\]: ``役割の表は全シナリオの確認者を `BA`・`QE` としているが、判定方法では BAC-03・05・07・08 を PM、BAC-04 を項目 owner が照合する。BAC-03・07・08 では PM が操作の担当も兼ねており、誰の確認で合格になるか、`BA`・`QE` が PM の照合結果を確かめるのかが読み取れない。PM・項目 owner の役割を表に加え、最終の合否を決める確認者との関係を示す。``
- F006 \[minor/vp-arc-conciseness; line=260; anchor=``"| _UNDECIDED_: 承認・証跡・理由を CLI で強制するか、人の確認で足りるとするか（[[stsd-register-entry\\|ステータス定義]] の `M-01`） | BAC-02・05〜07。決まるまでは人の確認を含めて判定し、CLI の受け付けを合格の根拠にしない | 方針の判断者は未定（PM が登録簿へ起票して定める）。強制する変更の承認は `change-request` の権限者 | 受入の合格を判定する前に、不足を直すか運用で補うかを決める | 登録簿は未起票                                                                                           |"``; cause=document\]: `「CLI の受け付けを合格の根拠にせず、人の確認を含めて判定する」という扱いが、受入条件の冒頭とこの行で重複し、BAC-06 の判定方法と実装との対応の表の各行でも繰り返されている。判定の原則は受入条件の冒頭にまとめ、この行は未決の論点と影響するシナリオだけに絞れば、判断情報を失わずに短くできる。`
- F007 \[minor/vp-arc-conciseness; line=1; anchor=`"# 業務受入条件（登録簿ライフサイクル）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:bac-sample）の 1.56 倍（7,419 字、sample は 4,743 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F008 \[minor/vp-dev-testability; line=248; anchor=``"| BAC-03      | `src/register/triage-command.ts`、`src/orchestrator/inbox-triage.ts`     | 対応あり（`tests/src/register/inbox.test.ts`）。AI Agent の案の拒否は未照合                                                        |"``; cause=document\]: ``AI Agent の案の拒否を「未照合」としているが、`tests/src/orchestrator/inbox-triage.test.ts` に、許されない操作・状態遷移・成果物の変更を含む案の拒否と、実行中に変わったパスの検出のテストがある。BAC-03 の期待結果の半分に当たるため、このテストを照合して結果とパスを載せる。``
- F009 \[minor/vp-qe-verifiability; line=141; anchor=`"- PM が停止の直後に、状態・待機理由・再開条件・保持した成果を照合する。"`; cause=document\]: `BAC-05 の確認時点が「停止の直後」だけで、C-12 の「復旧後に反映を確かめ直す」を確認する時点がなく、C-09 の補完先や C-12 の未共有の表示も照合対象に含まれない。期待結果またはケースごとに、確認時点・観測先・照合対象を対応させる。`
- F010 \[minor/vp-qe-verifiability; line=191; anchor=`"- PM が再開の前後で、個票の状態・結論・完了日時と再開のイベントを照合する。"`; cause=document\]: `BAC-07 の照合対象は個票の状態・結論・完了日時と再開のイベントだけで、期待結果の「type 別に正しい段へ渡る」「再開しない理由が残る」「終端でない項目の再開は拒否される」をどの記録で確かめるかが決まらない。それぞれの観測先を加える。`
- F011 \[minor/vp-qe-verifiability; line=164; anchor=``"| C-18      | 担当ロールを持たない主体が `decided` を記帳        | 警告が出る。記帳は止めないため、確認者が判断者の権限を確かめる                |"``; cause=document\]: ``C-18 は無条件に警告が出るように読めるが、`src/register/owner-mismatch.ts` が警告するのは、`decision`・`question` で記帳の主体を明示し、担当が名簿の人の持つロールで、不一致を許す指定がない場合だけである。条件の欄に対象 type と前提を加えないと、試行の結果が期待結果と食い違う。``
- F012 \[minor/vp-qe-omissions-consistency; line=66; anchor=`"- 保存・共有に失敗した場合は成功と扱わず、保存済みの個票・履歴を保持して復旧する。起票を重ねない。"`; cause=document\]: `BAC-02 は、根拠不足（決定の確定を止め、情報の補完後に再開）と、保存・共有の失敗（成功と扱わず、記録を保持して復旧）を一つにまとめている。両者は停止範囲と再開先が異なり、rulebook の「停止範囲や再開先が異なる場合はシナリオを分ける」に合わない。ケース ID もなく個別に合否を追えないため、シナリオを分けるか、少なくともケースとして識別する。`
- F013 \[minor/vp-qe-omissions-consistency; line=253; anchor=``"| BAC-08      | `src/exec/register-resume.ts`、`src/exec/run/register-resume.ts`         | 対応あり（`tests/src/exec/register-resume.test.ts`）。再開条件の成立は PM が確かめる                                               |"``; cause=document\]: `凡例は人の確認が要るものを「一部不足」と定めているが、BAC-08 は再開条件の成立を PM が確かめるとしながら「対応あり」としている。同じ基準で BAC-01・04 は「一部不足」であり、判定がそろっていない。ラベルを直すか、凡例に前提の確認を除く旨を加える。`
- F014 \[major/vp-qe-config-validity; line=262; anchor=``"| _TODO_: 受入の試行                                                                                                              | 全シナリオ。本書の確定を試行の合格とは扱わない                                         | `BA`・`QE` が確かめ、`PO` が承認する                                                              | 代表試行の条件が決まった後、ケースごとの結果を記録する     | [[prj-0001:prj-success-criteria-and-acceptance-criteria\\|成功基準と受入条件]] の「例外条件と未解決事項」 |"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
