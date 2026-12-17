---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-eqg8-20261217t031348z-5c9f02b0
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-EQG8
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-editing-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-EQG8

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: ドキュメント編集ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書を編集・検査・整形する手順を示す
- `path`: `cli:docs/ja/specdojo/guides/docs-editing-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-EQG8/20261217T031348Z-5c9f02b0/result.md`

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

- F001 \[minor/vp-ba-requirements-completeness; line=11; anchor=`"**この文書で分かること**"`; cause=document\]: `「この文書で分かること」に、本文で大きな割合を占める lint の導入、Mermaid・D2 の図の作成、プロダクトのリポジトリの取り込みと CI、変更履歴の調べ方がなく、読者が対象範囲を判断できない。実際の章に合わせて範囲を書き直す。`
- F002 \[minor/vp-ba-stakeholder-clarity; line=9; anchor=`"- VS Code で SpecDojo の Markdown 文書を作成・編集する利用者"`; cause=document\]: ``対象読者が VS Code の文書編集者だけで、`.remarkrc.yaml` の設定や文書サイトの CI ビルドを担う導入担当・サイト運用者が含まれていない。該当する読者を加え、どの章が誰向けかを示す。``
- F003 \[major/vp-arc-cross-document-consistency; line=404; anchor=``"- plan / result / event などの実行記録はページとして公開しますが、サイドバーには列挙しません。project の dashboard から `exec-records.md` を経由して辿ります。"``; cause=document\]: ``本文は「plan / result / event などの実行記録はページとして公開します」とするが、`packages/docs-site/README.md` は「`plan.md`・`result.md` はページとしてビルドせず、リンクを GitHub 上の正本へ置き換えます」とし、`packages/docs-site/.vitepress/exec-record-paths.ts` も build・dev の両方で除外しており矛盾する。`dev` では既定で event などの実行記録も除外される点を含めて、現在の挙動に直す。``
- F004 \[major/vp-arc-cross-document-consistency; line=40; anchor=``"次の手順は `packages/vscode-specdojo` を含む SpecDojo 本体のリポジトリでだけ動きます。"``; cause=document\]: ``本文は VSIX の作成元を「`packages/vscode-specdojo` を含む SpecDojo 本体のリポジトリ」とするが、`CHANGELOG.md` は拡張を `specdojo/specdojo-vscode` へ分けたと記し、`specdojo-cli/packages/` にこのディレクトリはない。作成元を `specdojo/specdojo-vscode` に直す。``
- F005 \[minor/vp-arc-technical-constraints; line=42; anchor=``"拡張のディレクトリ（`packages/vscode-specdojo`）に移ってから、次を実行します。"``; cause=document\]: ``拡張のビルドと導入に必要な版（`specdojo-vscode/README.md` では Node 22.17 以上、VS Code 1.85 以上、CLI 0.14.0 以降）が書かれておらず、前提を満たさない環境での失敗を事前に判断できない。必要な版を書くか、拡張の README への参照を加える。``
- F006 \[minor/vp-arc-conciseness; line=179; anchor=`"### 3.4. なぜプレビューが重要か"`; cause=document\]: `「なぜプレビューが重要か」の確認項目（表の崩れ、見出しレベル、改行位置）は、直前の「よくあるミス」の表と重なる。分割プレビューの推奨も「基本操作」「おすすめの使い方」「よくあるミス」で繰り返している。確認項目を 1 つの表にまとめ、推奨は 1 か所にする。`
- F007 \[minor/vp-arc-conciseness; line=268; anchor=`"### 4.3. この仕組みを使う理由"`; cause=document\]: ``「この仕組みを使う理由」の差分の最小化と形式の統一は、章の冒頭（191〜196 行）と同じ説明である。「注意事項」の `＜!— prettier-ignore —＞` の指示（294 行）も 199 行の再掲である。理由は章の冒頭、Prettier の注意は 1 か所にまとめる。``
- F008 \[minor/vp-arc-conciseness; line=353; anchor=``"開発サーバは `npx specdojo-docs-site dev .` で起動します。`build` と `dev` は、利用リポジトリの `docs/` と package 同梱の kata・guide・reference を `.vitepress/kata-staging/docs/` に重ねた閲覧用ツリーを作り、`/ja/specdojo/` で配信します。eject 済みの文書は利用リポジトリ側を優先し、`dev` 中の編集・追加・削除も同期するため、サイト表示のために `kata install --all` を実行する必要はありません。ページ走査のルートをこのツリーに限定し、`.vitepress/dist` や cache、利用者の設定ファイルはページに含めません。"``; cause=document\]: ``ステージングの仕組み、生成物の置き場、`.gitignore` の追記内容、旧配置の片付け（353〜367 行）は `packages/docs-site/README.md` とほぼ同じ説明である。編集者に要る起動コマンドと影響だけを残し、詳細は README への参照に置き換える。``
- F009 \[minor/vp-arc-single-responsibility; line=344; anchor=`"## 6. 文書サイトを確認する"`; cause=document\]: ``「文書サイトを確認する」の章に、図の作成、プロダクト文書の取り込みと公開 CI、Git の履歴調査が同居し、VS Code での編集操作とは読者も更新の契機も異なる。境界の候補は「図の作成」と「文書サイトの構築・公開」である。分ける場合は、`specdojo:specdojo-config-reference` の「文書サイトへの取り込み」からの参照と `specdojo:specdojo-overview-guide` の一覧を更新する。``
- F010 \[major/vp-dev-implementation-readiness; line=42; anchor=``"拡張のディレクトリ（`packages/vscode-specdojo`）に移ってから、次を実行します。"``; cause=document\]: ``VSIX の導入手順は `packages/vscode-specdojo` への移動を前提とするが、このディレクトリは現在の `specdojo-cli` になく、最初の移動で止まる。`specdojo/specdojo-vscode` を clone し、そのルートで `npm ci` 以降を実行する手順に直す。``
- F011 \[minor/vp-dev-testability; line=333; anchor=`"npx specdojo-docs-lint markdownlint \"**/*.md\""`; cause=document\]: ``検証コマンドの一覧に、`@specdojo/docs-lint` が提供する `mermaid` と `d2` のサブコマンドがない。Mermaid は構文検査の方法がなく、D2 は本体専用の `node tools/lint-d2.mjs` しか示されていないため、利用リポジトリの編集者が図を検査できない。`npx specdojo-docs-lint mermaid` と `npx specdojo-docs-lint d2` を加える。``
- F012 \[major/vp-qe-done-criteria; line=40; anchor=``"次の手順は `packages/vscode-specdojo` を含む SpecDojo 本体のリポジトリでだけ動きます。"``; cause=document\]: `実装・正本との一致（DC-002）と、本文と参照先だけで作業を終えられること（DC-003）を満たしていない。拡張の作成元、実行記録の公開、表整形の挙動が現状と異なるため、これらを直して再確認する。`
- F013 \[major/vp-qe-omissions-consistency; line=222; anchor=`"- セルの内容は一切変更されない"`; cause=document\]: ``「セルの内容は一切変更されない」は誤りである。拡張の `src/markdown-table.ts` は `\|` も列の区切りとして分割するため、本ガイドが 71 行で勧める `[[id\|表示名]]` を含む表を整形すると、`[[id\ | 表示名]]` となって列とリンクが壊れる。実装を直すまでは、`\|` を含む表に使わないよう明記する。``
- F014 \[minor/vp-qe-omissions-consistency; line=213; anchor=`"- 区切り行は必ず次の形式に統一"`; cause=document\]: ``区切り行は必ず `| — |` に統一され左寄せになるとするが、実装は `:—`・`—:`・`:—:` の配置指定を保持する。配置指定がある場合は残ることを書く。``
- F015 \[minor/vp-qe-omissions-consistency; line=442; anchor=``"GitHub の Markdown 表示では D2 は図に変換されないため、文書サイトで確認します。本リポジトリでは、npm の `lint:d2`・`check`、commit hook（`lefthook.yml`）、親検証（`.specdojo/exec-defaults.yaml` の `lint-d2`）、CI（`.github/workflows/deploy.yml`）のすべてに D2 の検査を組み込み済みです。"``; cause=document\]: ``「本リポジトリ」の親検証として `.specdojo/exec-defaults.yaml` の `lint-d2` を挙げるが、この文書を置く `specdojo-cli` にこのファイルはない。423 行の「このリポジトリの Dev Container」も、`CONTRIBUTING.md` では隣の `specdojo-specdojo` にあるとされる。どのリポジトリの設定かを明示する。``
- F016 \[minor/vp-qe-omissions-consistency; line=198; anchor=`"- 列数が少ない表（5列以下が目安）については、VS Code 標準の表フォーマッターを使ってください。"`; cause=document\]: `列数の少ない表に「VS Code 標準の表フォーマッター」を使うよう指示するが、VS Code 本体には Markdown の表を整形する標準機能がない。使う拡張（Prettier など）を名前で示す。`
- F017 \[minor/vp-ux-readability; line=353; anchor=``"開発サーバは `npx specdojo-docs-site dev .` で起動します。`build` と `dev` は、利用リポジトリの `docs/` と package 同梱の kata・guide・reference を `.vitepress/kata-staging/docs/` に重ねた閲覧用ツリーを作り、`/ja/specdojo/` で配信します。eject 済みの文書は利用リポジトリ側を優先し、`dev` 中の編集・追加・削除も同期するため、サイト表示のために `kata install --all` を実行する必要はありません。ページ走査のルートをこのツリーに限定し、`.vitepress/dist` や cache、利用者の設定ファイルはページに含めません。"``; cause=document\]: `` `build` と `dev` の段落は、ステージング、配信 URL、eject の優先、同期、走査の範囲を 1 段落に詰めており、編集者が知るべき結果を拾いにくい。438〜442 行の D2 の段落と 486 行の履歴の段落も同様である。論点ごとに箇条書きへ分ける。 ``
- F018 \[minor/vp-ux-readability; line=176; anchor=`"| 見出し階層の誤り               | プレビューの目次表示で確認 |"`; cause=document\]: `見出し階層の誤りを「プレビューの目次表示で確認」とするが、VS Code 標準の Markdown プレビューに目次表示はなく、読者が操作を見つけられない。エクスプローラーのアウトライン表示など、実在する画面名に直す。`
- F019 \[minor/vp-ux-user-flow; line=401; anchor=`"サイト上の情報量を抑えるため、ナビゲーションと検索には次の範囲を使います。"`; cause=document\]: `サイドバーと検索の対象範囲（401〜407 行）が「Mermaid 図を組み立てる」の末尾に置かれ、見出しから見つけられない。「サイドバーと検索の範囲」などの独立した節に分け、サイトの起動方法の直後へ移す。`
- F020 \[minor/vp-ux-user-flow; line=409; anchor=`"### 6.2. 図の道具を選ぶ"`; cause=document\]: `道具の選び方が Mermaid の書き方の後にあり、選んでから書く順序になっていない。「図の道具を選ぶ」を「Mermaid 図を組み立てる」の前に置く。`
- F021 \[minor/vp-ux-language-consistency; line=28; anchor=``"| remark              | `unifiedjs.vscode-remark`        | Markdown を remark の設定に従って整形します                | このリポジトリの推奨拡張                     |"``; cause=document\]: ``「このリポジトリ」「本リポジトリ」「SpecDojo 本体のリポジトリ」「本プロジェクト」が混在し、`specdojo-cli`・`specdojo-vscode`・`specdojo-specdojo`・利用者のリポジトリのどれを指すか判別できない。リポジトリ名で書き分ける。``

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
