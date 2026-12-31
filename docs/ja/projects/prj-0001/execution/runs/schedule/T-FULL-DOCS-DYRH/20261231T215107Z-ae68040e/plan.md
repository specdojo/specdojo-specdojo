---
specdojo:
  id: prj-0001:xep-t-full-docs-dyrh-20261231t215107z-ae68040e
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-DYRH
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: fully-guided
  targets:
    - cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml
---

# Edit Plan: T-FULL-DOCS-DYRH

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: 外部コマンド連携仕様（Git CLI）
- `depends_on`:
  - [[ifx-index]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:exec-config-guide]]
- 個票の `入力`: なし
- `overview`: Git CLI を外部プロセスとして起動し、作業分離（worktree）・変更履歴（commit・merge）をローカルで管理するための実行契約、入出力の約束、一時失敗の再試行、環境の隔離と、リモートとの同期・push の範囲を定義する
- `path`: `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-DYRH/20261231T215107Z-ae68040e/result.md`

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

- rulebook: `cli:docs/ja/specdojo/rulebooks/ifx-cmd-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/ifx-cmd-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/ifx-cmd-sample.yaml`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-purpose-alignment; line=8; anchor=`"based_on:"`; cause=document\]: `連携目的の上位文書である ifx-index への参照がなく、この連携が必要な理由を based_on や purpose からたどれないため、based_on か reference に ifx-index の対象行を示す。`
- F002 \[minor/vp-pm-control-reporting; line=31; anchor=`"# まだない。起票するまでは次の扱いとし、ifx-index の受入の保留を続ける。判断の分担は ifx-cmd-github-cli と同じ"`; cause=document\]: `未決5件を進める登録簿の項目が未起票のまま、起票する担当 Role code と起票の時点がなく、進捗を追う先へ転記されないおそれがある。`
- F003 \[minor/vp-ba-requirements-completeness; line=47; anchor=`"sync を有効にした project の専用ブランチの同期と、guarded-push による push では、リモートとも通信する。"`; cause=document\]: `purpose が同期と guarded-push の通信だけを挙げ、side_effects で対象にしている specdojo git と orchestrator attach の取り込みを含まないため、本仕様の対象範囲を利用者が確定できない。`
- F004 \[major/vp-arc-cross-document-consistency; line=27; anchor=`"# GitHub CLI（gh）は起動しない（ifx-cmd-github-cli）。"`; cause=document\]: `「GitHub CLI（gh）は起動しない」は、参照先の ifx-cmd-github-cli（guarded-push —wait-checks と wait-checks が push 成功後などに gh を起動する）と src/git/github-checks.ts に反し、外部依存と認証の範囲を誤認させるため、gh を起動する操作があり契約は ifx-cmd-github-cli が持つと改める。`
- F005 \[minor/vp-arc-technical-constraints; line=42; anchor=`"command:"`; cause=document\]: `プロダクトリポジトリ（repos）の統合には git 2.38 以上が必要（src/shared/git-version.ts）だが、command.version_constraint も前提の記述もなく、外部依存の制約が欠けている。`
- F006 \[major/vp-arc-conciseness; line=30; anchor=`"# 未決は各キーに _UNDECIDED_ で残す。判断の経緯は完了済みの PJR-CJMN の対応結果にあり、未決を進める登録簿の項目は"`; cause=document\]: `冒頭の未決一覧が timeout_action・secret_source・malformed_output_action などの本文と現在の動作を二重に説明しているため、解消条件・分担・期限だけを残し、現在の動作は各キーを正とする形にまとめる。`
- F007 \[minor/vp-arc-conciseness; line=204; anchor=`"# この再試行は共通の起動だけに当たる。個別の起動は、index.lock・所有権の失敗でも再試行せずに失敗を返す。"`; cause=document\]: `個別の起動に再試行が当たらないという判断を11〜16行と132〜133行に続いて3度述べているため、1か所にまとめて他は省く。`
- F008 \[minor/vp-arc-single-responsibility; line=45; anchor=`"SpecDojo が task worktree の作成・削除、変更の stage・commit、統合先ブランチとの merge、"`; cause=document\]: `ローカルの履歴操作とリモート通信・push では権限・認証・出力・時間上限の契約が異なるため、ローカル操作とリモート通信への分割を検討する（ifx-index の spec_ref、成果物カタログ、C4 図の参照に影響する）。`
- F009 \[minor/vp-dev-implementation-readiness; line=218; anchor=`"超過すると待機を止めて失敗を返す。残ったロックのファイルは削除せず、古いロックと判断した場合も"`; cause=document\]: `「古いロックと判断した場合」の判定条件と、20分の上限より前に待機を打ち切ること（10回の後に git のプロセスが無い場合など）がなく、再試行処理を実装できないため、条件か実装の参照先を示す。`
- F010 \[minor/vp-dev-change-impact; line=102; anchor=`"side_effects:"`; cause=document\]: `side_effects は ifx-index と ifx-cmd-github-cli が正本として参照しているが、変更時に確認すべき影響先が本仕様にないため、影響先を示す。`
- F011 \[minor/vp-dev-testability; line=28; anchor=`"# 検証: npm run validate:schema:file -- --schema docs/specdojo/schemas/v1/ifx-cmd.schema.yaml --data docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml"`; cause=document\]: `起動・再試行・push・attach の契約を確かめるテストの場所と実行コマンドがなく、実装を変えた後の確認方法が schema 検証しか分からないため、検証の入口を示す。`
- F012 \[minor/vp-qe-done-criteria; line=124; anchor=`"統合ブランチ・feature・hotfix・宣言した公開用ブランチに限る。--dry-run と、範囲の表示だけの"`; cause=document\]: `push できるブランチの一覧と gh の起動の有無が実装と合わず、連携スコープを承認する完了条件（DC-002）を満たさないため、両方の記述を直す。`
- F013 \[minor/vp-qe-verifiability; line=218; anchor=`"超過すると待機を止めて失敗を返す。残ったロックのファイルは削除せず、古いロックと判断した場合も"`; cause=document\]: `古いロックと判断する基準がなく、待機を打ち切るべき場合の合否を判定するテストを組めないため、基準を示す。`
- F014 \[major/vp-qe-omissions-consistency; line=124; anchor=`"統合ブランチ・feature・hotfix・宣言した公開用ブランチに限る。--dry-run と、範囲の表示だけの"`; cause=document\]: `guarded-push で送れるブランチを「統合ブランチ・feature・hotfix・宣言した公開用ブランチに限る」としているが、src/git/guarded-push.ts はプロダクトリポジトリの release/＜topic＞ も送るため、送信の許可範囲を誤認させないよう release を加える。`
- F015 \[minor/vp-qe-omissions-consistency; line=127; anchor=`"specdojo git で、利用者が渡した引数のとおりに fetch・pull・clone・ls-remote などでリモートと通信し、"`; cause=document\]: `specdojo git は許可一覧にないサブコマンド・alias・未対応の全体オプションも起動前に拒むが、「利用者が渡した引数のとおりに」と push 系の拒否だけの記述では、任意の引数が実行されると読める。`
- F016 \[minor/vp-qe-omissions-consistency; line=158; anchor=`"合否は値ではなく非ゼロであることで判定する。起動失敗では終了コードが無い。"`; cause=document\]: `「起動失敗では終了コードが無い」は専用ブランチの通信の経路に当てはまらず（監視役が起動失敗を127、時間切れを124で返す）、この2つの扱いが exit_codes にない。`
- F017 \[minor/vp-ux-readability; line=47; anchor=`"sync を有効にした project の専用ブランチの同期と、guarded-push による push では、リモートとも通信する。"`; cause=document\]: `主要な用語の「専用ブランチ」が定義も参照先もなく使われ、初見の読者は同期の対象を特定できないため、種類と定義の参照先を初出で示す。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/shared/git.ts`（implementation）: git の起動・index.lock などの一時失敗の再試行・失敗整形の実装
- `cli:src/shared/git-environment.ts`（implementation）: 子プロセスへ渡さない Git 環境変数の除去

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

- 連携の実行契約・入出力の約束・エラー処理が業務観点で整理されていること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [PO] 連携スコープと方式を承認できること
- [ARC] 外部コマンド連携仕様（正本参照・入出力の約束・認証）の設計として妥当であること
- [QE] 外部 CLI 起動テスト・結合テスト設計に活用できること
- [DEV] プロセス起動・連携エラー処理実装の基礎として参照できること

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

`共通規約 sha256:036635db2164c07e3a6ec9b91e320c40e3fcd1634d29e80e5b47c32ad58759c4` `docs/ja/projects/prj-0001/execution/conventions/036635db2164c07e3a6ec9b91e320c40e3fcd1634d29e80e5b47c32ad58759c4.txt`
