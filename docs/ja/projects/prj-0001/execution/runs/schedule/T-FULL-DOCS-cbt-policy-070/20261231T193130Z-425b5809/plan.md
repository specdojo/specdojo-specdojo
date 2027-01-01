---
specdojo:
  id: prj-0001:xep-t-full-docs-cbt-policy-070-20261231t193130z-425b5809
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-cbt-policy-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-policy.md
---

# Edit Plan: T-FULL-DOCS-cbt-policy-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: テスト方針
- `depends_on`:  -
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 契約の分け方、段と関門、テストダブルと環境、人が確かめるものを決める
- `path`: `cli:docs/ja/product/080-test-specs/cbt-policy.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-cbt-policy-070/20261231T193130Z-425b5809/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **QE（Quality Engineer）**
- 責務: 成果物と参考資料の品質基準、レビュー観点、schema 適合、文書間整合を確認する。

このロールが重視するレビュー観点:

- done_criteria 充足: 成果物カタログの done_criteria を満たしているか、未充足条件が明示されているか。
- 検証可能性: 成功基準、受入条件、品質基準、設定値が pass / fail を判定できる表現になっているか。
- 抜け漏れ・矛盾: 必須章、必須キー、参照、責務、禁止事項に抜け漏れや矛盾がないか。日本語以外の文書では、日本語を前提にした決まりを、ドキュメントメタ情報標準の「文書の言語と読み替え」で読み替えて判定する。
- 設定値の妥当性: 設定値・必須キー・参照が schema と整合し、妥当な値で過不足なく定義されているか。
- 型としての適合性: rulebook、recipe、sample、template が種別ごとの責務を守り、Kata 内部、Kata 相互、および参照する組織定義や生成物を含む適用先との関係が矛盾なく定義されているか。Kata に関するこれらの整合はこの観点で判定し、vp-arc-cross-document-consistency では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[major/vp-po-decision-readiness; line=35; anchor=``"| 導通テスト             | 組み立てた package を何もない環境に入れ、`init` → `doctor` → `register add` が通るか。公開の後に、npm の版での導入と文書サイトの案内先が開けるか                                 | `Onboarding`（macOS・Linux の Dev Container・Windows の Git Bash・英語の指定）、`tools/release/publish.mjs`、npm の版での導入（人が流す）                                                                 | 公開する commit の `Onboarding` が全組成功（取り消し・未完了は不合格）、公開後の導入が成功し、案内先の URL がすべて 200 を返す。公開前に失敗したら公開しない。公開後に失敗したら、直しを `hotfix/<版>` のパッチで出す | `Onboarding` は `develop`・`release/*`・`hotfix/*` への push ごと、公開後の確認は公開のたび                      |"``; cause=document\]: `導通テストの関門に公開後の npm 版の導入確認を含めながら、全5段の通過を公開条件としているため、公開前に進行可否を判断できない。公開前と公開後の判定を分け、それぞれの進行条件を示す必要がある。`
- F002 \[minor/vp-pm-plan-feasibility; line=92; anchor=``"| _UNDECIDED_: 5 段の関門を公開の条件にし始める版。今の公開の手順は、SAC の判定・BAC の試行・`wait-checks` の記録を求めていない                                     | 段と関門                   | 決まるまでは今の公開の手順で進め、足りない記録は「未確認」として件数を示す。5 段の関門を通ったとは扱わない         | `PO`                      |"``; cause=document\]: `5段の関門を適用し始める版の決定時期または判断契機が示されていないため、移行作業の順序付けと進捗確認ができるようにする必要がある。`
- F003 \[minor/vp-ba-requirements-completeness; line=23; anchor=``"| サービスの品質 | 確かめを経ない変更・昇格・記録への漏れが 0 件（`nfr-sec-001`〜`nfr-sec-018`、`SAC-SEC-01`〜`SAC-SEC-18`）。信頼性・可用性・保守性・完全性・性能・運用・操作性は _TODO_: 正本の `nfr-*` が未作成のため、できたら足す | 該当なし（I/F 仕様に応答時間・稼働率の約束がない。待つ上限は自分の側の設定で決める）                                  | 該当なし（I/F 仕様に実行時間の約束がない）                                                       | 該当なし（I/F 仕様で API の利用枠が未決。1 回 30 秒の上限は自分の側の対処）                                |"``; cause=document\]: `信頼性・可用性・性能など7領域の正本が未作成で、守る品質と受入条件を利用者視点で確認できない。各正本の作成後に対象契約と関門を補う必要がある。`
- F004 \[minor/vp-dev-implementation-readiness; line=39; anchor=``"- 流す契機（commit ごと・push ごとに流さないもの）: `cbt-contracts` の、変えた正本・部品・相手の行と、同じ接点の行を流す。"``; cause=document\]: ``変更から実行対象を選ぶ際の参照先 `cbt-contracts` が未作成のため、変更対象ごとに流す契約を網羅的に特定できない。暫定的な選定方法か契約一覧の整備が必要である。``
- F005 \[minor/vp-dev-testability; line=33; anchor=``"| 相手の契約のテスト     | AI provider CLI の起動・報告・終了コード、Git の終了コードと出力、`gh` の応答と失敗の分類                                                                                        | 記録へは代役のテスト（「代役と環境」）、Git の実物は `test:integration`、provider の実物は `exec smoke` と、組み立てた package での `exec run --register`、`gh` の実物は `wait-checks`                    | 代役のテストと Git の実物のテストの失敗 0 件、公開する版で provider の実物の実行が終了コード 0 で終わった記録がある、`wait-checks` が公開する commit の検査の結果を返した記録がある                                   | 代役と Git は push ごと、provider と `gh` の実物はリリース前と「流す契機」のとき                                 |"``; cause=document\]: `` `wait-checks` が検査結果を返した記録だけでは、対象の検査が成功したのか失敗したのかを関門から判定できない。成功とみなす結果および失敗・未完了時の扱いを示す必要がある。 ``
- F006 \[major/vp-qe-done-criteria; line=35; anchor=``"| 導通テスト             | 組み立てた package を何もない環境に入れ、`init` → `doctor` → `register add` が通るか。公開の後に、npm の版での導入と文書サイトの案内先が開けるか                                 | `Onboarding`（macOS・Linux の Dev Container・Windows の Git Bash・英語の指定）、`tools/release/publish.mjs`、npm の版での導入（人が流す）                                                                 | 公開する commit の `Onboarding` が全組成功（取り消し・未完了は不合格）、公開後の導入が成功し、案内先の URL がすべて 200 を返す。公開前に失敗したら公開しない。公開後に失敗したら、直しを `hotfix/<版>` のパッチで出す | `Onboarding` は `develop`・`release/*`・`hotfix/*` への push ごと、公開後の確認は公開のたび                      |"``; cause=document\]: `公開後の導入成功を含む導通テスト全体を公開前に通す構成では、段と関門から公開へ進めるかを判断できない。公開前の条件と公開後の確認を分離する必要がある。`
- F007 \[major/vp-qe-verifiability; line=35; anchor=``"| 導通テスト             | 組み立てた package を何もない環境に入れ、`init` → `doctor` → `register add` が通るか。公開の後に、npm の版での導入と文書サイトの案内先が開けるか                                 | `Onboarding`（macOS・Linux の Dev Container・Windows の Git Bash・英語の指定）、`tools/release/publish.mjs`、npm の版での導入（人が流す）                                                                 | 公開する commit の `Onboarding` が全組成功（取り消し・未完了は不合格）、公開後の導入が成功し、案内先の URL がすべて 200 を返す。公開前に失敗したら公開しない。公開後に失敗したら、直しを `hotfix/<版>` のパッチで出す | `Onboarding` は `develop`・`release/*`・`hotfix/*` への push ごと、公開後の確認は公開のたび                      |"``; cause=document\]: `公開後にしか得られない導入結果を公開前の5段通過に含めているため、公開前の関門を記録から合否判定できない。公開前後の条件と判定時点を分ける必要がある。`
- F008 \[minor/vp-qe-verifiability; line=33; anchor=``"| 相手の契約のテスト     | AI provider CLI の起動・報告・終了コード、Git の終了コードと出力、`gh` の応答と失敗の分類                                                                                        | 記録へは代役のテスト（「代役と環境」）、Git の実物は `test:integration`、provider の実物は `exec smoke` と、組み立てた package での `exec run --register`、`gh` の実物は `wait-checks`                    | 代役のテストと Git の実物のテストの失敗 0 件、公開する版で provider の実物の実行が終了コード 0 で終わった記録がある、`wait-checks` が公開する commit の検査の結果を返した記録がある                                   | 代役と Git は push ごと、provider と `gh` の実物はリリース前と「流す契機」のとき                                 |"``; cause=document\]: `` `wait-checks` の結果を返したことだけでは検査の成否を区別できないため、合格とする検査結果を明示する必要がある。 ``
- F009 \[major/vp-qe-omissions-consistency; line=37; anchor=``"- 公開へ進めるのは、公開する commit で 5 段の関門をすべて通ったときとする。版の一致・依存の脆弱性の検査など公開の作業の条件は、`CONTRIBUTING.md` の「npm への公開」に従う。"``; cause=document\]: `全5段を公開前に通す条件は、導通テストの関門に公開後の npm 版確認を含む記述と両立しない。公開前に判定する条件と公開後の確認を区別する必要がある。`
- F010 \[major/vp-ops-release-readiness; line=35; anchor=``"| 導通テスト             | 組み立てた package を何もない環境に入れ、`init` → `doctor` → `register add` が通るか。公開の後に、npm の版での導入と文書サイトの案内先が開けるか                                 | `Onboarding`（macOS・Linux の Dev Container・Windows の Git Bash・英語の指定）、`tools/release/publish.mjs`、npm の版での導入（人が流す）                                                                 | 公開する commit の `Onboarding` が全組成功（取り消し・未完了は不合格）、公開後の導入が成功し、案内先の URL がすべて 200 を返す。公開前に失敗したら公開しない。公開後に失敗したら、直しを `hotfix/<版>` のパッチで出す | `Onboarding` は `develop`・`release/*`・`hotfix/*` への push ごと、公開後の確認は公開のたび                      |"``; cause=document\]: `公開後の npm 版の確認を公開前の関門に含めると、公開可否を決める時点で条件を満たせない。公開前の導通条件と公開後の確認・失敗時対応を分ける必要がある。`
- F011 \[major/vp-qe-config-validity; line=23; anchor=``"| サービスの品質 | 確かめを経ない変更・昇格・記録への漏れが 0 件（`nfr-sec-001`〜`nfr-sec-018`、`SAC-SEC-01`〜`SAC-SEC-18`）。信頼性・可用性・保守性・完全性・性能・運用・操作性は _TODO_: 正本の `nfr-*` が未作成のため、できたら足す | 該当なし（I/F 仕様に応答時間・稼働率の約束がない。待つ上限は自分の側の設定で決める）                                  | 該当なし（I/F 仕様に実行時間の約束がない）                                                       | 該当なし（I/F 仕様で API の利用枠が未決。1 回 30 秒の上限は自分の側の対処）                                |"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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

- 関門の条件が、テストのレポートや確認の記録から合否を決められる形で書かれていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 守る品質と契約の正本（受入条件・非機能要件・I/F 仕様など）が業務の観点で過不足なく挙がっていること
- [PO] 段と関門の条件から、先の段へ進めるかを判断できること
- [ARC] 段ごとの道具・テストダブル・環境の前提が技術的な制約と合っていること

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
