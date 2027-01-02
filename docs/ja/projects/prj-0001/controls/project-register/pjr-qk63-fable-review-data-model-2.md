---
specdojo:
  id: prj-0001:pjr-qk63-fable-review-data-model-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-02T02:30:10Z"
  completed_at: "2027-01-02T03:11:52Z"
  conclusion: 22 文書のうち 17 が合格、5 が直せば合格。指摘 18 件と決めること 5 件をまとめた
  derived_from:
    - PJR-2F91
  read_only: true
---

# PJR-QK63 概念モデルとデータ項目の定義の 22 文書を Fable でレビューする

## 1. 概要

22 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: ccd-project-planning・ccd-sharing・ccd-task-execution・cdsd-planning・cdsd-execution・cdsd-sharing と、`bdd-*.yaml` の 16 文書（specdojo-cli の docs/ja/product/010-business-specs/020-data-model/）
- 見る順: 概念（ccd）→ 構造（cdsd）→ 項目（bdd）。項目・必須・値の範囲を docs/specdojo/schemas/ と src/ に照らす。同じ項目が文書ごとに違う意味や必須になっていないかを重く見る
- ready になった業務の流れの 54 文書（CDFD・業務イベント・BPS・BR）と、決定（PJR-AE64・PJR-Q4KD・PJR-M6XM）に合わせて見る。54 文書の側が誤りだと分かったときは、そう書く
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- 22 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。「合格」は、このまま `ready` にしてよいという意味とする。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。
- 人が決めることは「判断が要ること」と分け、1 件ごとに、選べる案・お勧め・その理由と、決まらないと `ready` にできないかどうかが書いてある。
- 残る未決の印が、`ready` にした後に困るかどうかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                                                                                                 |
| --- | ----------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | 22 文書と根拠を読み、指摘をまとめる | QE   | done | 22 文書を schema・`src/`・業務の流れの文書・3 つの決定に照らした。指摘 18 件（重い 5、軽い 13）、判断が要ること 5 件 |

## 5. 対応結果

### 5.1. 実施内容

- 対象の 22 文書（specdojo-cli の `docs/ja/product/010-business-specs/020-data-model/`）を、概念（ccd）→ 構造（cdsd）→ 項目（bdd）の順に全文読んだ。文書と、その `status` は変えていない。
- 辞書の列挙値・キー・既定値は、schema（`docs/specdojo/schemas/v1/`）と `src/` の型・定数に照らした。照らしたのは、登録項目、実行イベント、実行状態、実行計画・結果、実施根拠記録・進行状態、job run、定期処理の状態と履歴、スケジュール、成果物カタログ、成果物本体、プロジェクト構成（同期・親の検証・統合先）である。`bdd-operations-config` と `bdd-project-config` は、上に挙げた項目のほかは schema と 1 項目ずつ突き合わせていない。
- 構造（cdsd）が挙げる検証のコマンドとオプション、例外の ID（`E-01-04` など）は、`src/`・`package.json`・CDFD に在ることを確かめた。
- 業務の流れの 54 文書は、`cdfd-overview` のプロセス領域とデータストア、3 つの CDFD の例外の ID、`br-routine-action-routing` の `R-04` を読んだ。54 文書を全文は読んでいない。54 文書の側の誤りは見つからなかった。
- 決定は PJR-AE64・PJR-Q4KD・PJR-M6XM の「回答・結論」と照らした。先行のレビュー（PJR-4CHX）の指摘と重なる点は、その番号を書いた。
- 以下の `src/`・schema のパスは、specdojo-cli のリポジトリルートからの相対パスである。

### 5.2. 文書ごとの判定

「合格」は、このまま `ready` にしてよいという意味である。軽い指摘だけの文書は「合格」とし、指摘は後で直せばよい。

| 文書                         | 判定       | 理由                                                                                                                                                          |
| ---------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[ccd-project-planning]]     | 合格       | 関連と多重度は 6 つの辞書と schema の必須項目に合う。未解決の 2 行目は今なら照合できる（F-11）。F-12 も軽い                                                   |
| [[ccd-sharing]]              | 直せば合格 | 図と関連は辞書に合う。未解決事項が「`ready` にする前に起票して解消する」と書くのに未起票である（F-04）                                                        |
| [[ccd-task-execution]]       | 合格       | 関連の成立条件は辞書と実装に合う。キーの仮定 2 件は当面の扱いが書いてある（J-01）                                                                             |
| [[cdsd-planning]]            | 合格       | 6 単位、プロセスの ID と名称、例外の ID、検証のコマンドは CDFD と実装に合う。指摘なし                                                                         |
| [[cdsd-execution]]           | 合格       | 13 単位と正本区分は辞書に合い、検証のコマンドは実装に在る。軽い指摘 3 件（F-06〜F-08）                                                                        |
| [[cdsd-sharing]]             | 直せば合格 | 8 単位と照合手順は辞書と実装に合う。対応プロセスの名前が、今の CDFD に無い（F-03）                                                                            |
| [[bdd-project-config]]       | 合格       | 同期の区分、統合方式、既定値は schema と `src/shared/specdojo-config.ts` に合う。軽い指摘 2 件（F-14・F-15）                                                  |
| [[bdd-operations-config]]    | 合格       | 実行基盤、難易度、同時実行数の既定、待機の上限は schema と `src/exec/agent-config.ts` に合う。冒頭の注記が古い（F-13）                                        |
| [[bdd-register-entry]]       | 合格       | 分類 9 値、処理状態 8 値、`handoff`・`epic`・`read_only` の制約は schema に合う。`status` の説明が登録操作の動きと合わない（F-16。PJR-4CHX の J-01 で決まる） |
| [[bdd-deliverables-catalog]] | 合格       | 種別 3 値と文書成熟度は `dct.schema.yaml` に合う。未決 1 件に決める時機が無い（F-18）                                                                         |
| [[bdd-schedule-strategy]]    | 合格       | 項目は `sch-strategy.schema.yaml` に在り、概念クラス図のキーと合う。指摘なし                                                                                  |
| [[bdd-schedule-track]]       | 合格       | タスクと節目の必須・任意は `sch-common.schema.yaml` と概念クラス図の多重度に合う。指摘なし                                                                    |
| [[bdd-exec-event]]           | 合格       | 種別 10 値は schema と `ExecEventType` に合い、置き場と命名は `src/exec/event-paths.ts` に合う。指摘なし                                                      |
| [[bdd-exec-state]]           | 合格       | 状態 5 値とノード種別 3 値は `src/exec/types.ts` に合う。指摘なし                                                                                             |
| [[bdd-exec-plan-result]]     | 合格       | 状態・起点・実行者区分の値は schema と型に合い、未決 3 件の事実も今の schema と型のとおりである。未決に決める人と時機が無い（F-17）                           |
| [[bdd-exec-evidence]]        | 合格       | 段・検証・統合の値は `exec-evidence.schema.yaml` と `pipeline-state.schema.yaml` に合う。検証結果のキーが概念クラス図と違う（F-10）                           |
| [[bdd-worktree-branch]]      | 直せば合格 | 命名と置き場の既定は `src/exec/worktree.ts` に合う。product リポジトリの統合先の既定が `bdd-project-config` と食い違う（F-02）                                |
| [[bdd-routine-definition]]   | 直せば合格 | 結果 5 値、流し直しの上限 24、lease の期限 `6h` は実装に合う。スキップの内訳 `precondition` の意味が実装より狭い（F-01）。F-10 も直す                         |
| [[bdd-job-run]]              | 合格       | 起動元 3 値と状態 5 値は `job-run.schema.yaml` に合い、引き継ぎ状態は `JobStateFile` に合う。指摘なし                                                         |
| [[bdd-deliverable]]          | 合格       | 種別とフェーズの値は schema に合う。未決 1 件に決める時機が無い（F-18）                                                                                       |
| [[bdd-derived-view]]         | 合格       | 型の参照（`ViewFile`・`PjrDisplayItem`・`DctDoc`）は在る。一覧行のキーが概念クラス図と違う（F-09）                                                            |
| [[bdd-report-record]]        | 直せば合格 | 件数の数え方は `bds-progress-report` に合う。仮定が「`ready` にする前に起票する案」と書くのに未起票である（F-05）                                             |

「確定できない」とした文書はない。

### 5.3. 指摘

| No   | 文書                                          | 章                                                  | 何が誤りか                                                                                                                                                                                                                                                                               | 根拠                                                                                                                                                                               | 直し方                                                                                                                                                       | 重さ |
| ---- | --------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- |
| F-01 | `bdd-routine-definition`                      | 定期処理実行状態・実行履歴の「スキップの内訳」      | `precondition` を「Job の前提条件で対象がなかった」とだけ書く。command の段がある Job が project の lock の待ち時間を超えた回も、routine は `skipped` の `precondition` と記録し、流し直さない。このとき job run には前提条件の見送りと違い記録が残る                                    | `src/exec/run/job-lock.ts` 71〜79 行、`src/exec/run/job-sequence.ts` 148 行（終了コード 75）、`src/routine/routine.ts` 201・352〜354 行、[[br-routine-action-routing]] の判定例 3  | 実装と業務ルールを正とする。`precondition` の説明に、待ち時間の超過も入ることと、その回は job run の記録で見分けることを足す。値を分けるかは J-03            | 重い |
| F-02 | `bdd-worktree-branch`                         | 運用ブランチの「ブランチ種類」（`project-develop`） | product リポジトリの統合ブランチの既定を `develop` と書く。タスクの成果の統合先は、未指定ならリポジトリの現在のブランチである。`develop` とみなすのは、push と `preview_branch` の検査だけである                                                                                         | `bdd-project-config` の「統合先」、`specdojo-config.schema.yaml` 338 行、`src/exec/task-repos.ts` 279 行、`src/shared/specdojo-config.ts` 690〜708 行                              | `bdd-project-config` を正とする（schema と実装に合う）。「統合の既定は現在のブランチ、push の範囲の判定では `develop`」と書き分ける。実装をそろえるかは J-05 | 重い |
| F-03 | `cdsd-sharing`                                | 概念データストア一覧、正本区分と更新責務            | 対応プロセスを「派生生成」「計画展開」「登録簿ライフサイクル」「報告」と書くが、今の CDFD のプロセス領域にこの名前は無い（「登録簿ライフサイクル」は `trash` へ移した旧 CDFD の名前）。`cdsd-planning` は `cdfd-overview` の名称と ID に合わせており、3 つの構造の文書で書き方が分かれる | [[cdfd-overview]] の「プロセス領域」（`P-02` 登録簿定義、`P-04` スケジュール計画展開、`P-09` 進捗可視化報告、`P-10` 派生生成閲覧提供）、`cdsd-planning` の「概念データストア一覧」 | `cdfd-overview` と `cdsd-planning` を正とする（前者は `ready`）。名称を今のプロセス領域の名称と ID に置き換える                                              | 重い |
| F-04 | `ccd-sharing`                                 | 未解決事項                                          | 「公開範囲を除く論点は、本書を `ready` にする前に起票して解消する案」と書くが、4 件とも未起票で、`ready` にすると自分の記述に反する                                                                                                                                                      | 本書の未解決事項、PJR-M6XM の D-15                                                                                                                                                 | 起票して ID を書くか、決める時機を書き換える（J-04）。一覧行のキーは J-01 で解ける                                                                           | 重い |
| F-05 | `bdd-report-record`                           | リスク課題事項（`_ASSUMPTION_`）                    | 「本辞書を ready にする前に起票する案」と書くが未起票で、`ready` にすると自分の記述に反する                                                                                                                                                                                              | 本書の該当箇所、PJR-M6XM の D-15                                                                                                                                                   | F-04 と同じ（J-04）                                                                                                                                          | 重い |
| F-06 | `cdsd-execution`                              | frontmatter                                         | `based_on` の 7 件が `prj-0001:bdd-exec-event` のように project で修飾してあり、存在しない ID である。本文の wikilink は修飾なしで正しい（PJR-4CHX の F-02・F-06 と同じ誤り）                                                                                                            | 7 つの辞書の `id`、`ccd-task-execution` の `based_on`                                                                                                                              | project の修飾を外す                                                                                                                                         | 軽い |
| F-07 | `cdsd-execution`                              | 概念データストア一覧                                | 対応プロセスの「定期処理」「報告」が、`cdfd-overview` のプロセス領域の名称（定期実行定義・ジョブ定義、進捗可視化報告）と違う                                                                                                                                                             | [[cdfd-overview]] の「プロセス領域」                                                                                                                                               | F-03 と同じ書き方にそろえる                                                                                                                                  | 軽い |
| F-08 | `cdsd-execution`                              | 照合手順と受入条件（実行 event の行）               | 実行 event の検証を `exec validate --schedule-only` だけとするが、schema と置き場・命名への適合を見るのは `--records-only` で、`--schedule-only` は見ない。`bdd-exec-event` は `--records-only` で判定すると書く                                                                         | `bdd-exec-event` の説明、`docs/ja/specdojo/references/command-reference-exec.md` 721〜739 行                                                                                       | 辞書を正とする。実行 event の行に `--records-only` を足す                                                                                                    | 軽い |
| F-09 | `bdd-derived-view`                            | 登録簿一覧行の `key_fields`                         | キーが `id` だけで、同じ項目が複数のビューに出るため行を区別できない。`ccd-sharing` は出力先との複合キーを仮定している                                                                                                                                                                   | `ccd-sharing` の未解決事項「登録簿一覧行のキー」                                                                                                                                   | 概念クラス図を正とする（J-01）。辞書のキーに親の `path` を足す                                                                                               | 軽い |
| F-10 | `bdd-exec-evidence`・`bdd-routine-definition` | 検証結果・委任処理の段の `key_fields`               | 検証結果のキーが `command` だけ、委任処理の段のキーが `kind` だけで、どちらも一意でない。`ccd-task-execution` は出どころ・リポジトリ・コマンドの組と、並びの順番を仮定している                                                                                                           | `ccd-task-execution` の未解決事項の 2・3 行目、`src/routine/definition.ts` の `RoutineActionResult`（`index`）                                                                     | 概念クラス図を正とする（J-01）。辞書のキーを直し、概念クラス図の仮定の印を外す                                                                               | 軽い |
| F-11 | `ccd-project-planning`                        | 未解決事項の 2 行目                                 | 「先行依存の循環の検査と、起票元の解決は実装と未照合」と書くが、照合できる。循環はエラーになり、起票元が見つからないときは警告にとどまる                                                                                                                                                 | `src/register/dependency.ts` 126 行、`src/register/derivation.ts` 151・216 行                                                                                                      | 行を消し、結果を「関連定義と多重度の根拠」に書く                                                                                                             | 軽い |
| F-12 | `ccd-project-planning`                        | 関連定義と多重度の根拠（整合性確認）                | 「全参照先の存在を確認する」を必須とするが、起票元と成果物の先行依存は、参照先が無くても警告にとどまり、検査は通る。必須が機械で守られると読める                                                                                                                                         | `bdd-deliverables-catalog` の成果物定義の説明、`src/register/derivation.ts` 216 行                                                                                                 | 辞書と実装を正とする。警告にとどまる参照を 1 文で書く                                                                                                        | 軽い |
| F-13 | `bdd-operations-config`                       | 冒頭の注記                                          | 「引き受け先の `bdd-project-config` は未作成」と書くが、辞書は在る                                                                                                                                                                                                                       | `bdd-project-config.yaml`                                                                                                                                                          | 「未作成」を消し、参照だけを残す                                                                                                                             | 軽い |
| F-14 | `bdd-project-config`                          | 実行設定の「追加する親検証」                        | 指定できる ID を 11 個と書く。schema の project 側の列挙とは合うが、共有の一覧の schema と実装の型は 14 個（`lint-fm-changed`・`lint-md-changed`・`test-docs` が多い）で、project 側で 3 つを使えるかが読み取れない。project 側の読込は配列かどうかしか見ていない                        | `specdojo-config.schema.yaml` 73〜88 行、`exec-defaults.schema.yaml` 195〜212 行、`src/exec/parent-validation.ts` 51〜65 行、`src/exec/agent-config.ts` 775〜786 行                | 実装で 3 つを project 側に書いたときの動きを確かめ、schema か辞書のどちらかを直す                                                                            | 軽い |
| F-15 | `bdd-project-config`                          | 同期設定の「専用ブランチ」（`routine`）             | `routine` を「定期処理の記録と実行機会の印」と書くが、このブランチは実行機会の印だけを持ち、日次報告は名前に `-reports` を付けた別のブランチに入る。`bdd-worktree-branch` は 4 本と書く                                                                                                  | `bdd-worktree-branch` の `sync`、`src/shared/specdojo-config.ts` 151〜155 行、`src/shared/register-branch.ts` 139 行                                                               | `bdd-worktree-branch` を正とする（実装に合う）。`routine` の説明を直し、`-reports` のブランチができることを足す                                              | 軽い |
| F-16 | `bdd-register-entry`                          | 登録項目の「文書成熟度」                            | `status` を `item_status` とは別の判断軸と書くが、`register close` は `ready`、`register reject` は `deprecated` に変える（PJR-4CHX の F-01）                                                                                                                                            | PJR-4CHX の F-01 の根拠（`src/register/transition-commands.ts`、`src/register/update.ts`）                                                                                         | PJR-4CHX の J-01 の決定に合わせ、登録操作に連動することを 1 文足す                                                                                           | 軽い |
| F-17 | `bdd-exec-plan-result`                        | 実行計画・実行結果の説明、「中断理由」              | 未決の印 3 件が「判断が要る」とだけ書き、決める人と時機が無い。事実（schema の説明の配置、型に無い `paths`、schema に無い `block_reason`）は今も正しい                                                                                                                                   | `exec-plan-frontmatter.schema.yaml` 7・141 行、`exec-result-frontmatter.schema.yaml` 7 行、`src/exec/types.ts` の `ExecPlanMeta`、PJR-M6XM の D-15                                 | 決める人（ARC）と時機を書く。直す案は J-02                                                                                                                   | 軽い |
| F-18 | `bdd-deliverable`・`bdd-deliverables-catalog` | 成果物の説明、成果物定義の説明                      | 未決の印に決める人（PO、ARC）はあるが、決める時機が無い                                                                                                                                                                                                                                  | 各辞書の該当箇所、PJR-M6XM の D-15                                                                                                                                                 | 時機を 1 句足す（例: 種類ごとの受入条件を初めて使うとき、循環したカタログが初めて見つかったとき）                                                            | 軽い |

重い指摘は F-01〜F-05 の 5 件である。

文書どうしの食い違いと、正しいとする側:

- F-02・F-15: F-02 は `bdd-project-config`、F-15 は `bdd-worktree-branch` を正しいとする。どちらも schema と実装に合う側である。
- F-03・F-07: `cdfd-overview` を正しいとする。`ready` であり、`cdsd-planning` もこれに合わせている。
- F-08: `bdd-exec-event` を正しいとする。コマンドリファレンスと合う。
- F-09・F-10: 概念クラス図（`ccd-sharing`・`ccd-task-execution`）を正しいとする。辞書のキーでは行を区別できず、`bdd-report-record` と `bdd-project-config` は子の行に親のキーを含めている。最終の書き方は J-01 で人が決める。
- F-01: 辞書が書いていない動きで、業務ルール（`ready`）と実装が合い、決定（PJR-M6XM の D-12）にも合う。辞書を合わせる。
- F-12: 辞書（`bdd-deliverables-catalog`）と実装を正しいとする。

### 5.4. 判断が要ること

| No   | 決めること                                                                  | 選べる案                                                                                                                                         | お勧めと理由                                                                                                           | 決まらないと `ready` にできないか                                         |
| ---- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| J-01 | 親に属する行のキーを、辞書でどう書くか（F-09・F-10）                        | A: 辞書の `key_fields` に親のキーを含め、概念クラス図の仮定の印を外す。B: 辞書は自分の階層のキーだけにし、概念クラス図が複合キーを決定として書く | A。`bdd-report-record` と `bdd-project-config` が既にこの書き方で、辞書だけで行を特定できる                            | できる。仮定と当面の扱いが書いてある。ただし `ccd-sharing` は F-04 が残る |
| J-02 | `bdd-exec-plan-result` が挙げる schema・型との食い違い 3 件の直し方（F-17） | A: schema の説明の配置を直し、result の schema に `block_reason`、型に `paths` を足す項目を起こす。B: 辞書に書いたままにする                     | A。辞書が実装のとおりに書いてあり、schema と型を合わせれば印が消える                                                   | できる。辞書は今の動きを正しく書いている                                  |
| J-03 | 待ち時間を超えた回のスキップの内訳（F-01）                                  | A: 今の動き（`precondition` と記録）を辞書に書く。B: 新しい内訳の値を足し、実装と schema を直す                                                  | まず A。B は変更要求にする。`precondition` なのに job run の記録が残るため、照合で取り違えやすい                       | A を書けばできる。B は `ready` の後でよい                                 |
| J-04 | 「`ready` にする前に起票する」と書いた論点の扱い（F-04・F-05）              | A: 今起票し、ID を文書に書く。B: 起票せず、決める時機を書き換える                                                                                | A。キーの論点は J-01 で同時に解け、残りは派生情報と生成元の対応、成果物と報告の識別、リスク課題事項の仮定の 3 件である | できない（`ccd-sharing`・`bdd-report-record`）。どちらかを選べばできる    |
| J-05 | product リポジトリの統合先の既定が、統合と push で違うこと（F-02）          | A: 今の動きを認め、2 つの辞書に書き分ける。B: 実装をそろえる（統合も `develop`、または push も現在のブランチ）                                   | A。今の運用は統合先を設定に書いており、既定の違いで困っていない                                                        | `bdd-worktree-branch` は、A の書き分けを入れればできる                    |

### 5.5. 残る未決の印

| 文書                       | 残る印                       | `ready` にした後に困るか                                                                                        |
| -------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `ccd-project-planning`     | 未決 1 件、未照合の論点 1 件 | 困らない。循環の扱いは当面の扱いが書いてある。未照合の行は事実が古い（F-11）                                    |
| `ccd-sharing`              | 未決 3 件、仮定 2 件         | 困る。`ready` の前に起票すると自分で書いている（F-04）。公開範囲だけは、公開の前に決めると書いてあり困らない    |
| `ccd-task-execution`       | 未決 1 件、仮定 2 件         | 困らない。当面の扱いと決める人が書いてある。仮定は J-01 で解ける                                                |
| `cdsd-planning`            | 未決 1 件                    | 困らない。当面は検証で確かめると書いてある                                                                      |
| `cdsd-execution`           | 留保 2 件、申し送り 1 件     | 困らない。形式違反の event は「書き換え・削除・退避をしない」と当面の扱いがある。進める項目が無い点は起票が要る |
| `cdsd-sharing`             | 未決 3 件                    | 困らない。3 件とも当面の扱いが書いてある                                                                        |
| `bdd-deliverables-catalog` | 未決 1 件                    | 困らない。循環は計画の検証で止まる（`bdd-schedule-track`）。時機だけ足す（F-18）                                |
| `bdd-deliverable`          | 未決 1 件                    | 困らない。昇格は人が行うと書いてある。時機だけ足す（F-18）                                                      |
| `bdd-exec-plan-result`     | 未決 3 件                    | 困らない。辞書は実装のとおりである。決める人と時機を足す（F-17）                                                |
| `bdd-report-record`        | 未決 3 件、仮定 1 件         | 仮定は困る（F-05）。未決 3 件は、公開・初回の報告・保存の設計の前に起票すると時機が書いてあり困らない           |
| 上に無い 12 文書           | なし                         | 困らない                                                                                                        |

### 5.6. 残課題

- 指摘の反映は、この項目では行っていない。文書を直す項目を別に起こす。
- J-01〜J-05 は人が決める。`ready` を止めるのは J-04 と、F-01〜F-03 の直しである。
- F-14 は、project 側に 3 つの ID を書いたときの動きを実行して確かめていない。直す前に確かめる。
- F-16 は PJR-4CHX の J-01 の決定を待つ。
- この個票の「関連ドキュメント」の章は、executor が書ける範囲の外のため、記入案内のままである。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 22 文書の判定・指摘 18 件（重い 5）・決めること 5 件がそろっている。文書は変えていない。
- 直しは後続の項目で行う。決めること（J-01〜J-05）は indie に聞く。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
