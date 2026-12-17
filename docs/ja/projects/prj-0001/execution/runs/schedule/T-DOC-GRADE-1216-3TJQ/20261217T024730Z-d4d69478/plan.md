---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-3tjq-20261217t024730z-d4d69478
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-3TJQ
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/register-operation-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-3TJQ

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: 登録簿運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 登録簿の起票・状態遷移・完了の記録の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/register-operation-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-3TJQ/20261217T024730Z-d4d69478/result.md`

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

- F001 \[minor/vp-po-publication-accountability; line=262; anchor=``"| `naoji3x`                              | `indie`                    |"``; cause=document\]: ``過去の actor の対応表に、このリポジトリ固有の個人のものと見られる名前 `naoji3x` と現在の nickname `indie` の対応が載っている。利用者の運用に要らず、個人の識別名の対応を公開文書へ残すため、対応表をプロジェクト側の運用メモへ移し、ガイドには旧名の調べ方だけを残す。``
- F002 \[minor/vp-arc-cross-document-consistency; line=478; anchor=``"`register history` は `events/pjr-XXXX.yaml` の追記型 event から項目単位の変更を古い順に再構成します。event 導入前または event 未移行の個票だけは Git 履歴へフォールバックします。比較する項目は登録項目一覧の列（ステータス・タイトル・説明・分類・優先度・担当・登録日・期限・完了日・結論）と `block_reason` です。登録日・完了日は保存された日時を `run.register_date_timezone` の暦日へ変換した表示値で比較します。"``; cause=document\]: `` `register history` の比較項目を「登録項目一覧の列と `block_reason`」としているが、`specdojo:command-reference` の register の章は `approach`・`targets`・`sources`・`target_path`・`target_rulebook`・`derived_from`・`depends_on` も比較対象としている。項目の列挙をやめてリファレンスへの参照に置き換えるか、現在の項目に合わせる。 ``
- F003 \[major/vp-arc-conciseness; line=292; anchor=``"`--commit` は register の worktree 実行の記帳・統合と同じ `register lifecycle` 枠が空くまで待ち、枠の内側で記帳、`build --only register` 相当の検証・再生成、commit を順に行います。commit 対象はそのコマンドが新たに変更した個票・event・参照文書だけで、開始前からあるほかの未 commit 変更は残します。対象個票やevent自体に開始前の変更がある場合は、既存差分を混ぜないため書き込み前に停止します。既定の件名は `docs(register PJR-XXXX): <command> <title>` で、`-m <message>` または `--message <message>` で上書きできます。`-m` を繰り返すと、`git commit -m` と同じく 1 つ目を件名、2 つ目以降を本文の段落にします。commit に失敗した場合は、記帳済みで未 commit のファイルを示して終了コード 1 で終わります。`--dry-run` と同時に指定した場合は表示だけを行い、枠の取得と commit は行いません。専用ブランチへの同期を有効にした project では、この枠を取りません（「専用ブランチへの同期（v0.10.0）」）。"``; cause=document\]: `` `—commit` の枠の取得・commit 対象・既定件名・`-m` の繰り返し・失敗時の終了コードと、直前の複数 `—id` の段落が、正本と宣言した `specdojo:command-reference` の register の章とほぼ同文である。外部起票・epic のオプション・`—depends-on`・受信箱も同様で、重複が本文の約2割以上に及ぶ。使いどころと例だけを残し、仕様は参照に置き換える。 ``
- F004 \[minor/vp-arc-conciseness; line=307; anchor=``"`register branch-push` は、push の先を設定した `remote` と専用ブランチだけに絞った専用のコマンドです。`--sync register` または `--sync exec-events` で 1 本に絞れます。省くと register、exec-events の順に処理します。手元にもリモートにもブランチが無ければ、統合のブランチ（`integration_branch`、省略時は `project/<project-id>/develop`）のリモートの先端から作って push します。手元にしかない統合のブランチの commit は含めません。リモートに統合のブランチが無いときだけ、手元の先端から作り、その旨を案内します。リモートにだけあれば、手元のブランチと専用 worktree を作るだけにします。`--dry-run` は、作るブランチ・push する commit の範囲・検査の結果を示すだけで何も変えません。"``; cause=document\]: `` `register branch-push`・`branch-refresh`・`branch-check` の引数、作成元、検査内容、`—dry-run` の説明が `specdojo:command-reference` の同名コマンドの説明と重複している。導入・移行・復旧の手順だけを残し、コマンドの仕様は参照にまとめる。 ``
- F005 \[minor/vp-arc-conciseness; line=193; anchor=``"- 状態は `open`（受け取り待ち）と `done`（受け取った）だけです。次のセッションが読んだら、受け取った主体を `--by` にして `register close` します。`start` / `wait` / `review` / `reject` / `defer` はエラー終了します。"``; cause=document\]: ``handoff を受け取った主体を `—by` にして close する説明が、直前の「始めるセッション」の項目とほぼ同じ内容で繰り返されている。一方にまとめる。``
- F006 \[major/vp-arc-single-responsibility; line=617; anchor=``"routine `rtn-exec-watch-scan` が 30 分ごとに `specdojo orchestrator watch-scan` を起動し、止まったものを見つけて理由の種類に分けます。見張りは記録と報告を書き、exec-defaults の `watch` で選んだ種類にだけ手当てを打ちます（「止まった実行に手当てを打つ」）。選ばなければ claim・再開・release はせず、どの場合も commit はしません。cron と routine だけで動き、オーケストレーターの agent の種類に頼りません。exec の実行ロックを取らない `action.kind: specdojo` のため、夜間の run の間も止まらずに見ます。見る間隔は routine の `interval` で変えます。"``; cause=document\]: ``「止まった実行を見張る」から「判断が要る止まりの診断案」までの4節は、schedule のタスク・queue・register 項目を横断する実行監視を扱い、登録簿の使い方という主題から外れている。境界候補は「実行の見張りガイド」への分割で、`command-reference`・`routine-operation-guide`・`exec-config-guide` からの見出し参照と文書の一覧の更新が要る。``
- F007 \[minor/vp-arc-single-responsibility; line=298; anchor=`"#### 専用ブランチへの同期（v0.10.0）"`; cause=document\]: `専用ブランチの同期の導入・置き場の移動・復旧は、登録項目の担当者ではなくリポジトリの管理者が設定時や障害時に読む内容である。状態遷移の節の下から独立した章、または別のガイドへ分けることを検討する。`
- F008 \[minor/vp-dev-implementation-readiness; line=613; anchor=``"定期起動は Job `job-night-approved-register` と routine `rtn-night-approved-register` を使います。サンプル routine は保護された運用設定を勝手に有効化しないため `enabled: false` です。人が 2 時（Asia/Tokyo）、一晩 10 件、並列 2、連続失敗 2 件、fallback executor を確認してから有効化してください。"``; cause=document\]: ``「サンプル routine は `enabled: false`」として `job-night-approved-register` と `rtn-night-approved-register` を使うよう案内しているが、置き場所が書かれていない。配布物の `templates/routines/` にあるのは `rtn-orchestrator-inbox-triage.yaml` だけのため、利用者は定期起動を設定できない。定義の入手先か YAML の例を示す。``
- F009 \[major/vp-qe-done-criteria; line=502; anchor=``"- 入力は一覧に出なくても `input` の変更として event に記録します。それ以外の一覧の列に現れない変更（対応結果本文の追記、個票 `status` の昇格など）は event になりません。個票の全差分が必要な場合は `git log -p` を使います。"``; cause=document\]: `完了条件のうち「今の実装・ほかの正本と食い違わない」を event の記録範囲の説明が満たさず、「同じ説明を2か所に持たない」もコマンド仕様の重複により満たさない。記述標準の見出し番号と文体にも外れがあるため、各観点の指摘を直してから再判定する。`
- F010 \[major/vp-qe-omissions-consistency; line=502; anchor=``"- 入力は一覧に出なくても `input` の変更として event に記録します。それ以外の一覧の列に現れない変更（対応結果本文の追記、個票 `status` の昇格など）は event になりません。個票の全差分が必要な場合は `git log -p` を使います。"``; cause=document\]: `` `input` 以外で一覧の列に現れない変更は event にならないと説明し、例に対応結果本文の追記を挙げている。実装は `autopilot`・`approach`・`targets` なども記録し、`register update —section —append` による本文の追記も `section` の変更として残す。夜間実行の承認を event に残すという本文の説明とも矛盾し、監査時に誤った判断を招くため、コマンド経由の変更と直接編集を分けて書き直す。 ``
- F011 \[minor/vp-qe-omissions-consistency; line=463; anchor=`"- 列の追加・削除・改名を伴う規範変更: [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]] の「登録項目一覧の標準列」"`; cause=document\]: ``参照先として示す「登録項目一覧の標準列」という見出しは `specdojo:pjr-rulebook` に存在しない。標準列の規定は「生成一覧と派生ビュー」にあるため、見出し名を直す。``
- F012 \[minor/vp-qe-omissions-consistency; line=497; anchor=`"2026-08-01T00:00:00Z  reg_ab1  PJR-0012  added    status=open, title=在庫初期データの登録, type=todo, priority=high, owner=PM  # add by PM: item added"`; cause=document\]: ``出力例の actor が `by PM`・`by PO` になっており、Role code は actor ではなく未知の名前は拒否するという「actor の指定」の説明と矛盾する。名簿の nickname の例に替える。``
- F013 \[minor/vp-qe-omissions-consistency; line=243; anchor=`"#### actor の指定"`; cause=document\]: `` `#### actor の指定` と `#### 専用ブランチへの同期（v0.10.0）` に章番号がなく、番号なし見出しを認めない記述標準に反する。`2.1.1.` のような連番を付ける。 ``
- F014 \[minor/vp-qe-omissions-consistency; line=560; anchor=``"- 状態は register の遷移（`in-progress` / `review` / `waiting`）で追跡され、agent は項目を終端化しません。成功後は人が内容を確認して `register close` します。"``; cause=document\]: ``成功後は人が確認して close すると言い切っているが、`—post-review` または `run.register_post_review: true` では todo・issue が自動で close されうる。例外として書き添える。``
- F015 \[minor/vp-ux-readability; line=322; anchor=``"同期のロックは専用ブランチごとに分かれています。同じ専用ブランチへの同期は、そのブランチのロックで直列化します。register のブランチへの記帳は、run の統合が書く exec-events のブランチの記帳や、root の作業ツリーの `register lifecycle` 枠を待ちません。専用 worktree は develop を触らず、同じ worktree へ書くのはそのブランチのロックを持つ処理だけのため、分けても記帳が混ざりません。リポジトリに 1 つの共通のロックは、元の worktree の `FETCH_HEAD` へ fetch する間と、ブランチ・専用 worktree を作る間だけ持ちます。`register branch-push` は専用ブランチを作り直す処理のため、ブランチのロックと共通のロックの両方を最後まで持ちます。develop への取り込み（`register branch-merge` と run の統合の中の取り込み）は develop を書くため、今までどおり `register lifecycle` 枠の内側で行い、fetch の間だけ共通のロックを持ちます。待つ間は、待っているロックを表示します。schedule の同期処理が busy になった場合は、処理の終了後にコマンドを再実行してください。"``; cause=document\]: ``同期のロックの段落に、ブランチごとのロック・共通のロック・`branch-push`・develop への取り込み・busy 時の対処が連続して書かれており、初見の読者が自分の操作で待つ条件を見つけにくい。操作ごとに取るロックを表に分ける。``
- F016 \[minor/vp-ux-readability; line=567; anchor=``"- worktree モードでは、成果物の変更を git worktree に隔離して実行し、成功時に統合ブランチへ merge back します。task worktree では root と package-lock 付き独立 package ごとに `npm ci` を実行し、書き込み可能な独立 `node_modules` を準備してから agent を起動します。成功時の `start → review`、plan、result、成果物は `exec(register <PJR-ID>): <title>` の merge commit に同梱され、統合ブランチの first-parent には1項目1commitだけが増えます。失敗時は `start → waiting` と plan / result を `exec(register <PJR-ID>): wait` commit 1件にまとめ、worktree を保持します。`--resume` で再開した場合の `start` 遷移も exec branch 側に記録され、成功時は merge commit 1件、再び失敗した場合は `wait` commit 1件になります。worktree モードは常に commit するため `--register-commit` は無視されます（指定すると注記を表示します）。"``; cause=document\]: `worktree モードの1項目に、隔離・依存の準備・成功時と失敗時の commit・再開・無視されるオプションが詰め込まれている。成功時・失敗時・再開時に分けて示す。`
- F017 \[minor/vp-ux-user-flow; line=13; anchor=`"- 登録簿へ記録する判断基準、type と状態遷移、個票・派生ビュー、台帳の変更履歴の追い方、agent・routine との連携"`; cause=document\]: `「この文書で分かること」に、専用ブランチの同期・復旧、止まった実行の見張りと手当て、受信箱の仕分けが挙がっていない。ほかのガイドから参照される内容なのに、冒頭から存在に気づけないため追記する。`
- F018 \[minor/vp-ux-user-flow; line=298; anchor=`"#### 専用ブランチへの同期（v0.10.0）"`; cause=document\]: `専用ブランチの導入と復旧が「状態遷移とコマンド」の下の小見出しにあり、移し替えの手順は離れた「例外対応と特殊な運用」にある。同期に失敗した利用者が目次から復旧手順を見つけにくいため、一つの章にまとめる。`
- F019 \[minor/vp-ux-language-consistency; line=154; anchor=``"外部の対応・提供物への依存（外部待ち）には専用 type を設けない。対応が必要なら `todo` / `issue` として登録し、外部待ちで止まっている状態は `register wait` の `waiting` ステータスで表す。計画上の前提・制約・依存関係は `prj-assumptions-constraints-dependencies` 成果物へ整理する。"``; cause=document\]: `外部待ちの扱いを「設けない」「登録し」「整理する」と「である」体で書いており、前後の「です・ます」体と混在している。記述標準に合わせて統一する。`
- F020 \[minor/vp-ux-language-consistency; line=799; anchor=``"- PJR-ID の乱数部分は、曖昧文字（`I` / `L` / `O` / `U`）を除いた英大文字+数字の 32 文字セットによる 4 桁のランダム値である。例: `PJR-4B7K`。"``; cause=document\]: `「PJR-ID の採番」の3項目がすべて「である」体で、ガイド全体の文体と異なる。「です・ます」体に直す。`
- F021 \[minor/vp-ops-operability; line=795; anchor=``"PR 承認が必要な決定範囲（憲章の PO 留保事項）、branch 保護 / CODEOWNERS 方針の詳細は、当該プロジェクトの登録項目（例: `pjr-0126-pr-based-po-approval`）で定義します。schedule 上の計画済みタスクによる通常の成果物更新や日常の agent コミットは、PR 承認の対象外です。"``; cause=document\]: ``PR 承認が要る決定範囲と branch 保護の方針の例に、prj-0001 固有の個票 `pjr-0126-pr-based-po-approval` を挙げているが、配布先の利用者は読めない。配布物の `specdojo:git-branching-standard` と `specdojo:branch-workflow-guide` を参照先にし、プロジェクト側で定める項目を示す。``
- F022 \[major/vp-qe-config-validity; line=227; anchor=``"- 担当や期限が未定のまま登録する場合は、空欄ではなく _TODO_ のままにしておき、決まり次第 `register update` で埋めます。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
