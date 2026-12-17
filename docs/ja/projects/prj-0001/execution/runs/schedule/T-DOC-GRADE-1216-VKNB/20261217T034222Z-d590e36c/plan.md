---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-vknb-20261217t034222z-d590e36c
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-VKNB
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-VKNB

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: plan/resultライフサイクルガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 実行の計画と結果の作成から確定までを示す
- `path`: `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-VKNB/20261217T034222Z-d590e36c/result.md`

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

- F001 \[minor/vp-ba-requirements-completeness; line=363; anchor=`"### 3.1. 生成ルール"`; cause=document\]: ``生成ルールの表が schedule の操作だけを扱い、`exec run —register`、Job の実行、`exec resume` の行がない。この文書は出どころを register・schedule・job の3つとしているため、登録簿経路で plan と result がいつ作られ、状態がどこに記録されるかを表から判断できない。行を足すか、参照先を示す必要がある。``
- F002 \[minor/vp-arc-cross-document-consistency; line=388; anchor=``"| `approach` が指定済み | `xep-<approach>-template.md` |"``; cause=document\]: `` `approach` が指定済みの場合のテンプレートを `xep-＜approach＞-template.md` だけとしているが、`docs/ja/specdojo/exec-templates/` には `xrp-retrofit-template.md`、`xrp-recipe-guided-template.md` など review 用があり、`src/shared/plan-templates.ts` も `mode: review` では `xrp-＜approach＞-template.md` を選ぶ。`approach-reference` がフォールバック規則の参照先を本書としているため、mode 別の2つの形を示す必要がある。 ``
- F003 \[minor/vp-arc-conciseness; line=334; anchor=``"リポジトリを分ける日は、版を上げる移行とは別に、カタログのプロダクト文書のパスと grade の結果の置き場を `catalog rewrite-repo-paths` で一度に直します（PJR-8FC9）。使い方の正本は [[specdojo:command-reference|CLIコマンドリファレンス]] です。"``; cause=document\]: ``「リポジトリを分けるときのカタログと grade の結果」は使い方の正本を CLIコマンドリファレンスとしながら、`—map`・`—dry-run`・`skipped` の条件・`path` の形・対象外のカタログの計画を再掲している。同じ説明がリファレンスの `catalog rewrite-repo-paths` にあるため、参照1行に置き換えられる。``
- F004 \[minor/vp-arc-conciseness; line=253; anchor=``"- `events` 段は統合ブランチでは移さず、移すものがあれば `deferred` に event の専用ブランチの名前と手順（`steps`）を出します。`moves` は残っている移動を示すため、その段は空になりません。"``; cause=document\]: ``専用ブランチを有効にした project の説明で、`events` 段を専用ブランチの worktree で流すことと `exec move-events` の扱いを箇条書きで述べ、直後の番号付き手順でも言い直している。同じ内容は記録のイベントの版と移行ガイドにもあるため、手順へまとめて重複を減らせる。``
- F005 \[minor/vp-arc-conciseness; line=480; anchor=``"完了済み task をやり直すと、次の `exec plan` / `exec run` は新しい run の plan / result を作ります。`reopen` は過去 run の plan / result を変更せず、過去の完了状態は保存した記録と `complete` / `reopen` event で追跡します。同じ run の続きは `exec resume` で再開します。"``; cause=document\]: `` `reopen` が過去の run を変更しないことと `exec resume` で続けることを述べた後、次の段落で同じ手順の正本を exec運用ガイドとしている。正本側に同じ記述があるため、本書は新しい run が作られることだけを残して参照にまとめられる。 ``
- F006 \[minor/vp-arc-single-responsibility; line=188; anchor=`"### 2.4. 既存記録の移行"`; cause=document\]: `「既存記録の移行」は、版を上げる時だけ使う運用者向けの手順で、Job の状態・朝報告・見張りの event・trial まで対象にしている。日常の plan と result の生成・命名とは読者も利用時点も異なるため、独立した移行ガイドへの分割を検討する必要がある。`
- F007 \[minor/vp-arc-single-responsibility; line=292; anchor=`"#### 2.4.5. npm tarball からの導入確認（オーケストレーター）"`; cause=document\]: `npm tarball からの導入確認は、移行の道具を変えた SpecDojo 開発者だけが行う配布物の検証で、plan と result を運用する読者の作業ではない。開発者向けの文書へ移すのが望ましい。`
- F008 \[minor/vp-dev-testability; line=223; anchor=`"files under runs/: 17160; over 200 characters: 492 -> 0"`; cause=document\]: `` `exec shorten-run-dirs —dry-run` の出力例が `over 200 characters` となっているが、実装の `formatRunDirectoryShortening` は上限の定数から `over 160 characters` と出す。さらに `runs/ and exec/events/ path budget` の行が例にない。本書の160文字の目安とも食い違い、結果を照合できないため、現行の出力に直す必要がある。 ``
- F009 \[major/vp-qe-done-criteria; line=154; anchor=``"run ID は、どの出どころでも `<項目 ID>-<UTC>-<識別子>` です。plan と result の文書 ID は `xep-<run ID を小文字にしたもの>` です。"``; cause=document\]: ``完了条件「記述が今の実装・schema・ほかの正本と食い違わないこと」を満たしていない。result の文書 ID の接頭辞、review の approach 別テンプレート、`exec shorten-run-dirs` の出力例の3か所が実装と食い違うため、修正が必要である。``
- F010 \[major/vp-qe-omissions-consistency; line=154; anchor=``"run ID は、どの出どころでも `<項目 ID>-<UTC>-<識別子>` です。plan と result の文書 ID は `xep-<run ID を小文字にしたもの>` です。"``; cause=document\]: ``plan と result の文書 ID をどちらも `xep-＜run ID を小文字にしたもの＞` としているが、実装では result は `xer-`（review は `xrr-`）、review の plan は `xrp-` である。同じ章の固定の名前の run の説明にある `xer-＜タスク ID＞` とも矛盾する。このまま wikilink を書くと result のつもりで plan を指すため、種類と mode ごとの接頭辞に直す必要がある。``
- F011 \[minor/vp-qe-omissions-consistency; line=373; anchor=``"| `exec run --plan`               | 既存 plan を使う | plan 名から導出する                       | 変更しない                                |"``; cause=document\]: `` `exec run —plan` の result を「plan 名から導出する」としているが、現行の plan はすべて `plan.md` で、実装の `resultForPlan` は同じ run ディレクトリの `result.md` を使う。名前からの導出は旧配置の規則なので、現行の規則に直す必要がある。 ``
- F012 \[minor/vp-qe-omissions-consistency; line=290; anchor=``"result だけの `execution: human` 記録は plan を必要としないため `missing` にせずそのまま移し、同じ項目の plan/result が別の run にある過去の evidence とともに配置検査の例外になります（「1.3. 配置の検査」を参照）。事前確認後にディスク障害などで止まった場合は、表示された一覧と Git の差分を確認してから復旧します。"``; cause=document\]: `参照が「1.3. 配置の検査」と章番号付きで書かれている。Guide 記述標準は章への参照を章タイトルで記載すると定めており、番号が変わると参照が古くなる。`
- F013 \[minor/vp-ux-readability; line=392; anchor=```"保存する plan では、末尾に展開済みの共通規約を `` `共通規約 sha256:<内容のハッシュ>` `<リポジトリルートからのパス>` `` の形で記録します。パスは `docs/ja/projects/<project-id>/execution/conventions/<SHA-256>.txt` などで、Markdown リンクにはしません。規約本体は `<execution_path>/conventions/<SHA-256>.txt` に版ごとに一度だけ保存し、整形で内容が変わらないようプレーンテキストで保持します。版は mode・schema の解決後の本文（末尾の改行を含む）から計算します。規約本文の資源への参照は次の表の記法で書くため、端末の絶対パスや SpecDojo の導入のしかたで版が変わりません。agent と reporter へ渡す前に保存した版を復元するため、テンプレートの更新後や再開時も当時の規約が届きます。`exec run --plan` と `agent run --plan` も同じ読み取りを使います。参照先が欠けている場合やハッシュが一致しない場合は、版とパスを示すエラーで停止します。規約を埋め込んだ既存 plan と、末尾に `[共通規約 sha256:<内容のハッシュ>](<plan からの相対パス>)` を持つ旧形式もそのまま読めます。復元するのは末尾の独立した段落の参照だけで、個票から転記した本文やコードブロックの例は読み取りません。plan に指示を追記するときは、この参照より前に置いてください。別 checkout で使うときは規約ファイルも同じルート相対パスに引き継ぎます。旧形式の plan を移す場合は、plan からの相対参照を維持してください。"```; cause=document\]: `共通規約の保存の段落に、記録の形、保存先、版の計算、agent への復元、エラー時の停止、旧形式の互換、追記位置、別 checkout への引き継ぎが続けて書かれている。利用者が守ること（参照より前に追記する、規約ファイルも引き継ぐ）が埋もれるため、箇条書きに分ける必要がある。`
- F014 \[minor/vp-ux-readability; line=400; anchor=``"exec のテンプレート（`docs/ja/specdojo/exec-templates/`）と言語共通の schema（`docs/specdojo/schemas/`）は CLI の版と対になるため、eject したものが無ければ、宣言したリポジトリの作業版ではなく実行中の CLI のパッケージから読みます。`specdojo:<path>` には `node_modules` や絶対パスを書きません。agent と reporter へ渡すときに、作業ディレクトリ（worktree を含む）の `node_modules/specdojo/<path>` の中身が実行中の CLI の同じファイルと同じなら `node_modules/specdojo/<path>` に直します（npm link・pnpm の symlink、worktree が引き継いだ写しを含む）。違うとき・無いとき（npx・global を含む）はパスを渡さず、`specdojo:<path>` の表記を残したまま、実行中の CLI のファイルの本文を文面の末尾の「参照先の本文」に載せます。PC やフォルダ名に依存する絶対パスは渡しません。commit される規約の写しは `specdojo:<path>` のまま保存するため、ハッシュは導入のしかたで変わりません。`[[specdojo:<id>]]` の wikilink は文書 ID の参照で、この記法とは別です。`cli:<path>` や `docs/<path>` で書いた既存の版は、そのまま読みます。"``; cause=document\]: `` `specdojo:＜path＞` の説明が1段落に、読み取り元の優先順位、パスへの変換条件、本文の埋め込み、ハッシュへの影響、wikilink との違い、旧記法の互換を詰め込んでいる。どの条件でパスが渡り、どの条件で本文が載るかを表か箇条書きに分けると判断しやすい。 ``
- F015 \[minor/vp-ux-user-flow; line=263; anchor=`"項目 ID を繰り返す配置より前の旧配置の扱いは次のとおりです。"`; cause=document\]: ``移さない旧配置の制約（再開・dashboard・archive で探索されないこと）が「専用ブランチを有効にした project」の節の末尾に置かれている。専用ブランチを使わない読者は見落とすため、「`exec/plans`・`results`・`evidence` からの移行」の節へ移す必要がある。``
- F016 \[minor/vp-ux-user-flow; line=13; anchor=`"- plan・result の役割、配置、命名、生成ルール、status、テンプレート、アーカイブ、再実行時の扱い"`; cause=document\]: `「この文書で分かること」に、記録の移行と配置の検査が挙がっていない。移行は「命名規則」の章の下にあるため、版を上げて移行手順を探す読者が導入や章名から到達しにくい。`
- F017 \[minor/vp-ux-user-flow; line=203; anchor=``"| `item-named-runs` | 項目 ID をそのまま名前にした run（`runs/<出どころ>/<項目 ID>/<項目 ID>/`）        | 「項目 ID をそのまま名前にした run」                                            |"``; cause=document\]: ``移行の段の表では、項目 ID をそのまま名前にした run を `item-named-runs` 段が移すとしている。しかし後の節では、先の `run-dirs` 段が `fixed` へ移すため、この段に移すものは残らないとしている。表の `run-dirs` の行に `fixed` への移動を書かないと、移行後の名前を誤解する。``
- F018 \[minor/vp-ux-language-consistency; line=257; anchor=``"1. `exec run`・`exec cycle`・予約の列が走っていないことを確かめ、残っている exec worktree を片付ける。専用ブランチの worktree へ event を書く run も止めたままにする。"``; cause=document\]: `専用ブランチの手順1〜5が「片付ける」「確かめる」「push する」の常体で書かれ、ほかの手順の「です・ます」体と混在している。Guide 記述標準は1つの guide 内での混在を禁じているため、敬体にそろえる必要がある。`
- F019 \[minor/vp-ux-language-consistency; line=176; anchor=``"ディレクトリ名を短くする前に作られた、項目 ID を繰り返す run のディレクトリ（`<項目 ID>-<UTC>-<rand>/`）もそのまま読めます。同じ run ID の短いディレクトリがなく、旧名のディレクトリがあれば、再開・統合・検査とも旧名のディレクトリを使います。"``; cause=document\]: ``run ID の末尾を、run ID の節では `＜識別子＞` と定義しながら、旧名のディレクトリの説明では `＜rand＞`、記録の一覧では `＜乱数＞` や `＜ハッシュ＞` と呼んでいる。同じ位置の要素だと分かるよう、`＜識別子＞` にそろえるか対応を示す必要がある。``
- F020 \[major/vp-qe-config-validity; line=410; anchor=``"`draft`・`fully-guided`・`recipe-guided` の edit plan にも `evidence_refs` を読み取り専用で展開します。未指定・カタログなしでは「なし」と示し、生成を拒否しません。これらの plan の `depends_on` は、既存文書を wikilink、未作成文書をインラインコードと「未作成」で表示します。未作成の依存の内容は推測せず _TODO_ / _ASSUMPTION_ として残し、存在しないことだけを理由に実行を止めません。`condense` など他 approach と review の plan は従来のままです。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
