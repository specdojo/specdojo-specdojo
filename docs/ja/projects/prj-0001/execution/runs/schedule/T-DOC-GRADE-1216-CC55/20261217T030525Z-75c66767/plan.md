---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-cc55-20261217t030525z-75c66767
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-CC55
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/review-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-CC55

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: レビューガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: レビューの進め方と採点との分担を示す
- `path`: `cli:docs/ja/specdojo/guides/review-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-CC55/20261217T030525Z-75c66767/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **DEV（Developer）**
- 責務: CLI、schema、生成・検証処理などの実装・設定・技術的変更作業を担う。実装タスクが継続増加した場合に専任化を検討する。

このロールが重視するレビュー観点:

- 実装・設定作業への接続: 実装、設定、変更作業に必要な入力、制約、完了条件が読み取れるか。
- 技術的変更影響: 変更が既存成果物、schema、生成処理、コマンド、運用手順へ与える影響が識別されているか。
- 技術検証可能性: 実装・設定変更後に確認すべき lint、schema、build、生成コマンドが分かるか。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `_MISSING_`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-arc-cross-document-consistency; line=305; anchor=``"id の `<run-id>` は `<slug>-<UTC>-<rand>` の run ID を小文字にしたものです（[[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] の「run ID」）。review result の id も同じ run ID から作ります。"``; cause=document\]: `` `＜run-id＞` を `＜slug＞-＜UTC＞-＜rand＞` の run ID と定義しているが、本書は同じ `＜run-id＞` を `execution/runs/schedule/＜task-id＞/＜run-id＞/plan.md` のディレクトリ名にも使っている。specdojo:plan-result-lifecycle-guide の「run ID」は、ディレクトリ名を項目 ID を除いた `＜UTC＞-＜識別子＞` と定めており、読み手が実際の置き場を誤って組み立てる。文書 ID 用の run ID とディレクトリ名の違いを注記する。 ``
- F002 \[minor/vp-arc-cross-document-consistency; line=352; anchor=`"status: in_progress | complete | blocked"`; cause=document\]: ``review result の `status` を `in_progress | complete | blocked` の 3 値としているが、docs/specdojo/schemas/v1/exec-result-frontmatter.schema.yaml の enum は `superseded` を含む 4 値で、`src/exec/results.ts` も再実行時に未完了の旧 result を `superseded` に更新する。`superseded` を加える。``
- F003 \[major/vp-arc-conciseness; line=335; anchor=``"- 最初に評価結果の鮮度を確認します。最新でなければ成果物を自分で評価して補わず、verdict を `grade-stale` とします。"``; cause=document\]: ``「成果物・観点を評価し直さない」という同じ判断を本文 7・38・39・72・87・138・154・164・172・237・336・384 行目などで繰り返し、本文 335〜340 行目の原則は正本と宣言した共通規約 `review の判断手順` の再掲になっている。「レビューの役割」の 1 か所に集約し、ほかは削るか参照に置き換える。``
- F004 \[minor/vp-arc-conciseness; line=400; anchor=``"- `評価結果の確認` には、鮮度確認で実行したコマンドと出力、grade の `verdict` / `score` / finding 件数を書きます。評価結果が最新でない、または評価不能の場合は、その事実と理由を書きます。"``; cause=document\]: `「レビュー結果の残し方」の箇条書きは「review result の構成」のセクション表（本文 362〜368 行目）と同じ記入内容を説明し、「完了条件」（本文 463〜466 行目）でも再び述べている。記入内容は 1 か所にまとめ、完了条件はそこを参照する。`
- F005 \[minor/vp-arc-conciseness; line=184; anchor=``"評価が現在内容に対するものかは、保存された `content_hash` と現在の成果物ファイル全体のハッシュが一致するかで判断します。不一致の grade と、実行後に成果物が変更された review result は、どちらも現在品質の根拠には使いません。`grade list --target deliverable --changed-only` と定期 routine は、この不一致を再評価対象として検出します。成果物カタログやメンバー定義など他の文書と突き合わせる観点は、観点定義の `comparison_sources` で突き合わせ先を宣言します。突き合わせ先の hash がサイドカーの `source_hashes` と異なる grade も、本文が変わっていなくても現在品質の根拠に使わず、`--changed-only` で再評価対象になります。"``; cause=document\]: `` `—changed-only` と `source_hashes` による鮮度判定、および次の段落の `evidence_baseline`・`trace stale`・`trace confirm`・`trace touched` の説明は、コマンドリファレンスの grade と trace の節にほぼ同じ内容がある。review の判断に要る結論だけを残し、仕組みは参照に置き換える。 ``
- F006 \[minor/vp-arc-conciseness; line=385; anchor=``"- `grade_rubric` の `review_verdict` は、観点の level が review の判断に与える起点です。level 4 は `complete`、level 3 は `complete-with-findings`、level 0-2 は `incomplete` を起点とします。"``; cause=document\]: ``level と `review_verdict` の対応（level 4・3・0-2）を、本文 172 行目と「grade の結果を review の入力にする規則」の両方に書いている。後者だけに残す。``
- F007 \[minor/vp-arc-single-responsibility; line=152; anchor=`"### 2.4. grade と共有する評価属性・rubric"`; cause=document\]: `「grade と共有する評価属性・rubric」は、観点定義を保守する人が観点の追加や rubric 改訂のときに使う内容で、review 実施者が完了可否を判断する時点の内容とは読者も更新契機も異なる。境界候補は「grade が評価する観点」の章と「共通観点とプロジェクト差分」を独立した grade・観点定義のガイドへ移すことで、分ける場合は dct-framework-docs への登録と、review-guide を参照する用語集・コマンドリファレンス・全体概要ガイドのリンク先の見直しが要る。`
- F008 \[minor/vp-dev-implementation-readiness; line=323; anchor=``"agent に review を実行させる場合は、`exec run --plan` で executor と reporter を指定して 2 段で実行します。"``; cause=document\]: ``agent による review の実行方法として `exec run —plan` を示しているが、この経路では plan を生成しないため「review 前段の grade」の自動 grade は動かない（`src/exec/run/in-place.ts` は `—task` のときだけ grade を実行する）。先に `grade run` で評価を最新にしておく必要があることと、自動 grade を伴う `—task` などの経路との使い分けを書く。``
- F009 \[major/vp-qe-done-criteria; line=78; anchor=``"- `extends: specdojo:pm-review-viewpoints` で共通正本を1段だけ継承する。"``; cause=document\]: `完了条件のうち、記述標準への準拠（DC-001）、実装・schema との一致（DC-002）、同じ説明の一元化（DC-004）を満たしていない。DC-001 では、guide-authoring-standard が混在を禁じる「である」体が本文 78〜81 行目の箇条書き（「継承する」「宣言できない」など）にあり、概要も 1〜3 文の規定に対して 2 段落 5 文ある。文体を「です・ます」にそろえ、概要を縮める。`
- F010 \[minor/vp-qe-verifiability; line=476; anchor=`"- 条件付き合格とした指摘が PO により許容または対応済みと判断されています。"`; cause=document\]: `` `ready` 化条件の「条件付き合格とした指摘」は、現在の verdict 6 値にも finding の severity にもない状態で、どの指摘が対象かを判定できない。旧値 `conditional_pass` の名残とみられるため、`complete-with-findings` で完了した review に残る finding など、現在の語彙で対象を特定する。 ``
- F011 \[minor/vp-qe-omissions-consistency; line=289; anchor=````"```yaml"````; cause=document\]: ``review plan の Frontmatter 例に `approach` がない。実装は `approach` を出力し、本文も「`approach` に応じた確認」を求め、plan の雛形は Frontmatter の `approach` を確認するよう指示しているため、例に加える。``
- F012 \[minor/vp-qe-omissions-consistency; line=300; anchor=`"on_critical_path: true | false"`; cause=document\]: `` `on_critical_path: true | false` とあるが、`src/exec/plans-core.ts` はクリティカルパス上のときだけ `true` を書き、それ以外は項目を省く。「該当時だけ `true`」と改める。 ``
- F013 \[minor/vp-ux-readability; line=154; anchor=``"viewpoint は継続品質評価 `specdojo grade` の正本です。review plan は同じ観点定義から完了条件の適用を判定しますが、観点を評価し直すためではありません。各 viewpoint の `evaluation` は判定の規準がどこにあるか（`deterministic` / `referential` / `discretionary`）を宣言し、判定の実行経路を選ぶためにだけ使います。すべての viewpoint が grade の対象です。grade の対象範囲は `grade_targets` と `document_kinds` だけで決まります。旧フィールド `continuous` は削除済みで、観点定義に残っていると削除済みであることを示すエラーで読み込みに失敗します。`grade_targets` を省略した観点は kata と成果物の両方、指定した観点は列挙対象だけに適用します。`document_kinds` は rulebook ID 単位でさらに適用先を絞り、grade plan と review plan の両方が同じ宣言を使います。grade 専用の別観点 ID は作りません。"``; cause=document\]: ``1 段落に、`evaluation` の役割、grade の対象範囲、削除済みフィールド `continuous` のエラー、`grade_targets` の既定、`document_kinds` の適用、観点 ID の方針が続き、初見の読者が必要な規則を拾いにくい。本文 170・176・186・248 行目も同様のため、項目ごとの表か箇条書きに分ける。``
- F014 \[minor/vp-ux-user-flow; line=370; anchor=``"`verdict` は `complete` / `complete-with-findings` / `incomplete` / `grade-stale` / `grade-unavailable` / `changed-during-review` のいずれかです。`pm-review-viewpoints.yaml` の `verdict_definitions` も同じ 6 値を定義します。各値を選ぶ条件は共通規約の `review の判断手順` を正本とします。verdict が `complete` 以外でも、review result を記録できた場合は正常終了します。runner は verdict に応じて再評価または再計画へ進みます。schedule のタスクでは、`grade-stale` / `grade-unavailable` / `changed-during-review` の review を done にせず blocked にします。"``; cause=document\]: ``verdict の各値を選ぶ条件は共通規約の `review の判断手順` を正本とするとあるが、その規約へのリンクやパスが本文 317 行目にも 370 行目にもない。plan を手元に持たない読者は選択条件に到達できないため、`docs/ja/specdojo/exec-templates/xrp-common-conventions-template.md` の所在を示す。``
- F015 \[minor/vp-ux-language-consistency; line=188; anchor=``"review result は特定時点に誰が何を確認し、どの合意を行ったかを残す不変の履歴です。既存 review result は削除・移行せず、最新状態の判定には利用しません。090 の review タスクと `G-*-review-pass` は人の合意形成・最終承認のゲートとして維持し、継続品質の再評価は grade が担います。これにより二つの結果を同じ最新状態として同期させる必要をなくします。"``; cause=document\]: ``「090 の review タスク」の `090` が何の番号か、本書のどこにも説明がない。Schedule の標準フローを知らない読者には通じないため、「Schedule の人による確定前の review フェーズ」のように役割で書くか、番号を定める文書へリンクする。``

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や review への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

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

- 種類ごとの記述標準が定める構成・責務・書き方に沿っていること
- 記述が今の実装・schema・ほかの正本と食い違わないこと
- 読み手が、目的の作業や判断を本文と参照先だけで終えられること
- 同じ説明を 2 か所に持たず、正本への参照にしていること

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

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
