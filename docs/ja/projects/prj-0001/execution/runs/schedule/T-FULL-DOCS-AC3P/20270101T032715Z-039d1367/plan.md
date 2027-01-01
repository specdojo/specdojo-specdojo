---
specdojo:
  id: prj-0001:xep-t-full-docs-ac3p-20270101t032715z-039d1367
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-AC3P
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - prj-0001:prj-fact-ledger
---

# Edit Plan: T-FULL-DOCS-AC3P

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 事実の台帳
- `depends_on`:  -
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書の一式を作る前に、題材の事実と足りない事実を出どころとともに書き出す
- `path`: `docs/ja/projects/prj-0001/020-project-definition/prj-fact-ledger.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-AC3P/20270101T032715Z-039d1367/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/prj-fact-ledger-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[major/vp-po-decision-readiness; line=82; anchor=`"## 7. 足りない事実"`; cause=document\]: `成功基準と憲章が未決とする「初期公開範囲」（PO が判定前に決める）と「第1回 GO / Not GO の判断日」が足りない事実の行に無く、人が決める事項を台帳から漏れなく拾えない。`
- F002 \[minor/vp-pm-control-reporting; line=89; anchor=``"| M-02 | 追加の支出と作業時間の上限                                                                                                                                                                                        | 憲章の予算枠、代表試行の計画、AI の利用枠の使い方                                | `question`（待つ）。金額と時間を書かない。決まるまで追加の支出をしない | `_UNDECIDED_`  | PO と PM。代表試行を始める前まで                                          | `PJR-MJC2` |"``; cause=document\]: ``M-02（M-03 も同じ）は扱いが `question`（待つ）なのに追跡先が決定済みの `decision`（PJR-MJC2）で、未回答の問いを追う項目がないため、`question` の ID か「候補」にする。``
- F003 \[major/vp-ba-requirements-completeness; line=99; anchor=``"| M-12 | `gh` の起動について、文書のどちらを直すか。[[cxd-specdojo]] と [[ifx-index]] は起動しない、[[ifx-cmd-github-cli]] と実装は起動すると書いている                                                                    | 外部との関係の図と、外部仕様の一覧の説明だけ                                     | 仮置き。実装に合わせ、読み取りのためだけに起動する、とする（F-17）     | `_ASSUMPTION_` | ARC。2 つの文書を次に手直しするとき                                       | -          |"``; cause=document\]: ``M-12 は `cxd-specdojo` が起動しない側、`ifx-cmd-github-cli` が起動する側としているが、現行は `cxd-specdojo` が起動すると書き、`ifx-cmd-github-cli` と `ifx-index` が起動しないと書くため、直す文書を取り違える。``
- F004 \[minor/vp-ba-requirements-completeness; line=78; anchor=`"| F-45 | 初期公開を GO とする       | SC-01〜SC-03 と AC-01〜AC-04 をすべて満たす                                                                                                                                             | 一つでも満たさない: GO にしない                                                                                                                                           | -                                                                                              | S-02             |"`; cause=document\]: `F-45 は「一つでも満たさない: GO にしない」とするが、S-02 は未達時に是正または期限付き例外を記録して PO が判断するとしており、例外の扱いが抜けている。`
- F005 \[major/vp-arc-cross-document-consistency; line=99; anchor=``"| M-12 | `gh` の起動について、文書のどちらを直すか。[[cxd-specdojo]] と [[ifx-index]] は起動しない、[[ifx-cmd-github-cli]] と実装は起動すると書いている                                                                    | 外部との関係の図と、外部仕様の一覧の説明だけ                                     | 仮置き。実装に合わせ、読み取りのためだけに起動する、とする（F-17）     | `_ASSUMPTION_` | ARC。2 つの文書を次に手直しするとき                                       | -          |"``; cause=document\]: `` `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md` の REL-06 は「`wait-checks` を使うときだけ `gh` を呼び出す」、`ifx-cmd-github-cli.md` は「現行は gh を起動する実装がなく」と書いており、M-12 の記述は両文書と逆になっている。 ``
- F006 \[minor/vp-arc-conciseness; line=37; anchor=`"| F-19 | GitHub Pages・Cloudflare（DNS）                                             | 静的に生成した文書の配信と名前解決                                                                                                       | 閲覧者の認証はしない（F-12）。可用性の目標値は M-09                                                              | S-04、S-12 |"`; cause=document\]: `F-19 の「閲覧者の認証はしない（F-12）」は F-12 の言い直しなので削れる。`
- F007 \[minor/vp-arc-conciseness; line=35; anchor=``"| F-17 | GitHub（`gh` を通す読み取り）                                               | push した commit の Actions run・check・status の結果。`specdojo wait-checks` と `guarded-push --wait-checks` だけが `gh` を起動して読む | CLI は PR の作成やマージなどの書き込みをしない。人が行う。「CLI は `gh` を起動しない」と書いた文書がある（M-12） | S-10、S-11 |"``; cause=document\]: ``F-17 の「「CLI は `gh` を起動しない」と書いた文書がある」は M-12 の再説なので、M-12 の参照だけにできる。``
- F008 \[minor/vp-arc-conciseness; line=1; anchor=`"# 事実の台帳: SpecDojo"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:kinuya-accounting-prj-fact-ledger-sample）の 1.66 倍（11,498 字、sample は 6,906 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F009 \[major/vp-qe-done-criteria; line=124; anchor=`"| S-14 | 文書     | [[cdfd-overview]]、[[stsd-register-entry]]、[[stsd-task-execution]]、[[stsd-deliverable]]、[[stsd-routine-run]]、[[stsd-job-run]]、[[br-execution-result-judgment]]（以上は下書き）、[[specdojo:exec-operation-guide]]（統合後の自動の終了）、[[prj-0001:pm-comprehension-debt-trial-plan]]（下書き）                    | 2027 年 1 月 1 日 |"`; cause=document\]: `完了条件「事実ごとに、出どころにあたって同じことを確かめられる」が、S-14 のように多数の文書を章の指定なしで束ねているため満たされていない。`
- F010 \[major/vp-qe-verifiability; line=124; anchor=`"| S-14 | 文書     | [[cdfd-overview]]、[[stsd-register-entry]]、[[stsd-task-execution]]、[[stsd-deliverable]]、[[stsd-routine-run]]、[[stsd-job-run]]、[[br-execution-result-judgment]]（以上は下書き）、[[specdojo:exec-operation-guide]]（統合後の自動の終了）、[[prj-0001:pm-comprehension-debt-trial-plan]]（下書き）                    | 2027 年 1 月 1 日 |"`; cause=document\]: `S-14 は約10件の文書を章なしで束ねており、F-01 や F-33 などの行からどの文書のどの章で確かめるかを特定できないため、文書ごとに ID を分けて章を示す。`
- F011 \[minor/vp-qe-verifiability; line=119; anchor=``"| S-09 | 実装     | `src/exec/types.ts`、`src/exec/events.ts`、`src/exec/agent-protected-config.ts`、`src/shared/agent-types.ts`、`src/shared/specdojo-members.ts`、`src/job/definition.ts`、`src/routine/definition.ts`、`src/grade/core.ts`、`src/grade/markdown.ts`、`docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`（合格点）      | `7865a477`        |"``; cause=document\]: ``冒頭の規則では `src/` と `.github/` 以外のパスは管理リポジトリのものになるが、`docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` は specdojo-cli にあるため、所在を誤って案内する。``
- F012 \[minor/vp-qe-omissions-consistency; line=12; anchor=``"| F-04 | 含めないもの | `kata`・`framework-docs`・`planning` のカタログの成果物、登録簿から生成する一覧、廃止した文書、型の修正                                                                              | S-03       |"``; cause=document\]: `題材の範囲の「含めないもの」は理由も書く決まりだが、F-04（F-05 も同じ）に含めない理由が無い。`
- F013 \[minor/vp-qe-omissions-consistency; line=27; anchor=`"| F-14 | 期限       | 初期公開の後に測る基準は、6 か月で外部のプロジェクトの利用が 3 件以上（SC-04）、9 か月で改善したという回答が 70% 以上（SC-05）、24 か月で活用事例が 3 件以上（SC-06）。起点の公開日（M-01）と第 1 回の GO / Not GO の判断日は決まっていない。基準の全文は S-02 を正とし、ここに写さない | S-01、S-02       |"`; cause=document\]: `事実の行 F-14 に「第 1 回の GO / Not GO の判断日は決まっていない」が M の ID なしで混ざっており、未決事項は足りない事実の章へ移して ID で参照する。`
- F014 \[minor/vp-ux-readability; line=80; anchor=``"| F-47 | npm へ公開の候補を登録する | `v*` のタグの push（または手動の起動）で始まり、依存の検査が通り、commit が `main` の上にあり、タグの名前が `package.json` の版と一致し（手動の起動では見ない）、版が公開済みの版と違う | 版が公開済みと同じ: 公開の段を飛ばす。ほかの条件を満たさない: 失敗で止まる。候補の登録の後は F-18                                                                         | -                                                                                              | S-13             |"``; cause=document\]: `F-47 は始まる契機と複数の条件、手動起動の例外を1セルの1文に詰めており、成り立つ条件のすべてを拾いにくい。`
- F015 \[minor/vp-ux-language-consistency; line=21; anchor=`"| F-08 | 事業の形   | MIT ライセンスの OSS。名簿にある人は 2 件で、全 8 ロールを兼ねる最終判断者と、BA だけの協力者役（複数人での試行用）である                                                                                                                                                               | S-04、S-06       |"`; cause=document\]: `「名簿にある人は 2 件」は人の数え方として不自然なので「2 人」にする。`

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

- 事業の事実・対象の種類と状態・仕事の区別・条件と例外が、業務の実態と合っていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 題材の範囲と、人が決める必要のある足りない事実が識別できること
- [ARC] 隣のシステムが持つ事実・渡せるものと、できないことが識別できること
- [QE] 事実ごとに、出どころにあたって同じことを確かめられること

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
