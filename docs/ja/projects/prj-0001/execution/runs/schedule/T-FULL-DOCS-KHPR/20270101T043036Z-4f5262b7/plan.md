---
specdojo:
  id: prj-0001:xep-t-full-docs-khpr-20270101t043036z-4f5262b7
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-KHPR
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md
---

# Edit Plan: T-FULL-DOCS-KHPR

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 業務受入条件（報告）
- `depends_on`:
  - [[bps-reporting-monitoring-detection]]
  - [[bps-reporting-consistency-delegation]]
  - [[bps-reporting-conditional]]
  - [[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- `based_on`（対象成果物の frontmatter）: [[bps-reporting-monitoring-detection]]、[[bps-reporting-consistency-delegation]]、[[bps-reporting-conditional]]、[[prj-0001:prj-success-criteria-and-acceptance-criteria]]
- 個票の `入力`: なし
- `overview`: 進捗監視・検知から報告記録・議事録作成までが業務として成立することを確認する
- `path`: `cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-KHPR/20270101T043036Z-4f5262b7/result.md`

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

- F001 \[minor/vp-po-purpose-alignment; line=12; anchor=`"- 根拠: [[bps-reporting-monitoring-detection|報告対象確定・進捗集計]]、[[bps-reporting-consistency-delegation|進捗報告確定]]、[[bps-reporting-conditional|条件付き報告]]。[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の AC-02（判断者と費用・作業を追跡できる）と AC-04（未達の是正・再判定を記録できる）に必要な記録を、報告で確かめられる形にする。本書の合格だけでは、プロジェクトの受入を満たしたと扱わない。"`; cause=document\]: `AC-02・AC-04 に必要な記録を報告で確かめる形にすると述べるが、どのシナリオ・ケースが費用・作業時間や是正・再判定の記録を確かめるかが示されていないので、対応を示すか根拠の主張を限定する。`
- F002 \[minor/vp-po-decision-readiness; line=197; anchor=``"_ASSUMPTION_: 業務プロセス仕様は会議の結果を確認するところまでを定め、議事録を作る手順を定めていない。本シナリオは、決定またはアクションが生じた会議について、会議の確認者の確認を得て `BA` が議事録を作る前提とする。`BA` と `PM` が業務プロセス仕様へ反映するかを確かめる。"``; cause=document\]: `議事録作成の仮定を BA と PM が確かめるとしているが、確かめる時点と、確かめるまで BAC-06 の承認をどう扱うかがないので、未決事項の表の会議の論点と結び付けて記す。`
- F003 \[minor/vp-pm-plan-feasibility; line=244; anchor=``"| _UNDECIDED_: 全入力を同じ時点に固定するか                    | BAC-01・BAC-02。過去の期間は記録で確かめられる範囲に限り、ほかは未確認とする           | `ARC`        | 実装に仕組みを足すか、完了の条件を緩めるかを決める           | [[bps-reporting-monitoring-detection]] の「未決事項」。個票は未起票                                      |"``; cause=document\]: `「判断時点・解消条件」の列に決める内容だけがあり、いつまでに決めるかがないので、受入の試行前などの判断時点を足す。`
- F004 \[minor/vp-pm-dependency-risk; line=249; anchor=``"| _UNDECIDED_: 週次進捗報告の定期起動を再び設けるか            | 本書は要求による報告だけを扱う。定期起動を加える場合は、契機と期間のシナリオを追加する | `PM`         | `rtn-weekly-report` の定義が削除された後の扱いを個票で決める | [[prj-0001:pjr-3tmc-weekly-report-enable-routine\\|PJR-3TMC]]                                             |"``; cause=document\]: `追跡先の PJR-3TMC は無効な routine を有効にする内容で、定義が削除されたことと扱いの決定を含まないので、個票の更新が必要であることを記す。`
- F005 \[minor/vp-pm-control-reporting; line=243; anchor=``"| _UNDECIDED_: PM が確認する経路と、確認記録の保存先・保持期間 | BAC-04。観測先が定まるまで、合否を判定しない                                           | `PM`、`ARC`  | 受入の試行前に、PM の確認を確かめる記録を決める              | [[bps-reporting-consistency-delegation]] の「未決事項」。個票は未起票                                    |"``; cause=document\]: `合否の判定を止める論点が「個票は未起票」のままで、誰がいつ起票するかが分からないので、起票の対象と担当・時点を示す。`
- F006 \[major/vp-ba-requirements-completeness; line=12; anchor=`"- 根拠: [[bps-reporting-monitoring-detection|報告対象確定・進捗集計]]、[[bps-reporting-consistency-delegation|進捗報告確定]]、[[bps-reporting-conditional|条件付き報告]]。[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の AC-02（判断者と費用・作業を追跡できる）と AC-04（未達の是正・再判定を記録できる）に必要な記録を、報告で確かめられる形にする。本書の合格だけでは、プロジェクトの受入を満たしたと扱わない。"`; cause=document\]: `AC-02 の費用・作業時間・判断者の追跡と、AC-04 の是正内容・担当・期限・再判定結果の記録を確かめる期待結果やケースが BAC-01〜06 にないので、ケースを足すか対象外として委譲先を示す。`
- F007 \[minor/vp-ba-requirements-completeness; line=78; anchor=`"- 引き継ぎ先・内容・再開条件: PM または正本の更新担当が、影響範囲、理由、必要な補完、再開条件を確認できる。解消後は照合からやり直す。解消できない場合は、範囲を切り分けた留保付きの報告か、確定保留の記録を残す。"`; cause=document\]: `BPS の受入観点にある「正本間の矛盾」と「過去期間を現在の表示だけで報告しようとする」場合のケースがなく、解消できないときの留保付き報告の合否も確かめられないので、ケースを足す。`
- F008 \[minor/vp-ba-stakeholder-clarity; line=140; anchor=`"- PM が集計を正本と照合し、完了、進行中、課題、次の作業、判断要求をまとめて確定し、関係者が参照できる形で提供する。"`; cause=document\]: `報告の受け手が「関係者」だけで、誰が参照できれば提供完了かを判定しにくいので、PO・task owner などの受け手か、共有範囲を定める根拠を示す。`
- F009 \[minor/vp-arc-cross-document-consistency; line=12; anchor=`"- 根拠: [[bps-reporting-monitoring-detection|報告対象確定・進捗集計]]、[[bps-reporting-consistency-delegation|進捗報告確定]]、[[bps-reporting-conditional|条件付き報告]]。[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の AC-02（判断者と費用・作業を追跡できる）と AC-04（未達の是正・再判定を記録できる）に必要な記録を、報告で確かめられる形にする。本書の合格だけでは、プロジェクトの受入を満たしたと扱わない。"`; cause=document\]: `` `dct-business-acceptance-criteria.yaml` の bac-reporting の note は根拠を AC-01 とするが、本書は AC-02 と AC-04 だけを根拠にしているので、どちらかを直して揃える。 ``
- F010 \[minor/vp-arc-cross-document-consistency; line=249; anchor=``"| _UNDECIDED_: 週次進捗報告の定期起動を再び設けるか            | 本書は要求による報告だけを扱う。定期起動を加える場合は、契機と期間のシナリオを追加する | `PM`         | `rtn-weekly-report` の定義が削除された後の扱いを個票で決める | [[prj-0001:pjr-3tmc-weekly-report-enable-routine\\|PJR-3TMC]]                                             |"``; cause=document\]: ``本書は `rtn-weekly-report` の定義が削除されたとするが、追跡先の PJR-3TMC と bps-reporting-monitoring-detection は「無効」として定義が残る記述なので、食い違いと直す先を示す。``
- F011 \[minor/vp-arc-technical-constraints; line=236; anchor=``"| BAC-04、BAC-05 | 定義 `job-weekly-report` は、記録を読めないときに未完了とし、統合の前に agent が review する                                  | PM の確認と確定、提供      | 定期起動の定義はない。PM の確認を記録する仕組みはない                                                               |"``; cause=document\]: `BAC-05 の公開可否の確認と、受け手が参照できることの確認について、システムが支えるのか人が担うのか、何が不足するのかが読み取れないので明記する。`
- F012 \[minor/vp-arc-conciseness; line=234; anchor=``"| BAC-01、BAC-02 | `src/dashboard/dashboard.ts` が生成時点、人の対応事項、Schedule・登録簿・評価の集計を出す。読めない個票と評価結果は件数を示す | 範囲の指定、正本との照合   | Schedule の未設定を明示しない場合がある。一部の章は読み取りに失敗しても理由を示さない。全入力を同じ時点に固定しない |"``; cause=document\]: `第2.7節の「不足」列（Schedule の未設定、読み取り失敗、同じ時点への固定、PM の確認記録）は未決事項の表でほぼ同じ内容を言い直すので、一方を参照にまとめる。`
- F013 \[minor/vp-arc-conciseness; line=110; anchor=`"- 停止時に確定しないもの: 案や起動だけの対応を解決済みにしない。回答のない判断を決定済みにしない。"`; cause=document\]: `「停止時に確定しないもの」の内容が C-07〜C-09 の期待結果と重複するので、共通の原則かケースのどちらかにまとめる。`
- F014 \[minor/vp-arc-conciseness; line=177; anchor=`"- 停止時に確定しないもの: 不足する部分の確定、または該当する相手への提供を完了としない。"`; cause=document\]: `直後の C-14〜C-16 が同じ「確定せず」「提供せず」「完了とせず」を述べているので、重複を削る。`
- F015 \[minor/vp-arc-conciseness; line=1; anchor=`"# 業務受入条件（報告）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:bac-sample）の 1.7 倍（8,073 字、sample は 4,743 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F016 \[minor/vp-dev-implementation-readiness; line=243; anchor=``"| _UNDECIDED_: PM が確認する経路と、確認記録の保存先・保持期間 | BAC-04。観測先が定まるまで、合否を判定しない                                           | `PM`、`ARC`  | 受入の試行前に、PM の確認を確かめる記録を決める              | [[bps-reporting-consistency-delegation]] の「未決事項」。個票は未起票                                    |"``; cause=document\]: `PM の確認記録の経路・保存先が未定で、記録に最低限必要な項目もないため、実装の入力にできないので、必要な項目（確認者・時点・対象など）の案を示す。`
- F017 \[major/vp-qe-done-criteria; line=243; anchor=``"| _UNDECIDED_: PM が確認する経路と、確認記録の保存先・保持期間 | BAC-04。観測先が定まるまで、合否を判定しない                                           | `PM`、`ARC`  | 受入の試行前に、PM の確認を確かめる記録を決める              | [[bps-reporting-consistency-delegation]] の「未決事項」。個票は未起票                                    |"``; cause=document\]: `BAC-04 は観測先が定まらず合否を判定しないとしており、判定基準の承認と受入テスト設計の条件が未充足なので、確認の記録を定めるか暫定の観測先を決める。`
- F018 \[major/vp-qe-verifiability; line=144; anchor=`"- 状態・記録の変化: 対象、時点、確認した範囲、根拠、残る判断先が分かる報告を、受け手が参照できる。次の作業には担当と期日がある。PM が確認したことを記録から確かめられる。"`; cause=document\]: `「PM が確認したことを記録から確かめられる」の記録が未定で、C-11〜C-13 の pass / fail を判定できないので、観測する記録を定める。`
- F019 \[minor/vp-qe-verifiability; line=59; anchor=``"| C-01〜C-03、状態・記録の変化 | `QE`   | 引き渡し時 | 進捗集計、各正本         | 対象・時点・件数・状態と、根拠への参照 |"``; cause=document\]: `BAC-01 の期待結果にある生成時点と、予定・実績・品質評価（未評価を含む）の区別が照合対象にないので足す。`
- F020 \[minor/vp-qe-omissions-consistency; line=124; anchor=``"| C-07、C-08                  | `QE`   | 引き渡し時         | 見張りの記録、実行記録、整理結果 | 案・着手・結果の区別と根拠           |"``; cause=document\]: `BAC-03 の判定方法に、状態・記録の変化（新たな課題と判断要求の登録簿 ID）と、停止時に確定しないものへの対応が明示されていないので足す。`
- F021 \[minor/vp-qe-omissions-consistency; line=212; anchor=`"- 引き継ぎ先・内容・再開条件: 未確認の内容は、確認者と再確認の条件を付けて報告の確定へ渡す。確認後に議事録へ反映する。"`; cause=document\]: `BAC-06 の引き継ぎ（確認者と再確認の条件を付けて報告の確定へ渡す）に対応する判定方法の行がないので足す。`
- F022 \[minor/vp-qe-omissions-consistency; line=206; anchor=``"- `BA` が決定、アクション、保留事項を会議の確認者に確かめて議事録に記録し、対応が要る課題・リスク・変更要求は登録簿へ起票して、結果を報告の確定へ渡す。"``; cause=document\]: `操作で記録する保留事項が、期待結果にも判定方法にも現れないので、残る内容と確かめ方を足す。`
- F023 \[minor/vp-ux-readability; line=234; anchor=``"| BAC-01、BAC-02 | `src/dashboard/dashboard.ts` が生成時点、人の対応事項、Schedule・登録簿・評価の集計を出す。読めない個票と評価結果は件数を示す | 範囲の指定、正本との照合   | Schedule の未設定を明示しない場合がある。一部の章は読み取りに失敗しても理由を示さない。全入力を同じ時点に固定しない |"``; cause=document\]: `表の1つのセルに実装の挙動と複数の不足が詰まっていて対応を追いにくいので、不足を論点ごとに分けるか未決事項の表への参照にする。`
- F024 \[minor/vp-ux-user-flow; line=228; anchor=`"### 2.7. システムの支えと人が担う部分"`; cause=document\]: `実装の状況を示す節が「受入条件」の章にあり、条件と現状を混同しやすいので、章を分けるか、現状であって条件ではないことを章の冒頭で示す。`
- F025 \[minor/vp-ops-release-readiness; line=239; anchor=`"## 3. メモ / 将来課題"`; cause=document\]: `未決事項の表で、受入の確定を止める論点と当面の扱いで進められる論点が区別されていないので明示する。`
- F026 \[minor/vp-ops-operability; line=230; anchor=`"受入条件を満たす手段の、2027-01-01 時点の状況を示す。実装の記述を読んだ確認であり、受入を試行した結果ではない。"`; cause=document\]: `2027-01-01 時点の実装状況は古くなりやすいのに、見直す契機と担当がないので、未決事項の解消時や実装の変更時に更新することを示す。`
- F027 \[major/vp-qe-config-validity; line=197; anchor=``"_ASSUMPTION_: 業務プロセス仕様は会議の結果を確認するところまでを定め、議事録を作る手順を定めていない。本シナリオは、決定またはアクションが生じた会議について、会議の確認者の確認を得て `BA` が議事録を作る前提とする。`BA` と `PM` が業務プロセス仕様へ反映するかを確かめる。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
