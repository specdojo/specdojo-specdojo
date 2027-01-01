---
specdojo:
  id: prj-0001:xep-t-full-docs-brj6-20261231t224207z-d68df235
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-BRJ6
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md
---

# Edit Plan: T-FULL-DOCS-BRJ6

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: ステータス定義（登録項目個票）
- `depends_on`:
  - [[bdd-register-entry]]
- `based_on`（対象成果物の frontmatter）: [[bdd-register-entry]]
- 個票の `入力`: なし
- `overview`: 登録項目個票が取り得る状態（open / in-progress / waiting / review / done / decided / rejected / deferred）と状態遷移を一覧・図で定義する
- `path`: `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-BRJ6/20261231T224207Z-d68df235/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/stsd-rulebook.md`
- 併せて適用する rulebook（記法など）: `cli:docs/ja/specdojo/rulebooks/stsd-mermaid-rulebook.md`
- recipe: `cli:docs/ja/specdojo/recipes/stsd-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/stsd-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-pm-plan-feasibility; line=249; anchor=``"| `M-01` _UNDECIDED_: 承認・証跡を CLI で強制するかと、「現行制約との対応」に挙げた業務図にない操作の採否 | 全状態、`T-01`、`T-03`〜`T-40`、図表にない直接変更 | 方針判断を PJR に接続する。強制・制限するなら change-request で実装・運用規則を変え、しないなら人間の確認と記録を受入手順へ明記する。決定までは、これらを前提とする設計・テストの確定を留保し、Schedule の影響を評価する |"``; cause=document\]: `` `M-01` の決定は後続の設計・テストの確定を留保させるが、判断の時期や契機がなく、作業の順序付けと進捗確認に使えない。どの作業の前までに決めるかを示す必要がある。 ``
- F002 \[minor/vp-pm-control-reporting; line=245; anchor=``"`M-01` は本書内の追跡番号であり、登録簿への起票と日程は未設定である。"``; cause=document\]: `` `M-01` は PJR へ接続すると書くだけで、判断待ちの `question` などの起票がなく、項目 ID で追跡できない。ドキュメントメタ情報標準の未決事項の引き継ぎに沿って起票し、その ID をここから参照する必要がある。 ``
- F003 \[minor/vp-ba-requirements-completeness; line=98; anchor=``"| `T-08`  | 審査待ち | 待機中   | 審査差し戻し       | 審査材料・権限者・証跡が不足している、統合後の review が未完了の判定か失敗である、または作業内容の表が実績に合わない | 未完了の判定は verdict の `incomplete` を指す                                                           |"``; cause=document\]: ``審査で対応結果が完了条件を満たさず手直しが必要な場合に使える遷移の条件がない。`T-08` の条件にこの場合を含めるか、別の扱いを示す必要がある。``
- F004 \[minor/vp-arc-cross-document-consistency; line=150; anchor=``"| `T-41`  | 起票済み | 完了     | 記録の利用終了     | type が `note` で、移した先または古くなった理由を結論へ記録し、権限者が利用終了を承認した | -                                    |"``; cause=document\]: `` `T-41` は `note` を完了へ遷移させるが、`gl-register` の `tm-register-close` の注記は「note は終了させない」としており矛盾する。`cdt-register-type` と `src/register/transition-commands.ts` は本書と一致するため、用語集の注記の追従を関係する作業に含める必要がある。 ``
- F005 \[minor/vp-arc-conciseness; line=186; anchor=``"| `T-25`  | 完了     | 起票済み | 再開       | 新事実と再評価対象を記録し、起票済みを選んだ                        | -    |"``; cause=document\]: ``再開と終了の遷移表は、遷移元だけが違いイベント・条件が同じ行（`T-25`〜`T-27`、`T-29`・`T-32`・`T-35`、`T-15`・`T-17`・`T-19` など）を繰り返している。遷移先と条件が同じ行は、遷移元を並べた1行の遷移にまとめられる。``
- F006 \[major/vp-arc-conciseness; line=1; anchor=`"# ステータス定義（登録項目個票）"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:stsd-sample）の 3.32 倍（12,210 字、sample は 3,682 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F007 \[minor/vp-arc-conciseness; line=1; anchor=`"# ステータス定義（登録項目個票）"`; cause=document\]: `大きさの指標: 文書の運用・検証の章が本文の 21%（2,564 字）を占め、上限（minor 20%・major 30%）を超えています。共通の正本（ドキュメントメタ情報標準など）にある運用の記述の再掲と、文書の品質の検査を業務の検証に入れた記述を、正本への参照に置き換えてください。`
- F008 \[minor/vp-dev-change-impact; line=251; anchor=``"方針の決定による影響先は `src/register/`、「後続検証へ渡す判定基準」に示す schema とテスト、`pjr-rulebook.md`、`register-operation-guide.md` とする。遷移 ID を使う仕様は [[cdfd-register|register 系のプロセスグループ別 CDFD]]、[[bac-task-completion|業務受入条件（タスクの評価と完了）]] とする。"``; cause=document\]: ``関係する仕様に、状態と各操作の用語で本書を出典とする `gl-register` がない。状態や遷移を変えると用語の定義と注記も追従が要るため、関係する仕様の列挙に加える必要がある。``
- F009 \[minor/vp-dev-change-impact; line=251; anchor=``"方針の決定による影響先は `src/register/`、「後続検証へ渡す判定基準」に示す schema とテスト、`pjr-rulebook.md`、`register-operation-guide.md` とする。遷移 ID を使う仕様は [[cdfd-register|register 系のプロセスグループ別 CDFD]]、[[bac-task-completion|業務受入条件（タスクの評価と完了）]] とする。"``; cause=document\]: ``遷移 ID を使う仕様の列挙に、`T-06` を引用する `bps-register-resume-audit` がない。遷移 ID を振り直したり行をまとめたりすると追従が漏れるため、列挙に加える必要がある。``
- F010 \[minor/vp-dev-testability; line=241; anchor=``"コマンドの許可・拒否とフィールド更新は `tests/src/register/` の `commands.test.ts`・`register.test.ts`・`work-table.test.ts`・`history.test.ts`、記録の形は `register-item-frontmatter.schema.yaml` と `register-events.schema.yaml`、個票と event の整合は `register build` で確かめる。全 T-ID との対応は未照合である。"``; cause=document\]: ``コマンドの許可・拒否を確かめるテストファイルと schema は挙げているが、それらを実行するコマンドがない。`npm run test:unit` と `npm run validate:schema` のように、実行するコマンドと合格の条件を併記する必要がある。``
- F011 \[minor/vp-qe-done-criteria; line=98; anchor=``"| `T-08`  | 審査待ち | 待機中   | 審査差し戻し       | 審査材料・権限者・証跡が不足している、統合後の review が未完了の判定か失敗である、または作業内容の表が実績に合わない | 未完了の判定は verdict の `incomplete` を指す                                                           |"``; cause=document\]: ``完了条件が求める遷移条件の正確な定義と業務的妥当性の承認に対し、`T-08` の条件が実際の差し戻し理由を網羅していない。``
- F012 \[minor/vp-qe-omissions-consistency; line=13; anchor=``"- 到達点: 完了・決定済み・却下・延期。再評価のため再開できる状態として管理を続けるため（`handoff` の完了を除く）、終了点は置かない。出力遷移のない継続状態はない"``; cause=document\]: ``「出力遷移のない継続状態はない」は、直前で再開の例外とした `handoff` の完了と矛盾する。`handoff` は `T-43` だけを使い完了から出る遷移がないため、`handoff` の完了を出力遷移のない継続状態として示す必要がある。``
- F013 \[minor/vp-ux-readability; line=235; anchor=``"`start`・`wait`・`review` は活動中のどの状態からも、同じ状態の指定でも受け付ける。これらは `T-02` を除き自己遷移として列挙しない。活動中から起票済みへ戻す操作はなく、終端の状態変更には再開を先に行う。"``; cause=document\]: ``「これらは `T-02` を除き自己遷移として列挙しない」は、`T-02` が `start`・`wait`・`review` のどれにも当たらないため、何の例外か読み取れない。自己遷移として列挙するのは `register update` の `T-02` だけである、と分けて書く必要がある。``
- F014 \[minor/vp-ops-agent-boundary; line=55; anchor=``"終了・再開（`T-09`〜`T-42`）の判断は人間が担い、AI Agent は対応・調査と検証を支援する。例外は、受け取った主体が記録する `T-43` と、統合後の review を有効にした AI Agent 実行で runner が行う `todo`・`issue` の `T-11` である。この実行では `T-08` の差し戻しも runner が行う。対象と条件は [[specdojo:exec-operation-guide|exec運用ガイド]] の「register統合後のreviewと自動close」を正とする。"``; cause=document\]: ``AI の review 結果で `todo`・`issue` を完了する例外に、その完了の承認責任を誰が持つかがない。有効化を決めた人や項目 owner など、説明責任を持つ人を示す必要がある。``

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/register/register.ts`（implementation）: 登録項目個票の状態遷移規則・履歴イベント変換
- `cli:src/register/item.ts`（implementation）: 登録項目個票の status フィールドの許容値（VALID_STATUSES）・終端状態定義
- `cli:src/register/transition-commands.ts`（implementation）: close・reject・defer・reopen・start などの状態遷移コマンドが受け付ける遷移元と遷移の可否（ガード）
- `cli:src/register/create-commands.ts`（implementation）: 起票時の初期状態
- `cli:src/register/update-command.ts`（implementation）: update コマンドが状態に関わる指定（waiting の項目の待ちの理由 block_reason だけを受け付ける）
- `cli:src/register/update.ts`（implementation）: 状態を変える操作に共通の制約（終端状態の項目は変えず reopen を先に求める、reopen は終端状態の項目だけ）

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

- ステータス名・意味・成立条件と、遷移・イベント・条件が業務観点で正確に定義されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 状態遷移の業務的妥当性を承認できること
- [ARC] 状態遷移実装の基礎として参照できること
- [QE] 状態ベースのテスト設計に活用できること
- [DEV] 状態管理実装の参照として使えること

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
