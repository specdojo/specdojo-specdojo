---
specdojo:
  id: prj-0001:xep-t-full-docs-1anb-20270101t040352z-314061b2
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-1ANB
  name: "採点し直した指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-consistency.md
---

# Edit Plan: T-FULL-DOCS-1ANB

## 1. このフェーズで行うこと

1 度直した後の採点（grade）で残った指摘を直す。「未作成」と書いた文書が今はあるかを確かめ、あれば参照と範囲の説明を今の中身に合わせる。人が決めるまで外せない _TODO_ と _ASSUMPTION_ の印は残し、それだけが残る指摘は直さない。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 契約の整合性の確認
- `depends_on`:
  - [[cbt-policy]]
  - [[cbt-contracts]]
- `based_on`（対象成果物の frontmatter）: [[cbt-policy]]、[[cbt-contracts]]
- 個票の `入力`: なし
- `overview`: 契約どうしの食い違いとシナリオの契約の妥当性を、どの突き合わせで、どの手段で確かめるかを決める
- `path`: `cli:docs/ja/product/080-test-specs/cbt-consistency.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-1ANB/20270101T040352Z-314061b2/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-pm-dependency-risk; line=1; anchor=`"# SpecDojo 契約の整合性の確認"`; cause=document\]: ``Frontmatter の `based_on` が `cbt-policy` と `cbt-contracts` だけで、本文が直接突き合わせる BAC・SAC・機密性安全性要件・I/F 仕様3件・CLI コマンドリファレンスがない。rulebook は突き合わせる正本も `based_on` に求めており、正本の変更から本書の見直しをたどれない。カタログの依存の範囲を確かめて足す。``
- F002 \[minor/vp-arc-cross-document-consistency; line=43; anchor=``"| _TODO_: `ci` でのトレースの実行                                           | BAC・機密性と安全性の要件と契約一覧の詳細化                                                                                                                                | tag の書式・使うコマンド・レポートの保存先は [[cbt-test-code\\|SpecDojo テストの実装の決まり]] の「テストの名前と契約」「状態の指定とレポート」に従う。残る作業は、`kind: cbt-report` の設定の作成と、`test-docs` の `collect`・`stamp`・`generate` の `ci` への追加で、`DEV` が進める。人が確かめる行は、同書の仮の置き場 `records/manual-tests/` と契約一覧が示す個票のどちらに記録を置くかが決まるまで、未確認とする |"``; cause=document\]: ``本書は `ci` でのトレースの残る作業を `kind: cbt-report` の設定の作成と `test-docs` の追加だけとするが、`cbt-test-code` の「メモ / 将来課題」は `ci` と `Onboarding` への JUnit XML の保存も同じ作業に含め、「状態の指定とレポート」は今は保存していないとする。`DEV` が前提の作業を落とさないよう、JUnit XML の保存を残作業に加える。``
- F003 \[minor/vp-arc-technical-constraints; line=13; anchor=``"| [[specdojo:command-reference\\|CLI コマンドリファレンス]]「約束ごとの一覧」の設定の基本キーと、`docs/specdojo/schemas/v1/specdojo-config.schema.yaml`                                                                                                  | 両立性   | schema 検証       | `npm run validate:schema` と `npm run test:docs` の設定の schema に関する検査の失敗 0 件                                                                                                                                                                                                                                                            | push ごと、リリース前                          | `ci` の該当コマンドの成否とログ。手元は `npm run check:release` の出力                        |"``; cause=document\]: ``設定の基本キーの行が選ぶ `validate:schema` と `test:docs` の設定の schema のテストは、schema の形と設定の例を検査するだけで、`CLI コマンドリファレンス` のキーの記述を読まない。手段が届く範囲と、届かない部分を何で確かめるかを示す。``
- F004 \[minor/vp-arc-conciseness; line=31; anchor=``"| BAC の対象の版の `BAC-01`〜`BAC-09` の妥当性                                  | `PO`（`BA` が材料をそろえる）     | シナリオごとの判断、参加者の求めと照らした根拠                 | 不適合は BAC を直し、新しい版で確かめ直す。保留は登録簿の項目にし、そのシナリオの関門を通さない               |"``; cause=kata:rulebook; location=`「5.2. 人の確認の記録」の列「不適合と保留の扱い」（行ごとに不適合と保留の行き先を書かせる）`\]: `「不適合は正本を直し、新しい版で確かめ直す。保留は登録簿の項目にし、関門を通さない」が4行で繰り返される。共通の扱いは表の導入文に1回だけ書き、各行には直す正本などの差分だけを残す。あわせて「確かめ方の一覧」の SAC の行の「担当未決・保留は通さない」も削れる。`
- F005 \[minor/vp-arc-conciseness; line=1; anchor=`"# SpecDojo 契約の整合性の確認"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:cbt-consistency-sample）の 1.75 倍（5,315 字、sample は 3,031 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F006 \[minor/vp-dev-testability; line=21; anchor=``"| [[specdojo:command-reference\\|CLI コマンドリファレンス]]「約束ごとの一覧」の stable の schema・event の、直近に公開した版（タグ `v<version>`）と変更後の版の `docs/specdojo/schemas/v1/`                                                              | 後方互換 | schema の差分検査 | 2 つの版の `git diff` に、[[specdojo:schema-versioning-standard\\|Schema 版管理標準]]「`v2` に上げる変更（互換を壊す変更）」に当たる差分が 0 件で、同じ文書に対する `npm run validate:schema` と `npm run lint:fm` が、どちらの版の schema でも失敗 0 件。破る変更を許す場合は、許す判断が妥当の記録があること。比較できない版や未実行は未確認とする | schema の変更時、リリース前                    | 登録簿の該当個票の「対応結果」（比べた 2 つの版と各コマンドの結果、許す判断）                 |"``; cause=document\]: ``「どちらの版の schema でも失敗 0 件」とするが、`npm run validate:schema` と `npm run lint:fm` を公開済みの版の schema で流す方法がない。どの作業ツリーで、どの schema を差し替えて、今の文書を検査するかを示す。``
- F007 \[major/vp-qe-done-criteria; line=13; anchor=``"| [[specdojo:command-reference\\|CLI コマンドリファレンス]]「約束ごとの一覧」の設定の基本キーと、`docs/specdojo/schemas/v1/specdojo-config.schema.yaml`                                                                                                  | 両立性   | schema 検証       | `npm run validate:schema` と `npm run test:docs` の設定の schema に関する検査の失敗 0 件                                                                                                                                                                                                                                                            | push ごと、リリース前                          | `ci` の該当コマンドの成否とログ。手元は `npm run check:release` の出力                        |"``; cause=document\]: ``両立性の行の一つは、選んだ `validate:schema` と `test:docs` が2つの正本を突き合わせないため、完了条件の「流せる検査の手段が選ばれていること」を満たさない。詳細化の行も `kind: cbt-report` の設定がなく今は流せない。突き合わせを実際に行う手段に直し、詳細化は設定を用意するか、それまでの手での確かめ方を定める。``
- F008 \[major/vp-qe-verifiability; line=13; anchor=``"| [[specdojo:command-reference\\|CLI コマンドリファレンス]]「約束ごとの一覧」の設定の基本キーと、`docs/specdojo/schemas/v1/specdojo-config.schema.yaml`                                                                                                  | 両立性   | schema 検証       | `npm run validate:schema` と `npm run test:docs` の設定の schema に関する検査の失敗 0 件                                                                                                                                                                                                                                                            | push ごと、リリース前                          | `ci` の該当コマンドの成否とログ。手元は `npm run check:release` の出力                        |"``; cause=document\]: ``突き合わせる契約は `CLI コマンドリファレンス` の設定の基本キーと `specdojo-config.schema.yaml` だが、合否の `validate:schema` と `test:docs` はリファレンスを読まない。キーの追加・削除や stable の区分が両者で食い違っても合格になる。キーを突き合わせるテストを指定するか、文書間の照合にして不整合の件数で判定する。``
- F009 \[major/vp-qe-config-validity; line=43; anchor=``"| _TODO_: `ci` でのトレースの実行                                           | BAC・機密性と安全性の要件と契約一覧の詳細化                                                                                                                                | tag の書式・使うコマンド・レポートの保存先は [[cbt-test-code\\|SpecDojo テストの実装の決まり]] の「テストの名前と契約」「状態の指定とレポート」に従う。残る作業は、`kind: cbt-report` の設定の作成と、`test-docs` の `collect`・`stamp`・`generate` の `ci` への追加で、`DEV` が進める。人が確かめる行は、同書の仮の置き場 `records/manual-tests/` と契約一覧が示す個票のどちらに記録を置くかが決まるまで、未確認とする |"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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

- 突き合わせごとに合否の決め方と結果の置き場があること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] シナリオの契約の妥当性を人が確かめる突き合わせと、その記録に残すものが決まっていること
- [ARC] 両立性・詳細化・後方互換の突き合わせに、流せる検査の手段が選ばれていること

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
