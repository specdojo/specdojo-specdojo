---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-rd7w-20261217t034005z-6ef15059
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-RD7W
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/routine-operation-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-RD7W

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: routine運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 定期実行の設定と運用の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/routine-operation-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-RD7W/20261217T034005Z-6ef15059/result.md`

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

- F001 \[major/vp-arc-cross-document-consistency; line=225; anchor=``"routine 自身が Git に残すのは、結果が `failure` かつ関連 job run ID が空の実行だけです。`<execution-path>/routines/failures/<routine-id>/<UTC>-<乱数>.json` に履歴と同じ項目と `run_id`（ファイル名と同じ）を書き、理由を伏せ字処理したうえで、そのファイルだけを commit します。job run があればその記録を診断に使います。成功・skip・無変更の履歴は端末側にだけ保存し、dashboard も同じ状態・履歴を参照します。lock は文書ツリー外にあり、`.gitignore` の追加設定は不要です。"``; cause=document\]: ``「routine 自身が Git に残すのは…そのファイルだけを commit します」とありますが、`specdojo:command-reference` の `routine` は失敗記録を「手元の診断として保存し、commit しません」とし、`src/routine/failure.ts` も commit しません。Git に残ると誤解されるため、手元だけに残ると改める必要があります。``
- F002 \[major/vp-arc-cross-document-consistency; line=189; anchor=``"`rtn-grade-deliverable-recheck` は毎日1時、`rtn-grade-recheck` は毎日5時に実行し、いずれも `missed_run: skip` とします。ただし prj-0001 では、これらを含む routine 定義をすべて `enabled: false` にしています（2026-11-28 に agent の利用上限が近いため一時的に止めた旨が定義に残っています）。以下の時刻は有効にしたときの発火時刻です。`rtn-dashboard-refresh` は `action.kind: specdojo` で毎時 `build --only dashboard` を直接起動します（exec の実行ロックを取らないため、grade や register の実行中でも並行して動きます）。`rtn-exec-watch-scan` も同じ形で 30 分ごとに `orchestrator watch-scan` を起動し、止まったものを見張りの記録と朝報告に残し、exec-defaults の `watch.remedies` で選んだ手当てだけを打ちます（[[specdojo:register-operation-guide|登録簿運用ガイド]] の「止まった実行を見張る」「止まった実行に手当てを打つ」）。`watch.diagnosis.by` を設定した場合は、判断が要る止まりの診断案も朝報告へ載せます（[[specdojo:exec-config-guide|exec設定ガイド]] の「判断が要る止まりの診断」）。診断の失敗・時間切れ・回数上限でも routine は成功として終え、次の見張りへ進みます。見張りを `orchestrator watch-pause` で止めている間は、記録も手当てもせず skip として記録します。devcontainer の cron は毎時 `routine run --due` を呼びますが、各 routine の発火時刻は routine 側の cron で決まります。コンテナ停止中の実行枠を日中へ持ち越さず、対話的な register 実行との競合を避けます。"``; cause=document\]: ``「routine 定義をすべて `enabled: false` にしています」とありますが、`docs/ja/projects/prj-0001/routines/` の `rtn-dashboard-refresh`・`rtn-exec-watch-scan`・`rtn-nightly-integration-tests`・`rtn-trace-stale-report` は `enabled: true` です。grade の 2 routine の停止理由も、定義では「評価者を決めるまで止める（2026-11-21）」で、本文の理由と違います。``
- F003 \[major/vp-arc-cross-document-consistency; line=287; anchor=`"0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --project prj-0001 --due >> logs/routine-exec-cycle.log 2>&1"`; cause=document\]: ``「現在のテンプレート」の cron 行は `/usr/local/bin/node dist/specdojo.js routine run —project prj-0001 —due` ですが、実際の `.devcontainer/specdojo-routine.cron` は `node_modules/.bin/specdojo routine run —due` です。実行ファイルと `—project` の有無が食い違い、project ID の変更手順の説明も実態と合いません。``
- F004 \[minor/vp-arc-cross-document-consistency; line=179; anchor=``"`rtn-trace-stale-report` は同じ形で毎朝 6 時に `trace stale --report` を起動し、根拠（`evidence_refs`）が変わった文書の一覧を `<execution_path>/reports/trace-stale/` の朝報告に書きます。5 時の `rtn-grade-recheck` の後に置き、夜の grade の `pass` で更新した記録を反映します。定義は `enabled: false` で置いてあり、有効にするかは人が決めます。"``; cause=document\]: `` `rtn-trace-stale-report` を「`enabled: false` で置いてあり」としていますが、prj-0001 の `rtn-trace-stale-report.yaml` は 2026-12-05 に有効化され、`enabled: true` です。 ``
- F005 \[minor/vp-arc-cross-document-consistency; line=185; anchor=``"Kata と成果物の定期評価は、SpecDojo 本体リポジトリ内で executor の単段により実行します。GradeSubmission は LLM の reporter を通さず、`grade apply` が executor の marker から機械的に生成します。executor は判定根拠と finding を日本語で書き、その文が正本になります。正本の grade result を保存した後、旧結果から再掲された英語の正本など英語 finding が1件以上ある場合だけ `gemma26-translator` が日本語へ翻訳し、表示用の `message_ja` を更新します。0件なら翻訳の段を流しません。モデルには英語文だけの配列を渡し、件数、各訳文の仮名、元の文と訳文のインラインコードの多重集合の一致をコードで検証します。元にないインラインコードが増えた項目も不合格とし、不合格項目だけを1件ずつ1回再翻訳します。それでも不合格なら正本の英語を表示に使います。翻訳は判定値を変えません。`job-grade-kata` と `job-grade-deliverable` は `grade run` を起動し、条件付きの後続段は持ちません。`job-grade-kata` は `--reference-per-kind` で各文書を同じ種別の `prj-overview` 文書と比較します。`grade run` は翻訳の段を持たないため、上記の英語 finding の翻訳は定期 Job では流れません。変更済み・未評価・段未完了・旧 rubric を横断的に再評価する `rtn-grade-recheck` は `kind: all`、`changed_only: true`、`ungraded: true`、`incomplete: true`、`rubric_outdated: true`、`limit: 15` を入力します。"``; cause=document\]: `` `rtn-grade-recheck` の入力として挙げた項目に、実際の定義にある `dependency_changed`・`rulebook_changed`・`unreviewed` がありません。直後の成果物側の選択条件の説明も同じ 3 条件が抜けています。 ``
- F006 \[major/vp-arc-conciseness; line=185; anchor=``"Kata と成果物の定期評価は、SpecDojo 本体リポジトリ内で executor の単段により実行します。GradeSubmission は LLM の reporter を通さず、`grade apply` が executor の marker から機械的に生成します。executor は判定根拠と finding を日本語で書き、その文が正本になります。正本の grade result を保存した後、旧結果から再掲された英語の正本など英語 finding が1件以上ある場合だけ `gemma26-translator` が日本語へ翻訳し、表示用の `message_ja` を更新します。0件なら翻訳の段を流しません。モデルには英語文だけの配列を渡し、件数、各訳文の仮名、元の文と訳文のインラインコードの多重集合の一致をコードで検証します。元にないインラインコードが増えた項目も不合格とし、不合格項目だけを1件ずつ1回再翻訳します。それでも不合格なら正本の英語を表示に使います。翻訳は判定値を変えません。`job-grade-kata` と `job-grade-deliverable` は `grade run` を起動し、条件付きの後続段は持ちません。`job-grade-kata` は `--reference-per-kind` で各文書を同じ種別の `prj-overview` 文書と比較します。`grade run` は翻訳の段を持たないため、上記の英語 finding の翻訳は定期 Job では流れません。変更済み・未評価・段未完了・旧 rubric を横断的に再評価する `rtn-grade-recheck` は `kind: all`、`changed_only: true`、`ungraded: true`、`incomplete: true`、`rubric_outdated: true`、`limit: 15` を入力します。"``; cause=document\]: ``「grade の単段評価」の章は、翻訳の検証手順、`source_hashes`、`rubric_outdated`、終了コード、再試行上限など `specdojo:command-reference` の `grade` にある説明を大量に再掲しています。定期実行に固有の時刻・入力・件数上限だけを残し、ほかは参照に置き換えられます。``
- F007 \[minor/vp-arc-conciseness; line=32; anchor=``"`routine` は `rtn-*.yaml` の定義に基づき、Schedule の依存グラフとは独立にタスクを定期実行します。CLI は常駐しません。外部スケジューラ（cron / CI の scheduled workflow）から `routine run --due` を冪等に呼び出す前提です。"``; cause=document\]: ``「`rtn-*.yaml` の定義に基づき、Schedule の依存グラフとは独立に定期実行」は冒頭の段落の言い直しで、「実行経路への委譲」の章の冒頭もトリガー層の説明を繰り返しています。冒頭の 1 か所にまとめられます。``
- F008 \[minor/vp-arc-conciseness; line=11; anchor=``"`grade run` は選んだ文書を単段の pipeline で通しで評価し、定期実行は `job-grade-kata` / `job-grade-deliverable` を routine から起動して行います。`grade list` / `plan` / `apply` / `validate` / `result` などの部品も個別に使えます。成果物の grade には project の `catalog_path` が必要です。1 文書の最小手順は [CLI コマンドリファレンス](../references/command-reference.md#81-npm-package-で-1-文書を評価する)を参照してください。"``; cause=document\]: ``導入部の `grade run` と `job-grade-*` の説明は、直前の段落と「grade の単段評価」の章の内容と重なります。導入からは章への参照だけにできます。``
- F009 \[minor/vp-arc-single-responsibility; line=183; anchor=`"### 1.4. grade の単段評価"`; cause=document\]: ``grade の定期評価（評価条件、翻訳、旧 rubric の解消、pipeline state）は routine 一般の使い方と独立に参照・更新でき、読者も SpecDojo 本体の保守者に偏ります。境界候補は「grade 定期評価の運用」の別 guide への切り出しで、その場合は本書と `command-reference` の関連ガイドからの参照追加が必要です。``
- F010 \[minor/vp-dev-implementation-readiness; line=34; anchor=``"定義は `.specdojo/specdojo.config.json` の `routines_path` 配下に `rtn-<slug>.yaml` として置き、`id` はファイル名と一致させます。"``; cause=document\]: `` `interval` と `trigger` はどちらか一方だけを指定すること、`policy.missed_run` の省略時は `latest` 相当であること、`inputs` の値は文字列に限ることが定義の章にまとまっていません。実装では、両方の指定や文字列以外の入力は検証エラーになります。必須・任意・既定値の表が必要です。 ``
- F011 \[major/vp-qe-done-criteria; line=225; anchor=``"routine 自身が Git に残すのは、結果が `failure` かつ関連 job run ID が空の実行だけです。`<execution-path>/routines/failures/<routine-id>/<UTC>-<乱数>.json` に履歴と同じ項目と `run_id`（ファイル名と同じ）を書き、理由を伏せ字処理したうえで、そのファイルだけを commit します。job run があればその記録を診断に使います。成功・skip・無変更の履歴は端末側にだけ保存し、dashboard も同じ状態・履歴を参照します。lock は文書ツリー外にあり、`.gitignore` の追加設定は不要です。"``; cause=document\]: `完了条件 DC-002（今の実装・ほかの正本と食い違わないこと）を満たしていません。失敗記録の commit、routine の有効状態、cron の起動コマンドが現行の実装・設定と相反しています。`
- F012 \[minor/vp-qe-done-criteria; line=157; anchor=`"### 1.3. exec を経由しない specdojo action"`; cause=document\]: ``完了条件 DC-001（記述標準に沿うこと）を満たしていません。`guide-authoring-standard` は章番号を連番と定めていますが、1.3. が 2 つあります。``
- F013 \[major/vp-qe-omissions-consistency; line=159; anchor=``"agent を呼ばず、読み取りと派生生成だけを行うコマンド（`build --only dashboard` など）。`dashboard build` は互換の入口として残っていますが、新しい routine には `build --only dashboard` を使います。は、`action.kind: specdojo` で specdojo のサブコマンドを直接起動できます。`exec run` を経由しないため実行ロックを取らず、grade や register の実行中でも skip されません。`args` には `exec` と `--project` を含められず、`--project` は routine が付与します。"``; cause=document\]: ``冒頭の文が「…など）。`dashboard build` は互換の入口として…使います。は、`action.kind: specdojo` で」と途中に別の文が挟まって壊れており、`kind: specdojo` を使える条件を示す主文が成立していません。互換の補足を主文の後へ移す必要があります。``
- F014 \[minor/vp-qe-omissions-consistency; line=157; anchor=`"### 1.3. exec を経由しない specdojo action"`; cause=document\]: `「複数 action の順次実行」と「exec を経由しない specdojo action」がどちらも 1.3. で、章番号が重複しています。後者を 1.4.、grade の章を 1.5. に振り直す必要があります。`
- F015 \[minor/vp-qe-omissions-consistency; line=274; anchor=``"`routine-state.json` の `last_result` は、実行開始時に `running` が記録され、実行完了時に `success`、`partial`、`failure`、`skipped` のいずれかへ更新されます。実行中は前回の結果や理由を残さず、`routine list` の最終実行の欄には `(running)` と表示されます（例: `2026-10-15T21:00:03Z (running)`）。実行プロセスの異常終了などにより `running` の表示が残った場合でも、次回の due 判定は `last_run` の時刻（cron の場合は `last_scheduled_for`）に基づいて判定されるため、次回の実行機会には影響しません。`partial` は完了分の統合と失敗分の再試行待ちが混在する状態であり、`routine list` では `(partial)` と表示されます。`skipped` は project busy または Job precondition の skip を表し、failure 件数や終了コードへ加算されません。内訳は `routine-state.json` の `last_skip_reason` に残ります。`routine list` では最終実行時刻の後ろに `(skipped)` と表示されます。"``; cause=document\]: `` `skipped` を「project busy または Job precondition の skip」に限っていますが、実装の `last_skip_reason` には `lease` もあり、直前の段落の `skip_reason`（`busy` / `precondition` / `lease`）とも合いません。 ``
- F016 \[minor/vp-qe-omissions-consistency; line=321; anchor=`"次の2種類を区別します。"`; cause=document\]: `「次の2種類を区別します」と書いていますが、直後の表には 4 種類が並んでいます。`
- F017 \[minor/vp-qe-omissions-consistency; line=265; anchor=``"各 action は委譲先へ `--if-busy skip` を渡します。同じ project の `exec run` または `exec resume` が動作中なら待機せず、次のように記録して終了します。単一の routine 実行内では再試行せず、次の `routine run --due` に委ねます。"``; cause=document\]: ``「各 action は委譲先へ `—if-busy skip` を渡します」とありますが、実装が渡すのは `kind: job` だけで、`kind: specdojo` には渡しません。対象を job action に限る必要があります。``
- F018 \[major/vp-ux-readability; line=159; anchor=``"agent を呼ばず、読み取りと派生生成だけを行うコマンド（`build --only dashboard` など）。`dashboard build` は互換の入口として残っていますが、新しい routine には `build --only dashboard` を使います。は、`action.kind: specdojo` で specdojo のサブコマンドを直接起動できます。`exec run` を経由しないため実行ロックを取らず、grade や register の実行中でも skip されません。`args` には `exec` と `--project` を含められず、`--project` は routine が付与します。"``; cause=document\]: `` `kind: specdojo` をどのコマンドに使えるかという主要な判断点の文が途中で分断され、初見の読者が主語と述語の対応を読み取れません。 ``
- F019 \[minor/vp-ux-readability; line=189; anchor=``"`rtn-grade-deliverable-recheck` は毎日1時、`rtn-grade-recheck` は毎日5時に実行し、いずれも `missed_run: skip` とします。ただし prj-0001 では、これらを含む routine 定義をすべて `enabled: false` にしています（2026-11-28 に agent の利用上限が近いため一時的に止めた旨が定義に残っています）。以下の時刻は有効にしたときの発火時刻です。`rtn-dashboard-refresh` は `action.kind: specdojo` で毎時 `build --only dashboard` を直接起動します（exec の実行ロックを取らないため、grade や register の実行中でも並行して動きます）。`rtn-exec-watch-scan` も同じ形で 30 分ごとに `orchestrator watch-scan` を起動し、止まったものを見張りの記録と朝報告に残し、exec-defaults の `watch.remedies` で選んだ手当てだけを打ちます（[[specdojo:register-operation-guide|登録簿運用ガイド]] の「止まった実行を見張る」「止まった実行に手当てを打つ」）。`watch.diagnosis.by` を設定した場合は、判断が要る止まりの診断案も朝報告へ載せます（[[specdojo:exec-config-guide|exec設定ガイド]] の「判断が要る止まりの診断」）。診断の失敗・時間切れ・回数上限でも routine は成功として終え、次の見張りへ進みます。見張りを `orchestrator watch-pause` で止めている間は、記録も手当てもせず skip として記録します。devcontainer の cron は毎時 `routine run --due` を呼びますが、各 routine の発火時刻は routine 側の cron で決まります。コンテナ停止中の実行枠を日中へ持ち越さず、対話的な register 実行との競合を避けます。"``; cause=document\]: `grade の発火時刻、prj-0001 の停止状況、dashboard 更新、見張り、診断、見張りの停止、cron の仕組みを 1 段落に詰めており、必要な情報を拾えません。routine ごとの表か箇条書きに分ける必要があります。`
- F020 \[minor/vp-ux-user-flow; line=175; anchor=``"Job Definition を持たないため、job run と evidence は作られません。成功時の実行履歴は端末側の `routine-runs.jsonl` にだけ残ります。失敗時の保存先は次節の規則に従います。agent を呼ぶ処理や成果物を変更する処理には使わず、`kind: job` を使います。"``; cause=document\]: `「失敗時の保存先は次節の規則に従います」とありますが、次節は「根拠が変わった文書の朝報告」で、規則は「due判定と実行」の章にあります。章タイトルで参照する必要があります。`
- F021 \[minor/vp-ux-user-flow; line=181; anchor=``"朝報告の「根拠が変わった文書」に出た文書は、変わった根拠と commit を見て、直すなら edit と grade で、直さなくてよいなら `trace confirm <path> --reason <text> --by <name>` で記録を更新します。手順の詳細は [[specdojo:command-reference|コマンドリファレンス]] の「trace touched」を参照します。"``; cause=document\]: `` `trace confirm` の手順の参照先を「trace touched」としていますが、`trace confirm` のオプションと baseline の説明は `command-reference` の「trace stale / trace confirm」にあります。 ``
- F022 \[minor/vp-ops-operability; line=278; anchor=``"このリポジトリのdevcontainerでは、`.devcontainer/specdojo-routine.cron`をcron設定のテンプレートとして管理します。コンテナ起動時に`.devcontainer/post-start.sh`がワークスペースの絶対パスを埋め込み、`/etc/cron.d/specdojo-routine`へ登録してcronを起動します。これはユーザーcrontabではないため、`crontab -l`には表示されません。"``; cause=document\]: ``「このリポジトリのdevcontainer」の `specdojo-routine.cron` と `post-start.sh` は、本書を置く specdojo-cli にはなく、プロジェクトリポジトリ側の `.devcontainer/` にあります。どのリポジトリの設定かを明記しないと、読者が対象ファイルを見つけられません。``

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
