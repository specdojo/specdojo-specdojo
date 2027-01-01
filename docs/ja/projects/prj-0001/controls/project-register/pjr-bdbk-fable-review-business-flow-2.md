---
specdojo:
  id: prj-0001:pjr-bdbk-fable-review-business-flow-2
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-01T13:44:00Z"
  completed_at: "2027-01-01T14:07:18Z"
  conclusion: 14 文書をレビューした。合格 1、直せば合格 9、確定できない 4。指摘 18 件（重い 5、軽い 13）と、人が決めること 8 件を出した
  derived_from:
    - PJR-2F91
  read_only: true
---

# PJR-BDBK 業務の流れ（実行・評価・対話の入口）の 14 文書を Fable でレビューする

## 1. 概要

関係する 14 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: `cdfd-exec-cycle`・`cdfd-orchestrator`・`bes-index`・`bes-task-ready-selected`・`bps-task-selection-preparation`・`bps-task-edit`・`bps-task-verification`・`bps-task-judgment-integration`・`bps-task-completion`・`bps-deliverable-evaluation`・`br-task-selection-strategy`・`br-actor-assignment`・`br-execution-result-judgment`・`br-review-verdict`（specdojo-cli の `docs/ja/product/010-business-specs/`）
- 見る順: 根拠の文書（CDFD・業務イベント一覧）から、それを詳しくする文書（BPS・BR）へ。上位の根拠は prj-0001 のプロジェクト概要・成功基準と受入条件、動きの根拠は specdojo-cli の `src/`
- すでに見直しが済んだ 12 文書（PJR-S00J）と、決定（PJR-AE64・PJR-Q4KD）に合わせて見る。済んだ 12 文書の側が誤りだと分かったときは、そう書く
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- 14 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。「合格」は、このまま `ready` にしてよいという意味とする。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。
- 人が決めることは「判断が要ること」と分け、1 件ごとに、選べる案・お勧め・その理由と、決まらないと `ready` にできないかどうかが書いてある。
- 残る未決の印が、`ready` にした後に困るかどうかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                                                                                                                        |
| --- | ----------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 14 文書と根拠を読み、指摘をまとめる | QE   | done | 14 文書をすべて読んだ。指摘は 18 件（重い 5、軽い 13）、判断が要ること 8 件。判定は合格 1、直せば合格 9、確定できない 4。文書は変えていない |

## 5. 対応結果

### 5.1. 実施内容

- 14 文書を、CDFD（`cdfd-exec-cycle`・`cdfd-orchestrator`）、業務イベント（`bes-index`・`bes-task-ready-selected`）、BPS 6 件、BR 4 件の順に全文読んだ。
- 上位の根拠として、`cdfd-overview` の「プロセス領域」の `P-07`・`P-08`・`P-11`・`P-14` の行、`prj-0001:prj-overview` の業務価値（`BV-01`〜`BV-04`）、状態定義の `stsd-task-execution`・`stsd-register-entry` の遷移を確かめた。決定は PJR-AE64 と PJR-Q4KD、済んだ 12 文書の判定は PJR-S00J を読んだ。
- 動きの根拠として、specdojo-cli の次のファイルを確かめた。`src/exec/core.ts`、`src/exec/register.ts`、`src/exec/types.ts`、`src/exec/events.ts`、`src/exec/finalize-gate.ts`、`src/exec/review-completion.ts`、`src/exec/review-result-decision.ts`、`src/exec/executor-outcome-checks.ts`、`src/exec/results.ts`、`src/exec/schedule/fifo.ts`、`src/exec/schedule/ready.ts`、`src/exec/run/schedule-mode.ts`、`src/exec/run/schedule-prepare.ts`、`src/exec/run/register-mode.ts`、`src/exec/run/register-post-review.ts`、`src/exec/run/job.ts`、`src/exec/run/shared.ts`、`src/review/grade.ts`、`src/grade/run.ts`、`src/grade/editor.ts`。
- 確かめていない範囲がある。`sf-task-execution` と exec の各ガイドは開いていない（review の共通規約 `docs/ja/specdojo/exec-templates/xrp-common-conventions-template.md` だけ読んだ）。`br-actor-assignment` は `R-05`・`R-06`・`R-09` のロールの決め方・事後レビューの既定の alias を実装と照らし、`R-03`・`R-07`・`R-08` の指名の優先順は照らしていない。`br-execution-result-judgment` の `R-04` は、項目名の一覧を `src/exec/results.ts` の検索で確かめただけである。`prj-success-criteria-and-acceptance-criteria` は開いていない。
- 実装と一致すると確かめた主な点: 戦略の確定の順と `exec run --auto` の差、`critical-first`・`fifo` の順位と工程計算できないときの代替、register の filter の ID の昇順、明示した登録項目の依存の未充足の拒否、ロールの決め方、自動選択の候補と順位、差し戻し（`reopen`）の条件、評価者と editor の一致の扱い（警告、または `run.grade_same_agent: stop` で開始しない）、Job の「実行 → commit → review → 統合か待機」の順。

### 5.2. 文書ごとの判定

「合格」は、このまま `ready` にしてよいという意味である。合格 1、直せば合格 9、確定できない 4。

| 文書                               | 判定         | 理由                                                                                                                                                                              |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[cdfd-exec-cycle]]                | 直せば合格   | `P-07` の流れ・登録項目・Job は状態定義と実装に合う。`P-11-02` の人間の判断の記録が、人の確定のタスクを欠き、未決事項の前提も古い（F-04）。Schedule task の照合材料が狭い（F-06） |
| [[cdfd-orchestrator]]              | 直せば合格   | 範囲・例外・委譲は相手の CDFD と合う。図の番号の並びと、自動運転の結果を起動元へ返す線の抜け（F-15）、起点イベントとの対応の抜け（F-16）がある。どれも軽い                        |
| [[bes-index]]                      | 確定できない | 作成済みの個別仕様を「未作成」と書く（F-14）。直せる。ただし同書が、PO の承認と QE の照合が済むまで完了条件の充足を宣言しないと書いている（J-07）                                 |
| [[bes-task-ready-selected]]        | 合格         | 発生条件・回数の数え方が `bps-task-selection-preparation`・`br-task-selection-strategy`・実装（見送りと繰り延べ）と合う。未決の印が無い                                           |
| [[bps-task-selection-preparation]] | 直せば合格   | 3 系統の受入は CDFD の `P-07-01`・`E-07-01`・`E-07-07`〜`E-07-09` と合う。選んだ対象の記録（F-09）と、利用制限の事前確認（F-10、J-03）が実装と違う                                |
| [[bps-task-edit]]                  | 直せば合格   | 流れは CDFD の `P-07-02`・`E-07-02`〜`E-07-04` と合う。止める条件が足りない（F-11）。未決事項は実装から答えが出る（F-12）                                                         |
| [[bps-task-verification]]          | 直せば合格   | 検査と統合可否の判定は CDFD の `P-07-03`・`E-07-05` と合う。未決事項の前提が古い（F-13）                                                                                          |
| [[bps-task-judgment-integration]]  | 直せば合格   | 登録項目の遷移と自動の完了の例外は `stsd-register-entry` と合う。レビュー対象の Job が統合の前に review を通ることが無い（F-05）                                                  |
| [[bps-task-completion]]            | 直せば合格   | 品質の評価と完了の判断を分ける考え方は CDFD・BR と合う。人の判断の記録の仕方（F-01）、人の確定が無い未充足（F-02）、review を始める条件（F-03、J-01）が状態定義・BR・実装と違う   |
| [[bps-deliverable-evaluation]]     | 直せば合格   | 評価の流れ・鮮度・評価者の独立は CDFD の `P-08-01` と実装に合う。評価要求の発生元が `bes-index`・CDFD と違う（F-07）。`based_on` と用語がほかの BPS と違う（F-18）                |
| [[br-task-selection-strategy]]     | 直せば合格   | 規則と判定例は実装と一致する。「単発」の語が `bes-task-ready-selected` と逆の意味で、対象外の委ね先も違う（F-17）。どちらも軽い                                                   |
| [[br-actor-assignment]]            | 確定できない | 確かめた規則は実装と一致する。同書が、未決 5 点の解消を承認の条件にし、2 点は「未決の間は結果を確定できない」と書いている（J-03・J-04）                                           |
| [[br-execution-result-judgment]]   | 確定できない | 規則は実装・`br-review-verdict`・`stsd-task-execution` と合う。同書が、`U-01`〜`U-03` を `ready` の前に決めると書いている（J-05）                                                 |
| [[br-review-verdict]]              | 確定できない | 規則は実装と review の共通規約に合う。同書が、`U-01`〜`U-05` の決定を承認の条件にしている（J-01・J-05・J-06）                                                                     |

### 5.3. 指摘

根拠を示せる 18 件である。「重い」は、文書のとおりに設計・試験すると誤る記述、「軽い」は、抜けや古い記述で、正しい内容がほかの文書にあるものとした。

| ID   | 文書                                                | 章                                                               | 何が誤りか                                                                                                                                                                                                                                                                      | 根拠                                                                                                                                                                                               | 直し方                                                                                                                                                                         | 重さ |
| ---- | --------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- |
| F-01 | `bps-task-completion`                               | 処理（`S-03`）、出力、検証・受入観点                             | PO の判断の記録を「PM が完了記録・差し戻しを実行記録へ残す」とだけ書く。実際は、review の後ろに置く人の確定のタスクの result に確定判断（承認・差し戻し）を書き、承認ならそのタスクの完了を記録し、差し戻しなら完了の要求を拒否して中断を記録する。承認を必須にする設定もある   | `stsd-task-execution`「遷移」の `T-06` を記録しない 2 つの場合、`src/exec/finalize-gate.ts`                                                                                                        | 正は状態定義と実装。`S-03`・出力・受入観点に、人の確定のタスクと確定判断、`finalize.require_approval` を書く                                                                   | 重い |
| F-02 | `bps-task-completion`                               | 処理の後の文、例外（`E-03`）                                     | 「verdict が完了不可の場合も、差し戻しは `S-03` で PO が判断する」と書く。後ろに人の確定のタスクが無い `incomplete` は、runner が review を中断にし、PO の判断へ進まない                                                                                                        | `br-execution-result-judgment` の `R-02` の 3、`br-review-verdict`「出力」の verdict 別の次の行動、`stsd-task-execution` の `T-06` の注記、`src/exec/review-completion.ts`                         | 正は BR・状態定義・実装。`E-03` に、人の確定の有無で分かれることを足す                                                                                                         | 重い |
| F-03 | `bps-task-completion`                               | トリガー（`T-01`）、前提条件、例外（`E-01`）                     | 評価結果が最新でなければ「review を開始しない」と書く。実際は、runner が review の前に評価を最大 3 回流し、それでも最新でなければ review を始めて保留の verdict を記録し、タスクを中断にする                                                                                    | `cdfd-exec-cycle`「主要例外」の `E-08-01`・`E-11-01`、`br-review-verdict` の `R-02`・`R-03`・`E-01`・`U-03`、`src/review/grade.ts`（`REVIEW_GRADE_MAX_ATTEMPTS`）、`src/exec/review-completion.ts` | 正は CDFD・BR・実装（J-01 で決める）。前提条件と `E-01` を「保留の verdict を記録して中断する」に直す                                                                          | 重い |
| F-04 | `cdfd-exec-cycle`                                   | プロセス領域（`P-11-02`）、状態遷移の参照、主要例外、未決事項    | 人間の差し戻しを、完了したタスクの `reopen` だけで書く。未決事項は「人間の判断は成果物の `ready` と登録項目の完了で表れる」とするが、今は人の確定のタスクの完了（承認）と中断（差し戻し）で実行記録に残る。人の確定が無い `incomplete` で review が中断になる例外も無い         | `stsd-task-execution` の `T-06` の注記と `T-13`・`T-14`、`src/exec/finalize-gate.ts`、`src/exec/review-completion.ts`                                                                              | 正は状態定義と実装。`P-11-02` の完了条件と主要例外に人の確定のタスクを足し、未決事項の事実の文を直す。未決を閉じるかは J-02                                                    | 重い |
| F-05 | `bps-task-judgment-integration`                     | 処理（`S-02`・`S-05`）、例外・代替経路                           | `S-02` は「統合可で、隔離した作業場所に変更がある場合だけ統合へ進む」と書く。レビュー対象の Job は、統合の前に review を通り、受け入れられる verdict のときだけ統合する。受け入れられなければ統合せず、作業場所を残して待機になる                                               | `cdfd-exec-cycle` の `P-07-04` の起動条件と「対象別の適用」、`src/exec/run/job.ts`（`acceptsJobReview`、統合の前の review）                                                                        | 正は CDFD と実装。`S-02` に条件を足し、受け入れられない場合の扱いを `S-05` と例外に足す                                                                                        | 重い |
| F-06 | `cdfd-exec-cycle`                                   | 概念データフロー（タスク完了の図の後の文）、`P-11-01` の起動条件 | Schedule task の照合材料を 2〜5（grade・内容・完了条件・判断事項）だけとし、6〜8 を登録項目・Job の材料とする。Schedule task の review も、実行計画と、先行する edit の result・検証結果を読む                                                                                  | `bps-task-completion`「入力」、`br-review-verdict` の `R-04` の確認項目、`docs/ja/specdojo/exec-templates/xrp-common-conventions-template.md`                                                      | 正は BPS・BR。6 と 8 は Schedule task でも読むと直す。同じ括弧書きが `bes-index` の `bes-completion-request-ready` と、済んだ `cdfd-overview` の `P-11` の起点イベントにもある | 軽い |
| F-07 | `bps-deliverable-evaluation`                        | 概要（開始点）、トリガー（`T-01`〜`T-03`）                       | 評価要求の発生元をすべて Orchestrator とする。review の時点の評価は runner が起動し、ほかは人や各系統も要求する                                                                                                                                                                 | `bes-index` の `bes-evaluation-requested`（実行サイクル、または人間の参加者）、`cdfd-exec-cycle` の成果物評価の図の要求元、`bps-task-completion` の `E-01`（runner が起動）、`src/review/grade.ts` | 正は `bes-index` と CDFD。発生元を直し、`T-02` は実行サイクル（runner）とする                                                                                                  | 軽い |
| F-08 | `bps-task-completion`                               | 例外・代替経路                                                   | 完了したタスクの差し戻しの条件（人間だけ、後続に実行中・中断中・完了が無い）に当たる例外が無い                                                                                                                                                                                  | `cdfd-exec-cycle` の `E-11-03`、`stsd-task-execution` の `T-13`・`T-14`、`src/exec/events.ts`（`reopen requires a human actor`）                                                                   | 正は CDFD と状態定義。例外を足すか、状態定義を参照する                                                                                                                         | 軽い |
| F-09 | `bps-task-selection-preparation`                    | 処理（`S-01`）、検証・受入観点（範囲指示の選択）                 | 「範囲の指示では選んだ対象が実行記録に残っている」と書く。選択だけの記録は無く、残るのは着手の記録である                                                                                                                                                                        | `src/exec/types.ts` の `ExecEventType`（選択の種類が無い）、`src/exec/run/schedule-mode.ts`（選んだ対象は画面に出すだけ）、`bes-task-ready-selected`「いつ」                                       | 「選んだ対象は `S-06` の着手の記録で確かめる」に直す。状態を追跡しない実行では残らないと書く                                                                                   | 軽い |
| F-10 | `bps-task-selection-preparation`                    | 処理（`S-03`）、例外（`E-01`）                                   | 利用制限にかかっていないことを着手の前に確かめると書く。実装は事前に確かめず、実行中に検知して待機・切替する。同書には未決の印が無い                                                                                                                                            | `br-actor-assignment`「メモ / 将来課題」の 2 点目、`src/exec/run/shared.ts` の `selectCandidates`（利用制限を見ない）、`bps-task-edit` の `E-03`                                                   | J-03 で決める。お勧めは実装を正とし、`S-03`・`E-01` から利用制限を外して `bps-task-edit` の `E-03` へ委ねる                                                                    | 軽い |
| F-11 | `bps-task-edit`                                     | 処理（`S-04`）、例外（`E-02`）                                   | 止める条件が、異常終了・未完了の申告・保護機構の検知だけである。完了と申告しても、変更が要る対象に変更が無い、権限の拒否が出力にある、approach の必須項目が欠ける場合は止まる                                                                                                   | `cdfd-exec-cycle` の `E-07-04`、`src/exec/executor-outcome-checks.ts`                                                                                                                              | 正は CDFD と実装。`S-04` と `E-02` の検出条件に足す                                                                                                                            | 軽い |
| F-12 | `bps-task-edit`                                     | 未決事項                                                         | 「job 系でも作業の担当と記録の担当を分けるかが読み取れない」は、実装から読める。ジョブ定義が executor と reporter の両方を指名した場合だけ 2 段で、ほかは単一の agent が実行する                                                                                                | `src/exec/run/job.ts`（`resolvePipelineAgents` を呼ぶ条件）、`br-actor-assignment` の `R-01`・`R-08`                                                                                               | 未決を消し、`S-03` の担当に分かれ方を書く                                                                                                                                      | 軽い |
| F-13 | `bps-task-verification`                             | 未決事項                                                         | 「成果物カタログでは `br-review-verdict` の依存先が本書」は古い。今は `bps-task-completion` と本書の両方である                                                                                                                                                                  | `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-br.yaml`、`br-review-verdict` の frontmatter の `based_on`                                                                  | 未決を消す。`br-review-verdict` の `R-04` は検証結果を読むので、両方への依存は残してよい                                                                                       | 軽い |
| F-14 | `bes-index`                                         | 個別仕様への詳細化、未決事項                                     | `bes-derived-content-requested` を「未作成」とし、文書 ID を仮置きしている。文書は作成済みで、本書を `based_on` にしている。`bes-task-ready-selected` の「未決事項による利用制限」も、同書にその章は無い                                                                        | `bes-derived-content-requested` の frontmatter と冒頭、`bes-task-ready-selected`「適用範囲と決定事項」「データモデルとの照合結果（制限事項）」                                                     | 表の仮置きを参照に直し、「未作成」の文と未決事項の「個別仕様の作成時」を直す。章の名前を合わせる                                                                               | 軽い |
| F-15 | `cdfd-orchestrator`                                 | 概念データフロー                                                 | 図の番号が 20 の次に 26〜32、その後に 21〜25 と並び、順に読めない。`P-14-03` の完了条件「自動運転では終了の結果として起動元へ返っている」に当たる線が図に無い                                                                                                                   | 同書「プロセス領域」の `P-14-03`、「主要例外」の `E-14-04`                                                                                                                                         | 番号を図の順に振り直し、要求の発行から定時の起動元へ結果を返す線を足して、図の後の文の自動運転の経路に加える                                                                   | 軽い |
| F-16 | `cdfd-orchestrator`                                 | プロセス領域（`P-14-01` の起動条件）                             | 起動条件が「利用者が対話型の運転を始めた」「定時の起動が到来した」で、全体概要の起点イベント（プロジェクトが開始された、PDCA の各サイクルが到来した）との対応が書かれていない。サイクルの区切りでない対話の開始が、どの業務イベントに当たるか読めない                           | `cdfd-overview`「プロセス領域」の `P-14`、`bes-index` の `bes-project-started`・`bes-cycle-arrived`（文言は全体概要が正本）                                                                        | 2 つの起動条件と全体概要の起点イベントの対応を一文で足す                                                                                                                       | 軽い |
| F-17 | `br-task-selection-strategy`                        | 概要（適用範囲・対象外）、着手タスクの決定                       | 「単発の着手（1 件選択）」は、`bes-task-ready-selected` の起点区分では「自動」に当たる。同書の「単発」は指名で、順位付けをしない。対象外の「担当ロール・実行区分・mode による候補の絞り込み（`br-actor-assignment` の責務）」も、同ルールはタスクの候補の絞り込みを定めていない | `bes-task-ready-selected`「誰が／何が」、`br-actor-assignment`「概要」の対象外、`bps-task-selection-preparation` の `S-01`                                                                         | 正は業務イベント仕様と BPS。「単発」を「自動（次の 1 件）」に直し、絞り込みの委ね先を実行受入の `S-01` に直す                                                                  | 軽い |
| F-18 | `bps-task-completion`、`bps-deliverable-evaluation` | frontmatter、概要（プロセス領域）、トリガー                      | `based_on` が無い。プロセス領域を「Action グループ」「Check グループ」と書くが、CDFD のグループは実行サイクルで、Action・Check は全体概要の PDCA の区分である。トリガーが業務イベントの ID を示さない                                                                           | `cdfd-overview`「プロセス領域」の PDCA の列、`bes-index` の `bes-evaluation-requested`・`bes-completion-request-ready`、ほかの 4 つの BPS の書き方                                                 | ほかの BPS にそろえ、`based_on` に `bes-index` を入れ、「実行サイクルの…」と書き、トリガーに業務イベントの ID を足す                                                           | 軽い |

### 5.4. 文書どうしの食い違いと、正しいとする側

| 食い違い                                     | 正しいとする側                                      | 理由                                                                         | 指摘       |
| -------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- | ---------- |
| 人間の完了・差し戻しの記録の仕方             | `stsd-task-execution`                               | 実装（`src/exec/finalize-gate.ts`）と一致し、2026-12-13 の決定を反映している | F-01、F-04 |
| 未充足（`incomplete`）の後に人の判断へ進むか | `br-execution-result-judgment`、`br-review-verdict` | 実装（`src/exec/review-completion.ts`）と状態定義が同じ分岐を持つ            | F-02、F-04 |
| 評価結果が最新でないとき review を始めるか   | `cdfd-exec-cycle`、`br-review-verdict`              | 実装が review を始めて保留の verdict を残す。BPS だけが違う                  | F-03       |
| レビュー対象の Job の統合の条件              | `cdfd-exec-cycle`                                   | 実装（`src/exec/run/job.ts`）と一致する                                      | F-05       |
| Schedule task の照合材料                     | `bps-task-completion`、`br-review-verdict`          | review の共通規約が、実行計画と先行の result を読むと定めている              | F-06       |
| 評価要求の発生元                             | `bes-index`、`cdfd-exec-cycle`                      | 実装では review の時点の評価を runner が起動し、人も `grade run` で要求する  | F-07       |
| 「単発」の意味                               | `bes-task-ready-selected`                           | 起点区分を定める文書で、2026-12-05 の決定を持つ                              | F-17       |

済んだ 12 文書の側の誤りは 1 件ある。`cdfd-overview` の `P-11` の起点イベントの括弧書き「Schedule task は最新の grade・finding」は、F-06 と同じく材料を狭く書いている。軽い。

### 5.5. 判断が要ること

代わりに決めていない。お勧めは案である。

| ID   | 決めること                                                                                                   | 選べる案                                                                                                                                    | お勧め                                                                                          | 理由                                                                                                                                                                                              | 決まらないと `ready` にできないか                                   |
| ---- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| J-01 | 評価結果が最新でないとき review を始めるか（`br-review-verdict` の `U-03`、F-03）                            | A: 実装のとおり、始めて保留の verdict を残す。B: 実装を変え、始めない                                                                       | A                                                                                               | CDFD・BR・実装が一致し、止まった理由が result に残る                                                                                                                                              | できない（`bps-task-completion`、`br-review-verdict`）              |
| J-02 | 人間の完了の判断を、人の確定のタスクの完了・中断で表すと確定するか（`cdfd-exec-cycle` の未決、F-04）         | A: 確定し、未決を閉じる。B: 未決のまま残し、事実の文だけ直す                                                                                | A                                                                                               | 状態定義がすでにその規則を持つ。人の確定のタスクを置かない schedule の扱いだけが残る                                                                                                              | できる（B でも F-04 を直せばよい）                                  |
| J-03 | 利用制限を着手の前に確かめるか（`br-actor-assignment` の未決の 2 点目、F-10）                                | A: 実装のとおり、実行中に検知して待機・切替する。B: 着手の前に確かめる実装を足す                                                            | A                                                                                               | 利用制限は実行してみないと分からない場合が多く、自動の再開を認めた決定（PJR-Q4KD の 11）と同じ向きである                                                                                          | できない（`bps-task-selection-preparation`、`br-actor-assignment`） |
| J-04 | `br-actor-assignment` の残りの未決（自動選択でロールを絞るか、起動経路による差、事後レビューの既定の alias） | A: 3 点とも現行の維持とする。B: 点ごとに変える                                                                                              | A。alias の設定化は別の項目にする                                                               | 判定例 1〜21 が現行の規則から導ける。変えると実装の変更が要る                                                                                                                                     | できない（同書が承認の条件にしている）                              |
| J-05 | `br-execution-result-judgment` の `U-01`〜`U-03`（未記入の検査の範囲、verdict の欠落、停止理由の順）         | `U-01`: 現行の二節のまま / 全必須節を検査。`U-02`: 止めない / 止める。`U-03`: 隔離なしの順 / schedule 系の隔離の順                          | `U-01` は現行のまま。`U-02` は止める（実装を直す項目を起こす）。`U-03` は schedule 系の隔離の順 | `U-02` は、verdict の無い review が完了になる穴である（`src/exec/review-completion.ts` は verdict が無いと止めない）。`U-03` のお勧めは、保留の理由の方が次の手が決まっているためで、確かさは低い | できない（同書が `ready` の前に決めると書いている）                 |
| J-06 | `br-review-verdict` の `U-01`・`U-02`・`U-04`                                                                | `U-01`: 今の規則の順 / 欠落・不一致を先。`U-02`: `note` だけでも `complete-with-findings` / `complete`。`U-04`: review task の `owner` / QE | `U-01` は今の順、`U-02` は今のまま、`U-04` は `owner`                                           | どれも今の実装と同じで、`U-04` は実装が中断の理由に `owner` を書く（`reviewHoldScopeAndOwner`）                                                                                                   | できない（同書が承認の条件にしている）                              |
| J-07 | `bes-index` の確定の前提（PO の範囲・制限の承認、QE によるテスト仕様との照合、事実データの照合）             | A: 留保を制限事項として残したまま `ready` にし、照合は別の項目にする。B: 照合が済むまで draft のままにする                                  | A                                                                                               | 同書が、確定後も留保は制限事項として扱うと書いている                                                                                                                                              | できない（同書が完了条件の充足を宣言しないと書いている）            |
| J-08 | 定時の起動を発行する主体（`cdfd-orchestrator` の未決、`bes-index` も参照）                                   | A: 今は決めず、未決のまま `ready` にする。B: 外部のスケジューラか Orchestrator かを先に決める                                               | A                                                                                               | 2 つの文書が同じ未決として一致して扱っており、流れの記述は主体によらない                                                                                                                          | できる                                                              |

`br-actor-assignment` の残る 2 点（register の再開で前回の担当の記録が無い場合、直接指定の in-place 実行に適用する規則）は、判断ではなく実装の調査で決まる。調べて規則と判定例を足す作業が要る。

### 5.6. 未決の印

印は `_UNDECIDED_` だけである。`br-execution-result-judgment` の `R-04` にある `_TODO_` は、規則の説明で、印ではない。

| 文書                             | 印の数 | `ready` の後に困るか                                                                                                               |
| -------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-exec-cycle`                | 1      | 困る。今の文は事実と違う（F-04）。直すか閉じれば困らない                                                                           |
| `cdfd-orchestrator`              | 1      | 困らない。自動運転の構成を設計するときに決める（J-08）                                                                             |
| `bes-index`                      | 1      | 困らない。派生生成の数え方は、重なる場合の期待結果だけを確定しないと書いてある。印の無い留保（事実データの照合、QE の確認）は J-07 |
| `bes-task-ready-selected`        | 0      | 困らない                                                                                                                           |
| `bps-task-selection-preparation` | 1      | 困らない。register 系の範囲選択の業務イベントは、対応付けないという当面の扱いがある                                                |
| `bps-task-edit`                  | 1      | 困らない。ただし実装から答えが出るので消せる（F-12）                                                                               |
| `bps-task-verification`          | 1      | 困らない。ただし前提が古いので消せる（F-13）                                                                                       |
| `bps-task-judgment-integration`  | 0      | 困らない。未決事項の章そのものが無い                                                                                               |
| `bps-task-completion`            | 0      | 困らない。未決事項の章そのものが無い。F-03 は印の無い食い違いである                                                                |
| `bps-deliverable-evaluation`     | 0      | 困らない。未決事項の章そのものが無い                                                                                               |
| `br-task-selection-strategy`     | 0      | 困らない                                                                                                                           |
| `br-actor-assignment`            | 5      | 困る。2 点は「未決の間は該当する結果を確定できない」と書いてあり、試験の期待値が決まらない（J-03・J-04）                           |
| `br-execution-result-judgment`   | 3      | 困る。`U-02` は止まらない穴で、`U-03` は停止理由の期待値が決まらない（J-05）。`U-01` は当面の扱いがあり困らない                    |
| `br-review-verdict`              | 5      | `U-03` は困る（BPS と逆のことを書いている。J-01）。ほかは当面の扱いがあり困らないが、同書が承認の前に決めると書いている（J-06）    |

### 5.7. 変えていないものと残課題

- 対象の 14 文書と、その `status`（すべて `draft`）は変えていない。変えたのは、この個票の作業内容・対応結果・関連ドキュメントだけである。
- 指摘を直す項目と、J-01〜J-08 を決める項目は起票していない。
- 直すときの順のお勧め: J-01・J-03 を先に決め、F-01〜F-05 を直す。F-01・F-02・F-04 は同じ「人の確定のタスク」の話なので、`cdfd-exec-cycle` と `bps-task-completion` を続けて直す。
- 実装の側に、文書と別に直す候補が 1 件ある。verdict の行が無い review が完了になる（J-05 の `U-02`）。
- 完了条件についての仮説は置いていない。個票の完了条件をそのまま基準にした。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-2f91-fable-review-to-ready]]、[[prj-0001:pjr-s00j-fable-recheck-business-flow-1]]、[[prj-0001:pjr-ae64-business-flow-decisions-1]]、[[prj-0001:pjr-q4kd-full-docs-open-decisions]]、[[prj-0001:prj-overview]]
- レビューした文書: [[cdfd-exec-cycle]]、[[cdfd-orchestrator]]、[[bes-index]]、[[bes-task-ready-selected]]、[[bps-task-selection-preparation]]、[[bps-task-edit]]、[[bps-task-verification]]、[[bps-task-judgment-integration]]、[[bps-task-completion]]、[[bps-deliverable-evaluation]]、[[br-task-selection-strategy]]、[[br-actor-assignment]]、[[br-execution-result-judgment]]、[[br-review-verdict]]
- 相手として確かめた文書: [[cdfd-overview]]、[[stsd-task-execution]]、[[stsd-register-entry]]、[[bes-derived-content-requested]]、[[bes-routine-due]]
