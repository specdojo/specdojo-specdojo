---
specdojo:
  id: prj-0001:xrp-t-doc-grade-1216-zqkf-20261217t050801z-8c6309ef
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-ZQKF
  name: "レビューと採点"
  mode: review
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/routine-operation-guide.md
---

# Review Plan: T-DOC-GRADE-1216-ZQKF

## 1. このフェーズで行うこと

直した文書を変更せず、採点の記録の更新と、対象文書の done_criteria の確かめを行う。 前の段の result の申し送りを読み、直した箇所が実装・正本と合うこと、決まりの意味を変えていないこと、 判断に要る情報を落としていないことを、直す前の版と比べて確かめる。 直し残した指摘は「判断が要る」「誤検出」「直し漏れ」に分けて review result に書く。

## 2. 対象成果物

- `name`: routine運用ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: 定期実行の設定と運用の手順を示す
- `path`: `cli:docs/ja/specdojo/guides/routine-operation-guide.md`
- `rulebook`: `_MISSING_`（`_MISSING_` は `undecided`、`not-needed`、または未整備）
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-ZQKF/20261217T050801Z-8c6309ef/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `cli:docs/ja/specdojo/guides/routine-operation-guide.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.routine-operation-guide.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 3 回試して失敗した（最後の run id: `review-prj-0001-T-DOC-GRADE-1216-ZQKF-4ee1f64c63-20261217T050748Z-a3`; cli:docs/ja/specdojo/guides/routine-operation-guide.md: exit 75: grade run remaining: ../specdojo-cli/docs/ja/specdojo/guides/routine-operation-guide.md）。runner はこの review タスクを完了にせず blocked にする
- 鮮度: 最新でない（評価対象の `content_hash` が評価結果の `content_hash` と一致しない）。以下は変更前の内容に対する評価結果であり、現在の内容の評価ではない
- `verdict`: `needs-work`
- `score`: 80
- `graded_at`: 2026-12-17T01:48:51.274Z（`graded_by`: opus-review-executor）
- finding 件数: blocker 0 / major 7 / minor 15 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 2 | 50 |
| `vp-arc-cross-document-consistency` | 1 | 25 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 3 | 75 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 2 | 50 |
| `vp-ux-user-flow` | 3 | 75 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=225]: 「routine 自身が Git に残すのは…そのファイルだけを commit します」とありますが、`specdojo:command-reference` の `routine` は失敗記録を「手元の診断として保存し、commit しません」とし、`src/routine/failure.ts` も commit しません。Git に残ると誤解されるため、手元だけに残ると改める必要があります。
- `F002` [major/`vp-arc-cross-document-consistency`; line=189]: 「routine 定義をすべて `enabled: false` にしています」とありますが、`docs/ja/projects/prj-0001/routines/` の `rtn-dashboard-refresh`・`rtn-exec-watch-scan`・`rtn-nightly-integration-tests`・`rtn-trace-stale-report` は `enabled: true` です。grade の 2 routine の停止理由も、定義では「評価者を決めるまで止める（2026-11-21）」で、本文の理由と違います。
- `F003` [major/`vp-arc-cross-document-consistency`; line=287]: 「現在のテンプレート」の cron 行は `/usr/local/bin/node dist/specdojo.js routine run —project prj-0001 —due` ですが、実際の `.devcontainer/specdojo-routine.cron` は `node_modules/.bin/specdojo routine run —due` です。実行ファイルと `—project` の有無が食い違い、project ID の変更手順の説明も実態と合いません。
- `F004` [minor/`vp-arc-cross-document-consistency`; line=179]: `rtn-trace-stale-report` を「`enabled: false` で置いてあり」としていますが、prj-0001 の `rtn-trace-stale-report.yaml` は 2026-12-05 に有効化され、`enabled: true` です。
- `F005` [minor/`vp-arc-cross-document-consistency`; line=185]: `rtn-grade-recheck` の入力として挙げた項目に、実際の定義にある `dependency_changed`・`rulebook_changed`・`unreviewed` がありません。直後の成果物側の選択条件の説明も同じ 3 条件が抜けています。
- `F006` [major/`vp-arc-conciseness`; line=185]: 「grade の単段評価」の章は、翻訳の検証手順、`source_hashes`、`rubric_outdated`、終了コード、再試行上限など `specdojo:command-reference` の `grade` にある説明を大量に再掲しています。定期実行に固有の時刻・入力・件数上限だけを残し、ほかは参照に置き換えられます。
- `F007` [minor/`vp-arc-conciseness`; line=32]: 「`rtn-*.yaml` の定義に基づき、Schedule の依存グラフとは独立に定期実行」は冒頭の段落の言い直しで、「実行経路への委譲」の章の冒頭もトリガー層の説明を繰り返しています。冒頭の 1 か所にまとめられます。
- `F008` [minor/`vp-arc-conciseness`; line=11]: 導入部の `grade run` と `job-grade-*` の説明は、直前の段落と「grade の単段評価」の章の内容と重なります。導入からは章への参照だけにできます。
- `F009` [minor/`vp-arc-single-responsibility`; line=183]: grade の定期評価（評価条件、翻訳、旧 rubric の解消、pipeline state）は routine 一般の使い方と独立に参照・更新でき、読者も SpecDojo 本体の保守者に偏ります。境界候補は「grade 定期評価の運用」の別 guide への切り出しで、その場合は本書と `command-reference` の関連ガイドからの参照追加が必要です。
- `F010` [minor/`vp-dev-implementation-readiness`; line=34]: `interval` と `trigger` はどちらか一方だけを指定すること、`policy.missed_run` の省略時は `latest` 相当であること、`inputs` の値は文字列に限ることが定義の章にまとまっていません。実装では、両方の指定や文字列以外の入力は検証エラーになります。必須・任意・既定値の表が必要です。
- `F011` [major/`vp-qe-done-criteria`; line=225]: 完了条件 DC-002（今の実装・ほかの正本と食い違わないこと）を満たしていません。失敗記録の commit、routine の有効状態、cron の起動コマンドが現行の実装・設定と相反しています。
- `F012` [minor/`vp-qe-done-criteria`; line=157]: 完了条件 DC-001（記述標準に沿うこと）を満たしていません。`guide-authoring-standard` は章番号を連番と定めていますが、1.3. が 2 つあります。
- `F013` [major/`vp-qe-omissions-consistency`; line=159]: 冒頭の文が「…など）。`dashboard build` は互換の入口として…使います。は、`action.kind: specdojo` で」と途中に別の文が挟まって壊れており、`kind: specdojo` を使える条件を示す主文が成立していません。互換の補足を主文の後へ移す必要があります。
- `F014` [minor/`vp-qe-omissions-consistency`; line=157]: 「複数 action の順次実行」と「exec を経由しない specdojo action」がどちらも 1.3. で、章番号が重複しています。後者を 1.4.、grade の章を 1.5. に振り直す必要があります。
- `F015` [minor/`vp-qe-omissions-consistency`; line=274]: `skipped` を「project busy または Job precondition の skip」に限っていますが、実装の `last_skip_reason` には `lease` もあり、直前の段落の `skip_reason`（`busy` / `precondition` / `lease`）とも合いません。
- `F016` [minor/`vp-qe-omissions-consistency`; line=321]: 「次の2種類を区別します」と書いていますが、直後の表には 4 種類が並んでいます。
- `F017` [minor/`vp-qe-omissions-consistency`; line=265]: 「各 action は委譲先へ `—if-busy skip` を渡します」とありますが、実装が渡すのは `kind: job` だけで、`kind: specdojo` には渡しません。対象を job action に限る必要があります。
- `F018` [major/`vp-ux-readability`; line=159]: `kind: specdojo` をどのコマンドに使えるかという主要な判断点の文が途中で分断され、初見の読者が主語と述語の対応を読み取れません。
- `F019` [minor/`vp-ux-readability`; line=189]: grade の発火時刻、prj-0001 の停止状況、dashboard 更新、見張り、診断、見張りの停止、cron の仕組みを 1 段落に詰めており、必要な情報を拾えません。routine ごとの表か箇条書きに分ける必要があります。
- `F020` [minor/`vp-ux-user-flow`; line=175]: 「失敗時の保存先は次節の規則に従います」とありますが、次節は「根拠が変わった文書の朝報告」で、規則は「due判定と実行」の章にあります。章タイトルで参照する必要があります。
- `F021` [minor/`vp-ux-user-flow`; line=181]: `trace confirm` の手順の参照先を「trace touched」としていますが、`trace confirm` のオプションと baseline の説明は `command-reference` の「trace stale / trace confirm」にあります。
- `F022` [minor/`vp-ops-operability`; line=278]: 「このリポジトリのdevcontainer」の `specdojo-routine.cron` と `post-start.sh` は、本書を置く specdojo-cli にはなく、プロジェクトリポジトリ側の `.devcontainer/` にあります。どのリポジトリの設定かを明記しないと、読者が対象ファイルを見つけられません。

## 4. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | QE | vp-qe-kata-conformance | 種類ごとの記述標準が定める構成・責務・書き方に沿っていること |
| DC-002 | QE | vp-qe-omissions-consistency | 記述が今の実装・schema・ほかの正本と食い違わないこと |
| DC-003 | BA | vp-ux-readability | 読み手が、目的の作業や判断を本文と参照先だけで終えられること |
| DC-004 | ARC | vp-arc-conciseness | 同じ説明を 2 か所に持たず、正本への参照にしていること |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 5. 進め方

fully-guided のタスクは、宣言された文書だけを参照し、rulebook / recipe / sample に沿って既存成果物を磨き込むことを求めた。下書きや調査による新しい値の選定は draft の役割である。磨き込みでは template を読み込まない。rulebook の必須要素・禁止事項、recipe の問い、sample の形式との整合は grade が評価済みである。review はこれらを照合し直さず、評価結果の finding として扱う。

参照ファイル（rulebook frontmatter から解決。`_MISSING_` の項目は未宣言・未整備）:

- rulebook: `_MISSING_`
- recipe: `_MISSING_`
- sample: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_

1. フェーズ説明と完了条件が求めた磨き込みが、対象成果物に行われたかを確認する。
2. 型の欠落（`_MISSING_`）や内容の薄さがある場合は、実行記録にその扱いが残っているかを確認する。型そのものの整備が必要な場合は、改善指示に残す。
3. finding が残っている場合は、このタスクの完了を妨げるかを判断する。rulebook の必須要素の欠落や禁止事項への抵触など、完了条件に直結する finding は完了を妨げる。

確認に用いてよい文書は、宣言された文書だけに限る。具体的には、評価結果、対象成果物、本セクションの参照ファイル、`depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief`、実行記録である。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書や外部の情報を独自に探索・参照しない。

本タスクの実行に必要な fully-guided の確認方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や edit への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

## 6. 完了手順

1. 共通規約の `review の判断手順` に従い、評価結果の鮮度を確認してから完了可否を判断する。
2. result の各セクションを埋める。`評価結果の確認` には鮮度確認のコマンドと出力、grade の `verdict` / `score` / finding 件数を書く。`判断根拠` には照合した内容を、`未充足事項・改善指示` には未充足事項と改善指示を書く。`approach に応じた確認` には前章で確認した内容を、`decision` には `verdict` を書く。review result の記入はタスク完了に必須であり、未記入のまま終了しない（詳細は共通規約を参照）。
3. 文書の参照は `[[id]]` 形式（Obsidian wikilink）で記載する。行番号アンカー（`#L12-L18` など）や絶対パスは使わない。位置の補足が必要な場合は本文で述べる。
4. verdict が `complete` 以外でも、review result を記録できた場合は正常終了する（終了コード 0）。

## 7. 異常終了の条件

- 対象ファイル不明・依存未解決・result 更新不能など、review 自体を完了できない場合は異常終了する（終了コード 1）。評価結果が最新でない・評価不能であることは異常終了の理由にせず、verdict として記録する。
- 標準エラー出力に理由を出力する（例: `review-blocked: <reason>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f` `docs/ja/projects/prj-0001/execution/conventions/bfde9fdb1289f54e49e87764711c0be0c84107e870377e813fe04e958a21553f.txt`
