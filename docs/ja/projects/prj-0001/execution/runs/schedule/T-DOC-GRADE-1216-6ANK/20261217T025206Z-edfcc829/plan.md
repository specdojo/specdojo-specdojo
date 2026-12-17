---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-6ank-20261217t025206z-edfcc829
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-6ANK
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-operation-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-6ANK

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: exec運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: タスクの実行・再開・失敗への対処の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/exec-operation-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-6ANK/20261217T025206Z-edfcc829/result.md`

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

- F001 \[minor/vp-arc-cross-document-consistency; line=827; anchor=`"- 指定した doc id が成果物カタログ（成果物の場合）または文書索引（kata の場合）で解決できない場合もエラーになります。"`; cause=document\]: ``本書は「指定した doc id が成果物カタログで解決できない場合もエラー」とするが、specdojo:command-reference の `—approach` の説明は、既存文書を文書索引と frontmatter から、新規文書を `—target-path` と `—target-rulebook` から解決できるとしており、`src/register/deliverable-target.ts` もそのとおり受け付ける。カタログなしで解決できる条件を本書に反映するか、command-reference への参照に置き換える。``
- F002 \[minor/vp-arc-cross-document-consistency; line=94; anchor=``"register・schedule の worktree 統合は、merge 対象と重ならない root の変更を commit に含めず、stage 済み・未 stage の内容を保持します。run と並べて grade を流し、結果と criteria も記録する場合は `grade run --commit` を指定します。作業ツリーに grade の結果を書きたくない場合は `grade run --worktree`（または `run.grade_execution: worktree`）で、専用の worktree で評価して最後に 1 回で取り込みます。夜の列で複数の文書を評価するときは、文書ごとに段を並べず、`--path` を繰り返した 1 回の `grade run --worktree` にします。評価の実行中は統合を待たせず、反映と commit の区間だけ登録簿の記帳・統合と同じ lifecycle の枠を取ります。同じサイドカーの更新が重なる場合は、上記の照合が必要です。詳しくは [[specdojo:command-reference|コマンドリファレンス]] の「grade」を参照してください。"``; cause=document\]: `本書は統合時に merge 対象と重ならない root の stage 済み変更を保持して続行するとするが、specdojo:schedule-operation-guide の「auto実行中の注意点」の表は「root index に stage 済み変更がある場合は merge 前に停止する」とし、相反する。実装は重ならない変更を退避して続行するため、Schedule実行運用ガイド側を直し、どちらか一方を正本として参照する。`
- F003 \[minor/vp-arc-conciseness; line=517; anchor=``"executor と reporter が成功した後の commit・merge・worktree 撤去で止まった場合、`exec resume --task <task-id>` は agent を起動せず、`pipeline-state.json` の `integrate` 段から統合だけを再開します。前回の merge が完了している場合は exec branch を再 merge せず、runner が残した lifecycle 差分を確認したうえで worktree 撤去と `exec complete` だけを行います。通常実行の成功時は `integrate.status=succeeded`、失敗時は `failed` と block event の `pipeline_state_ref` が残ります。"``; cause=document\]: `統合段だけを再開すると agent を起動せず、merge 済みなら再 merge しないという説明が、「blockedタスクの復帰」の表と本文、「executor / reporter pipelineの実行と復旧」の失敗表と本文、「register実行の再開」の表と本文で繰り返されている。再開段の動作を1か所にまとめ、ほかは参照にできる。`
- F004 \[minor/vp-arc-conciseness; line=419; anchor=``"完了判定を取り消して Schedule の進捗として再度記録する場合は、先に `reopen` して `todo` に戻し、その後 `claim`、`run`、`complete` を明示的に行います。`complete` が正しく、追加作業だけが必要な場合は元の task を `reopen` せず、新しい task として計画します。"``; cause=document\]: ``「完了済みタスクの再実行」の、完了判定を取り消すなら `reopen` してから実行し、追加作業だけなら新しい task にするという説明は、直前の「完了済みタスクをtodoに戻す」の冒頭とコマンド例の言い直しである。この節は軽量実行の説明だけを残し、`reopen` は前節への参照にできる。``
- F005 \[minor/vp-arc-conciseness; line=844; anchor=`"specdojo register add \\"`; cause=document\]: ``「実行手順の流れ」の `register add` の例は、「個票の起票と approach・target の指定」の例と `—difficulty` の有無以外は同じである。起票の例はどちらか一方に残し、他方は参照にできる。``
- F006 \[minor/vp-arc-single-responsibility; line=728; anchor=`"## 4. register の todo から approach で成果物・kata を作る・直す手順"`; cause=document\]: `「register の todo から approach で成果物・kata を作る・直す手順」は、起票、approach の選択、文脈の記入から確定までを扱う成果物作成者向けの手順で、実行の監視・復旧という本書の中心と独立して参照・更新できる。この章全体を境界候補として独立した guide へ分け、本書には経路選択からの参照だけを残すことを検討する。分割時は本書の「この文書で分かること」と、この章を参照するガイドの更新が要る。`
- F007 \[minor/vp-dev-implementation-readiness; line=654; anchor=``"| 準備段の記録がなく executor が `pending` / `failed`   | 再開せず、通常の再実行を促す（古い run へは遡らない）        |"``; cause=document\]: ``再開条件の表は executor が `failed` で再開できない場合を「準備段の記録がなく」に限っているが、`src/exec/register-resume.ts` は準備段が `succeeded` と記録されていても executor が `failed` なら再開を拒否し、通常の再実行を促す（未完了の申告がある場合を除く）。準備段の記録の有無によらない条件として書き直す。``
- F008 \[major/vp-qe-done-criteria; line=815; anchor=`"| kata の種別 | approach               | 対象となる文書                                                    |"`; cause=document\]: `完了条件 DC-003（目的の作業を本文と参照先だけで終えられること）を満たさない。章題は kata を「作る」手順を掲げるが、新規作成用の approach が本文になく、読み手は新しい kata を作る個票を起票できない。DC-001・DC-002・DC-004 にも未充足が残る。`
- F009 \[major/vp-qe-omissions-consistency; line=815; anchor=`"| kata の種別 | approach               | 対象となる文書                                                    |"`; cause=document\]: ``章題と導入は kata を「作る・直す」手順とするが、approach の表には `*-maintenance` しかなく、新規作成用の `rulebook-authoring`・`recipe-authoring`・`sample-authoring`・`template-authoring` と手本を渡す `—source` が載っていない。直後の節は索引で解決できない kata をエラーとするため、register では新しい kata を作れないと誤読される。authoring の行と、対象が未作成でもよい条件を加える。``
- F010 \[minor/vp-qe-omissions-consistency; line=539; anchor=``"| todo / issue | `complete` / `complete-with-findings`       | `done` へ close                      |"``; cause=document\]: ``post-review の遷移表は todo / issue の verdict が `complete` / `complete-with-findings` なら `done` とするが、`src/exec/run/register-post-review.ts` は個票の「作業内容」の表が実績に合わない場合、verdict が完了でも `waiting` にする。この条件が表にも本文にもない。``
- F011 \[minor/vp-qe-omissions-consistency; line=64; anchor=`"#### 反復可能なJob"`; cause=document\]: ``見出し「反復可能なJob」に番号がなく、`####` の連番規則に反している。`1.2.1.` を付ける。``
- F012 \[minor/vp-qe-omissions-consistency; line=15; anchor=`"**次に読む文書**"`; cause=document\]: `「次に読む文書」に6件が並んでおり、specdojo:guide-authoring-standard の「導入ブロック」が定める直接の後続文書2〜3件を超えている。直接の後続だけに絞る。`
- F013 \[minor/vp-ux-readability; line=611; anchor=``"どの段から再開する場合も、runner は親検証または agent の起動より前に、統合先ブランチの最新を exec branch と worktree へ merge commit で取り込みます。登録簿の専用ブランチ（`register_sync`）を有効にした project では、その前に専用ブランチを統合先へ取り込みます。waiting の間に専用ブランチへ入った個票の記録も exec branch に届くため、executor は最新の個票を編集し、統合の段の個票の公開も最新の個票を基準に 3 方向で合わせます。取り込めない場合は、状態を変えずに再開を拒否します。複数リポジトリの project では、宣言順に各プロダクトの統合先（`integration_branch`、未指定なら現在のブランチ）を取り込み、最後にプロジェクトの統合先を取り込みます。`pipeline-state.json` の `integrate.repos` で統合済み（`merged` / `unchanged`）のプロダクトは取り込まず、exec branch に merge commit を作りません。worktree に残る executor の未コミット成果は、未追跡ファイルを含めて一時退避し、取り込み後に index を復元せず戻します。同じファイルでも hunk が競合しなければ統合先と executor の変更を両方保持して再開します。再開する run の実行の記録（run のディレクトリと plan・result）に未コミットの変更があれば、退避の対象から外し、取り込みの後にそのまま戻します。個票の未コミットの変更は、状態の欄を統合先に揃えたうえで取り込み後の個票と 3 方向で合わせ、本文が重なって合わせられない場合はその個票を示して再開を拒否します。取り込みで新しい commit が入った場合は、記録済みの親検証が成功していても検証し直します。これにより、wait の後に統合先で直した不具合や、人が統合先へ適用した保護対象設定が再開時の executor／親検証へ反映されます。`integrate` 段の再開で親検証が失敗した場合は、統合せずに `waiting` へ戻します。commit 済み変更の競合、または退避した成果を戻す際の競合が起きた場合は、同期用の merge commit を巻き戻して元の worktree へ executor の成果を戻し、register の状態を変えずに再開を拒否して理由を表示します。merge 済みで worktree の撤去だけが残っている統合再開では取り込みを行いません。"``; cause=document\]: `再開前に統合先を取り込む処理の段落が、取り込みの順序、専用ブランチ、複数リポジトリ、未コミット成果の退避、個票の3方向の合わせ、親検証のやり直し、競合時の巻き戻しを1段落で述べており、再開が拒否される条件を見つけにくい。処理の順序は番号付きリスト、拒否条件は箇条書きか表に分ける。`
- F014 \[minor/vp-ux-readability; line=262; anchor=``"比較記録は`execution_path/exec/trials/<項目 ID>/<comparison-id>/comparison.json`へ集約し、executorとreporterの組ごとの記録をその直下の`<trial-id>/`へ置きます。`<comparison-id>`は run ID と同じ`<UTC>-<乱数>`の形（例: `20261206T120332Z-314db765`）で、`--comparison`で指定するときもこの形にします。PJR-4N8Z より前の`exec/trials/<comparison-id>/trials/<trial-id>/`の記録も、`status`などで読めます。新しい置き場へは、記録の移行の入口`node node_modules/specdojo/dist/migrations/migrate-records.js --project <project-id>`の`trial-records`段（`migrate-trial-records.js`）で移します（手順は[[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]の「既存記録の移行」）。`--dry-run`で移す先を確かめ、本番は`git mv`で移して stage まで行い、commit はしません。移した記録は旧 ID を`legacy_comparison_id`に残し、`--comparison`に旧 ID を渡しても引けます。planと実際のpromptのSHA-256、base commitと互換性確認、agent別の所要時間、終了コード、変更ファイル、検証結果、executor構造化出力を記録します。所要時間はexecutor、親検証、trial全体を分け、親検証の実行時間がagent比較へ混入しないようにします。検証件数もexecutor報告と親runner実行を分け、executorの`passed` / `failed` / `not_run` / `requires_human`と報告総数を保存します。適用外の検査は `not_applicable` と理由を検証結果へ記録し、`not_run` は適用される検査を実行しなかった場合に使います。`requires_human` は sandbox 外で人が行う確認、報告件数の不足は未報告として比較できます。reporterについては構造化出力の成否、形式試行回数、形式再試行回数、結果、失敗理由に加え、失敗分類（`evidence_blocked` / `invalid_output` / `invocation_failure` / `rate_limit`）を記録します。判断の質、文章の質、範囲の遵守は機械指標と混ぜず、`exec trial rate`で1〜5と注記を記録します。"``; cause=document\]: `trial の比較記録の段落が、置き場、ID の形、旧記録の移行手順、記録項目、検証件数の区分、reporter の失敗分類、採点を続けて述べており、読み手が必要な項目を拾えない。置き場と移行、記録項目の表、採点に分ける。`
- F015 \[minor/vp-ux-user-flow; line=88; anchor=``"`exec run --register ... --register-commit` は、各IDのcommit後にhookによる整形差分を同じcommitへ収束させ、対象差分が残っていないことを検証します。登録簿・派生ビュー・当該plan/resultはrunner管理パスとして扱い、その他の実行前からある利用者変更はcommitしません。過去の未commit plan/resultを検出した場合は、現在のIDへ混ぜず警告します。"``; cause=document\]: ``「ユースケース別の選び方」の表の後に、`—register-commit` の commit 範囲、checkpoint と stage 済み変更の扱い、grade サイドカーの競合、`—track` の限定が続いており、統合で止まった読者が目次からこれらに到達できない。commit・統合時の作業ツリーの扱いとして別の小見出しに分ける。``
- F016 \[minor/vp-ux-user-flow; line=550; anchor=``"複数の register 項目を worktree で並列実行するときは、`--executor-by` に `PJR-ID=nickname` をカンマ区切りで渡すと、項目ごとに executor を固定できます。従来の `--executor-by <nickname>` は引き続き全項目への共通指定です。項目別指定は起動対象をすべて指定する必要があり、起動対象外の ID や指定漏れがあると、状態遷移や worktree 作成の前にエラーになります。`--dry-run` では各項目について解決した executor とコマンドを確認できます。"``; cause=document\]: `「register実行の再開」の冒頭に、新規の並列実行で項目別に executor を指定する方法と provider の枠の説明があり、再開の説明がその後になる。並列実行の指定はロックと並列の節へ移す。`
- F017 \[major/vp-qe-config-validity; line=808; anchor=``"`draft`・`fully-guided`・`recipe-guided` の edit plan は、カタログの `evidence_refs` を「実装エビデンスと未作成の依存」節へ展開します。列挙された実装は読み取り専用で、変更許可範囲と commit 対象には入りません。`evidence_refs` がない場合やカタログなしの場合も、それだけでは停止しません。未作成の `depends_on` はインラインコードと「未作成」で示し、内容を推測せず _TODO_ / _ASSUMPTION_ と次のアクションを残して進めます。資料が食い違うときの根拠の使い分けは [[specdojo:ryu-guide|流（進め方）ガイド]] を参照してください。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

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
