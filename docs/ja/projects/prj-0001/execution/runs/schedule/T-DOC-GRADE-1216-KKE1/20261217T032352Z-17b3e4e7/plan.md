---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-kke1-20261217t032352z-17b3e4e7
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-KKE1
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-structure-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-KKE1

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: ドキュメント構成ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 文書の分類・配置と管理の単位を示す
- `path`: `cli:docs/ja/specdojo/guides/docs-structure-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-KKE1/20261217T032352Z-17b3e4e7/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=233; anchor=``"実行記録は次の配置で保持します。出どころは `register`・`schedule`・`job` です。`<run ID>` の段は項目 ID を繰り返さない `<UTC>-<rand>` で、リポジトリの根から 200 文字以内を目安にします。項目 ID と run ID の決め方、長さの目安と旧名のディレクトリの移し方は [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] を参照してください。"``; cause=document\]: `実行記録のパスを「リポジトリの根から 200 文字以内を目安」としているが、参照先の specdojo:plan-result-lifecycle-guide の「run ID」は「160 文字以内」とし、src/exec/record-path-budget.ts の RUN_RECORD_PATH_BUDGET も 160 である。本書に従うと 161〜200 文字の記録が path-too-long で検査に落ちるため、数値を削って参照だけにするか 160 に直す。`
- F002 \[minor/vp-arc-cross-document-consistency; line=456; anchor=``"- プロダクト文書の doc id による参照。プロダクト側の `targets` はパスで指定します。"``; cause=document\]: `「プロダクト文書の doc id による参照」を扱わない範囲とし targets はパスで指定するとしているが、specdojo:specdojo-config-reference の「repos のキー」は、index lookup と exec の doc id の targets を宣言したリポジトリの docs/ から探し ＜repo＞:＜path＞ に解決すると定めている。対応済みの機能なので制約の一覧から除き、参照に置き換える。`
- F003 \[minor/vp-arc-technical-constraints; line=456; anchor=``"- プロダクト文書の doc id による参照。プロダクト側の `targets` はパスで指定します。"``; cause=document\]: `「次の範囲は扱いません」の先頭にあるプロダクト文書の doc id 参照は、src/shared/repo-ref.ts の resolveDocIdAcrossRepos などで実装済みであり、現行の技術制約として誤っている。doc-index.json に入らないことと、参照を解決できないことを分けて書き直す。`
- F004 \[major/vp-arc-conciseness; line=603; anchor=``"PR レビューを必須にするプロダクトは、[[specdojo:specdojo-config-reference|設定リファレンス]] の `repos` で `\"integration_strategy\": \"branch-only\"` を選びます。統合先への merge 可否や統合先 checkout の未 commit 変更は、そのリポジトリの事前検査を妨げません。runner は push と PR 作成（`gh` を含む）を実装せず、利用者が必要な承認のもと、保持された branch を push してプロダクト側で PR を作ります。squash merge では `Refs:` を commit メッセージに残してください。未統合の branch は `exec worktree prune` でも削除しません。同じ項目を新規実行する際に保持済み branch があると停止するため、既存 run を再開するか、プロダクト側の作業を終えて branch を退避・削除します。"``; cause=document\]: `branch-only の扱い（push・PR を runner が行わない、prune で消さない、保持済み branch があると停止する）は specdojo:specdojo-config-reference の「repos のキー」とほぼ同文の再掲である。squash merge で Refs: を残す指示も 506・525・555・603 行で言い直している。branch-only の詳細は参照に置き換え、squash の指示は1か所にまとめる。`
- F005 \[minor/vp-arc-conciseness; line=643; anchor=``"- 文書サイトは、修飾付きの wikilink と frontmatter の id を、相手のリポジトリの索引から `source_url` の URL へ置き換えます。登録簿の個票、YAML の文書（行番号付き）、実行記録の plan・result も同じ規則で相手の URL になります。規則は [[specdojo:specdojo-config-reference|specdojo.config.json リファレンス]] の「リポジトリをまたぐ wikilink」を参照してください。"``; cause=document\]: `修飾付き wikilink の URL 置き換えとプロジェクトの入口の解決規則は、specdojo:specdojo-config-reference の「リポジトリをまたぐ wikilink」の再掲である。分担の判断だけを残し、解決規則は参照に置き換える。`
- F006 \[minor/vp-arc-conciseness; line=386; anchor=`"別リポジトリ構成は、SpecDojo Unit の運用記録をプロダクトと同じリポジトリに置かず、プロジェクトリポジトリで管理する既定構成です。プロジェクトリポジトリとは、登録簿・計画・実行記録などのプロジェクトドキュメントと型を置くリポジトリです。1つのプロジェクトリポジトリに、複数のプロジェクトを格納できます。この構成により、SpecDojo のプロジェクト成果物、登録簿の状態遷移、exec の実行記録をプロダクトの Git 履歴から分離します。"`; cause=document\]: `別リポジトリ構成を既定とすることと、その理由（Git 履歴からの分離）を 47・52・386・392 行で繰り返している。「構成の選び方」か「採用条件」の一方にまとめる。`
- F007 \[minor/vp-arc-conciseness; line=349; anchor=``"prj-0001 の `job-weekly-report.yaml` はこの出力先を指定していますが、対応する `rtn-weekly-report.yaml` は `enabled: false` のサンプルであり、`routine run --due` では選ばれません。週報を作成するまで `reporting/` が存在しないのは、この構成では正常です。"``; cause=document\]: `prj-0001 の週報 routine が無効であることと、361 行の prj-0001 の旧 archive/ の移行経緯は、配置を設計する利用者の判断に要らない特定プロジェクトの事情である。削っても判断情報は失われない。`
- F008 \[major/vp-arc-single-responsibility; line=466; anchor=`"### 10.5. result によるトレーサビリティ"`; cause=document\]: `「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」は配置ではなく exec の統合・復旧・commit 追跡の運用で、読者（実行・監視の担当）も利用時点（統合時・障害時）も異なる。境界候補は「採用条件・レイアウト・文書の配置」を本書に残し、統合・再開・Refs: を複数リポジトリ運用のガイドへ分ける形である。分割時は branch-workflow-guide、exec-worktree-guide、exec-operation-guide、specdojo-config-reference の章参照と、カタログの更新が要る。`
- F009 \[minor/vp-arc-single-responsibility; line=427; anchor=`"### 10.3.1. doc-index.json の約束ごと"`; cause=document\]: `doc-index.json の schema の契約と VS Code 拡張の版管理の約束は、CLI・拡張の開発者向けの主題であり、文書の配置を設計する読者の責務に寄与しない。schema または拡張側の文書へ移し、参照だけを残す。`
- F010 \[minor/vp-dev-implementation-readiness; line=495; anchor=`"| trace key           | repository | integration branch | PR             | commit snapshot                            | recorded at              |"`; cause=document\]: `trace 表の例は6列だが、src/exec/repo-trace.ts は integration branch の後に exec branch と state を加えた8列を出力する。597 行の「exec branch 名、状態を記録する」とも合わず、手で記録する読者が未統合かどうかを残せないため、例に2列を加える。`
- F011 \[major/vp-qe-done-criteria; line=233; anchor=``"実行記録は次の配置で保持します。出どころは `register`・`schedule`・`job` です。`<run ID>` の段は項目 ID を繰り返さない `<UTC>-<rand>` で、リポジトリの根から 200 文字以内を目安にします。項目 ID と run ID の決め方、長さの目安と旧名のディレクトリの移し方は [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] を参照してください。"``; cause=document\]: `DC-002（今の実装・schema・ほかの正本と食い違わないこと）を満たさない。パス長の 200 文字（実装は 160）、433 行の存在しない packages/vscode-specdojo、456 行の実装済みの doc id 参照、495 行の trace 表の列、618 行の ff の扱いが現行実装とずれている。`
- F012 \[major/vp-qe-omissions-consistency; line=433; anchor=``"- VS Code の拡張は別のリポジトリ（`specdojo/specdojo-vscode`）で管理します。読むのは `version` と `entries` だけで、場所は上の 3 形を解釈します。移行が終わるまでは、このリポジトリの `packages/vscode-specdojo` に同じ内容を置きます。"``; cause=document\]: `「移行が終わるまでは、このリポジトリの packages/vscode-specdojo に同じ内容を置きます」とあるが、specdojo-cli の packages/ には docs-lint と docs-site しかない。CHANGELOG でも拡張は specdojo/specdojo-vscode へ分離済みである。存在しない置き場を案内しているため、この文を削る。`
- F013 \[minor/vp-qe-omissions-consistency; line=618; anchor=``"- 再開の前に、runner は未統合のリポジトリにだけ統合先の最新を取り込みます。`stages.integrate.repos` で統合済み（`merged` / `unchanged`）または方式が `branch-only` のプロダクトは取り込まず、exec branch に merge commit を作りません。"``; cause=document\]: `再開時に統合先を取り込まないプロダクトを統合済みと branch-only だけとしているが、src/exec/repo-integration-sync.ts は ff も取り込まずに飛ばす。例外に ff を加える。`
- F014 \[minor/vp-qe-omissions-consistency; line=427; anchor=`"### 10.3.1. doc-index.json の約束ごと"`; cause=document\]: `「10.3.1.」が ### で書かれ、親の「10.3.」と同じ見出しレベルになっている。章番号の階層と合わせて #### にする。`
- F015 \[minor/vp-qe-omissions-consistency; line=595; anchor=``"1. 全リポジトリで commit 対象を commit し、merge するリポジトリでは merge 可否、`branch-only` では exec worktree に未 commit の変更が無いことを事前に検査する。1つでも検査に失敗したリポジトリがあれば、どのリポジトリも統合しない。"``; cause=document\]: `統合順序の番号付きリストと 523 行からの確認手順が「である」体で、周囲の「です・ます」体と混在している。specdojo:guide-authoring-standard の「記述ガイド」は1つの guide 内での混在を禁じているため、文体を揃える。`
- F016 \[minor/vp-ux-readability; line=452; anchor=``"| Job と routine    | Job の最上位の `repo` で、調べるリポジトリを宣言したリポジトリから選ぶ。revision の入力はそのリポジトリの Git で解決し、checkpoint はそのリポジトリに属する。本体のテストは `orchestrator integration-tests --repo <name>` で宣言したリポジトリの全件を流す。定期の grade は宣言したリポジトリの成果物と型を `grade list` の `../<repo>/...` のまま渡す |"``; cause=document\]: `「現行実装の扱い」の表は、「Job と routine」の行などで、リポジトリの宣言、revision の解決、checkpoint、統合テスト、定期 grade を1セルに詰めており、初見の読者が必要な条件を拾いにくい。長い行は表から出し、箇条書きか小見出しに分ける。`
- F017 \[minor/vp-ux-user-flow; line=56; anchor=``"翻訳を作成・更新するときは、確認した正本のファイル全体の SHA-256 と翻訳日を `translated_from` に記録します。古さの一覧と確認方法は [[specdojo:command-reference|コマンドリファレンス]] の `index stale-translations` を参照してください。"``; cause=document\]: `翻訳の translated_from の記録と古さの確認が「構成の選び方」の中にあり、リポジトリ構成の選択とつながらないため、翻訳の扱いを探す読者が見出しから見つけられない。翻訳を扱う文書へ移すか、独立した小見出しにする。`
- F018 \[minor/vp-ux-language-consistency; line=468; anchor=``"プロダクト実装の変更を伴う項目では、登録簿の item ID をプロジェクト ID で修飾した `<project-id>:<item-id>`（例: `prj-0001:PJR-XXXX`）を履歴改変に依存しないトレースキーとし、"``; cause=document\]: `定義済みの「プロダクトリポジトリ」「プロジェクトリポジトリ」に対し、「result によるトレーサビリティ」の章では「app 側」「SpecDojo 側」を使っている。「SpecDojo 側」は SpecDojo 本体とも読めるため、定義済みの用語に統一する。`
- F019 \[minor/vp-ops-operability; line=618; anchor=``"- 再開の前に、runner は未統合のリポジトリにだけ統合先の最新を取り込みます。`stages.integrate.repos` で統合済み（`merged` / `unchanged`）または方式が `branch-only` のプロダクトは取り込まず、exec branch に merge commit を作りません。"``; cause=document\]: `ff のプロダクトは再開時に統合先を自動で取り込まないため、統合先が先に進んで止まった場合は利用者が履歴を整理してから再開する必要がある（specdojo:specdojo-config-reference の「repos のキー」）。本書の記述では runner が取り込むと読め、再開しても同じ検査で止まるため、ff の復旧方法か参照を加える。`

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
