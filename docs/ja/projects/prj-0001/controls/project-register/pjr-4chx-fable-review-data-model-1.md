---
specdojo:
  id: prj-0001:pjr-4chx-fable-review-data-model-1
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
  registered_at: "2027-01-02T02:29:18Z"
  completed_at: "2027-01-02T02:52:25Z"
  conclusion: 10 文書のうち 6 が合格、4 が直せば合格。指摘 19 件と決めること 3 件をまとめた
  derived_from:
    - PJR-2F91
  read_only: true
---

# PJR-4CHX 状態とコードの定義の 10 文書を Fable でレビューする

## 1. 概要

10 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: stsd-deliverable・stsd-job-run・stsd-register-entry・stsd-routine-run・stsd-task-execution・cdt-deliverable-kind・cdt-exec-mode・cdt-register-type・cdt-role・cdt-routine-action-kind（specdojo-cli の docs/ja/product/010-business-specs/020-data-model/）
- 見る順: 状態定義（stsd）は、遷移ごとに src/ の実装と業務の流れの文書を照らす。コード定義（cdt）は、値の一覧が schema と src/ の値と過不足なく合うかを見る
- ready になった業務の流れの 54 文書（CDFD・業務イベント・BPS・BR）と、決定（PJR-AE64・PJR-Q4KD・PJR-M6XM）に合わせて見る。54 文書の側が誤りだと分かったときは、そう書く
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- 10 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。「合格」は、このまま `ready` にしてよいという意味とする。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。
- 人が決めることは「判断が要ること」と分け、1 件ごとに、選べる案・お勧め・その理由と、決まらないと `ready` にできないかどうかが書いてある。
- 残る未決の印が、`ready` にした後に困るかどうかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                                                                                                 |
| --- | ----------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | 10 文書と根拠を読み、指摘をまとめる | QE   | done | 10 文書を `src/`・schema・業務の流れの文書・3 つの決定に照らした。指摘 19 件（重い 4、軽い 15）、判断が要ること 3 件 |

## 5. 対応結果

### 5.1. 実施内容

- 対象の 10 文書（specdojo-cli の `docs/ja/product/010-business-specs/020-data-model/`）を全文読んだ。文書と、その `status` は変えていない。
- 状態定義は、遷移ごとに `src/` の実装（`src/register/`・`src/job/`・`src/routine/`・`src/exec/`・`src/deliverable/`）と照らした。コード定義は、値の一覧を schema（`docs/specdojo/schemas/v1/`）と `src/` の型・定数に照らした。
- 業務の流れの 54 文書は、5 つの状態定義を参照する箇所と、`br-execution-result-judgment`・`br-routine-action-routing` の規則を読んだ。54 文書を全文は読んでいない。54 文書の側の誤りは見つからなかった。
- 決定は PJR-AE64・PJR-Q4KD・PJR-M6XM の「回答・結論」と照らした。
- 以下の `src/`・schema のパスは、specdojo-cli のリポジトリルートからの相対パスである。

### 5.2. 文書ごとの判定

「合格」は、このまま `ready` にしてよいという意味である。軽い指摘だけの文書は「合格」とし、指摘は後で直せばよい。

| 文書                        | 判定       | 理由                                                                                                                                                                  |
| --------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[stsd-deliverable]]        | 直せば合格 | 状態値と `T-01`〜`T-06` は標準・決定と合う。個票の `status` を登録操作が変える動きと合わず（F-01）、`based_on` と未決の 1 行目が事実と違う（F-02）。F-03・F-04 も直す |
| [[stsd-job-run]]            | 合格       | 状態値 5 つと `T-01`〜`T-07` は `src/job/job.ts` と合う。軽い指摘 4 件（F-08〜F-11）                                                                                  |
| [[stsd-register-entry]]     | 直せば合格 | 8 状態・43 遷移・現行制約の表は `src/register/` と合う。個票の `status` の連動が書かれていない（F-01）。F-12 も直す                                                   |
| [[stsd-routine-run]]        | 直せば合格 | 状態値・集約・busy・lease は `src/routine/routine.ts` と合う。流し直さないスキップの列挙に、待ち時間の超過が無い（F-13）                                              |
| [[stsd-task-execution]]     | 直せば合格 | 再生順・操作の可否・担当アクターは `src/exec/events.ts` と合う。`T-06` を記録しない場合の列挙が足りない（F-05）。F-06・F-07・F-15 も直す                              |
| [[cdt-deliverable-kind]]    | 合格       | 3 値は `dct.schema.yaml`・`dct-plan.schema.yaml`・`sch-strategy.schema.yaml`・`DctKind` と過不足なく合う。計画への展開と採点の記述も実装と合う。指摘なし              |
| [[cdt-exec-mode]]           | 合格       | `mode` の 2 値と `execution` の 2 値は schema と型に合う。既定値と `human` の扱いも実装と合う。軽い指摘 1 件（F-16）                                                  |
| [[cdt-register-type]]       | 合格       | 9 値は `ItemType` と `VALID_TYPES` に過不足なく合う。終端の説明は `stsd-register-entry` と合う。軽い指摘 1 件（F-17）                                                 |
| [[cdt-role]]                | 合格       | 8 つのコードと正式名称は `STANDARD_ROLES` と合う。使えるコードが標準と `pm-roles.yaml` の和集合である点も実装と合う。指摘なし                                         |
| [[cdt-routine-action-kind]] | 合格       | 2 値は `routine.schema.yaml` と `RoutineActionKind` に合う。旧区分の拒否と `args` の制約も実装と合う。軽い指摘 1 件（F-18）                                           |

「確定できない」とした文書はない。

### 5.3. 指摘

| No   | 文書                                      | 章                                               | 何が誤りか                                                                                                                                                                                                                                                                                                                   | 根拠                                                                                                                           | 直し方                                                                                                                                                                                              | 重さ |
| ---- | ----------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| F-01 | `stsd-deliverable`・`stsd-register-entry` | 適用範囲、状態遷移（`T-02`〜`T-04`）／状態の判定 | `register close` は、本文に未記入の目印が無い個票の `specdojo.status` を `ready` にし、`register reject` は `deprecated` にする。runner の自動の完了（`T-11`）でも起きる。`register reopen` は戻さない。`T-02`「人間が判断し、agent は昇格させない」、`T-03`「新しい正本と移行案内」と合わず、どちらの文書にも書かれていない | `src/register/transition-commands.ts` 171・228 行、`src/register/update.ts` の `updateTicketStatusForItem`                     | 実装を正とする（今の運用がこの動きに依っている）。`stsd-deliverable` の適用範囲に、個票の `status` は登録操作に連動すると書き、`stsd-register-entry` の「状態の判定」にも 1 文足す。位置づけは J-01 | 重い |
| F-02 | `stsd-deliverable`                        | frontmatter、未決事項の 1 行目                   | `based_on` の `prj-0001:bdd-deliverable` は存在しない ID で、実在するのは `bdd-deliverable` である。未決事項は「未作成」と書くが、辞書は在り、`status` の項目が本書を正本として参照している                                                                                                                                  | `bdd-deliverable.yaml` の `id` と「文書成熟度」の項目                                                                          | 辞書を正とする。`based_on` を `bdd-deliverable` にし、「未作成」を消して、残る論点（種類ごとの受入条件・証跡）だけを残す                                                                            | 重い |
| F-03 | `stsd-deliverable`                        | 未決事項の 3 行目                                | 決定時期が「本定義の確定前」で、`ready` にすると記述が自己矛盾する                                                                                                                                                                                                                                                           | 本書の未決事項、PJR-M6XM の D-15                                                                                               | 決める時機を「降格・復帰が初めて必要になったとき」などに書き換える                                                                                                                                  | 軽い |
| F-04 | `stsd-deliverable`                        | 状態遷移の冒頭、未決事項の 2 行目                | 「機械的に強制されるとはみなさず」「検証する実装は確認できていない」とあるが、exec の commit は agent による `ready` への昇格を拒否する                                                                                                                                                                                      | `src/exec/worktree-ops-commit.ts` の `readyPromotedPaths`（205〜254 行）                                                       | `T-02` の補足に足し、未決は `T-03`〜`T-06` と人の直接の編集に絞る                                                                                                                                   | 軽い |
| F-05 | `stsd-task-execution`                     | 状態遷移の共通条件（`T-06`）                     | 「次の 2 つの場合には記録しない」と verdict を読めない場合だけを挙げるが、grade が再試行後も失敗、保留の verdict（`grade-stale`・`grade-unavailable`・`changed-during-review`）、review 中の対象の変更でも、runner は完了にせず中断にする                                                                                    | [[br-execution-result-judgment]] の `R-02` 項 1・2 と `R-03`、`src/exec/review-completion.ts` の `reviewCompletionBlockReason` | 業務ルールを正とする（`ready` で、実装と合う）。列挙に足すか、review の完了の可否は `R-02`〜`R-04` を正本と書いて列挙をやめる                                                                       | 重い |
| F-06 | `stsd-task-execution`                     | frontmatter                                      | `based_on` の `prj-0001:bdd-exec-state`・`prj-0001:bdd-exec-event` は存在しない ID である。本文の wikilink は修飾なしで正しい                                                                                                                                                                                                | `bdd-exec-state.yaml`・`bdd-exec-event.yaml` の `id`                                                                           | project の修飾を外す                                                                                                                                                                                | 軽い |
| F-07 | `stsd-task-execution`                     | 状態の判定（互換の扱い）                         | 再生は遷移を検証しない。完了・中止への `cancel` は中止になり、`claim`・`complete`・`block` は遷移元を問わず効く。本書は実行中・中断中からの `cancel` しか書いていない                                                                                                                                                        | `src/exec/events.ts` の `foldEventsToState`                                                                                    | 互換の扱いに「図表にない並びの記録も、イベントの種類どおりに再生する」と 1 文足す                                                                                                                   | 軽い |
| F-08 | `stsd-job-run`                            | 状態遷移（結果の通知の規則）                     | command の段を持つ Job が project の lock の待ち時間を超えると、実行せずに失敗を記録し、事前判定も省く。この経路が規則に無い                                                                                                                                                                                                 | [[br-routine-action-routing]] の `R-04`、`src/exec/run/job-lock.ts` 76 行、`src/exec/run/job.ts` 774 行                        | 業務ルールを正とする。規則の箇条書きに 1 行足す                                                                                                                                                     | 軽い |
| F-09 | `stsd-job-run`                            | 状態遷移（結果の通知の規則）                     | コマンドの作業の結果を選ぶのは `src/exec/run/job-command.ts` で、本書が挙げる `src/exec/run/job.ts` ではない                                                                                                                                                                                                                 | `src/exec/run/job-command.ts` 194〜201・268〜275 行                                                                            | 根拠のファイルに `job-command.ts` を足す                                                                                                                                                            | 軽い |
| F-10 | `stsd-job-run`                            | 状態遷移（表に現れない記録）、末尾               | 止める処理が、状態を変えずに最新の試行の理由へ停止の理由を追記する。この記録と、そのテストが書かれていない                                                                                                                                                                                                                   | `src/job/job.ts` の `recordJobRunStop`、`tests/src/job/run-stop.test.ts`                                                       | 「表に現れない記録の扱い」に 1 行足し、テストの一覧に足す                                                                                                                                           | 軽い |
| F-11 | `stsd-job-run`                            | 再試行（`T-06`）                                 | 事前判定を再実施しないのは `T-07` だけでなく `T-06` も同じだが、`T-07` にしか書いていない                                                                                                                                                                                                                                    | `src/job/job.ts` の `materializeJobRun`（`!existingRun` の条件）                                                               | `T-06` の補足にも書く                                                                                                                                                                               | 軽い |
| F-12 | `stsd-register-entry`                     | 現行制約との対応                                 | `register reject`・`register defer` は `note` のほか `handoff` も拒否し、`start`・`wait`・`review` も `handoff` を拒否する。表は `note` しか挙げていない                                                                                                                                                                     | `src/register/item.ts` の `ITEM_TYPE_ALLOWED_STATUSES`、`src/register/update.ts` 102 行                                        | 表の制約に `handoff` を足す                                                                                                                                                                         | 軽い |
| F-13 | `stsd-routine-run`                        | busy の流し直し                                  | 流し直さないスキップとして、Job の前提条件と `missed_run: skip` だけを挙げる。待つ Job が待ち時間を超えた回も流し直さないと決まっているが、書かれていない                                                                                                                                                                    | PJR-M6XM の D-12、[[br-routine-action-routing]] の `R-04` と判定例 3                                                           | 決定と業務ルールを正とする。同じ文に待ち時間の超過を足す                                                                                                                                            | 重い |
| F-14 | `stsd-routine-run`                        | due 判定と実行機会の選択                         | 「更新が 30 秒止まった lock」は持ち主の情報を持つ lock だけで、0.21.0 までの lock は 1 時間で古いとみなす                                                                                                                                                                                                                    | `src/routine/routine.ts` の `ROUTINE_LEGACY_LOCK_STALE_MS` と `acquireRoutineLock`                                             | 旧形式の lock の扱いを 1 句足す                                                                                                                                                                     | 軽い |
| F-15 | `stsd-task-execution`                     | 決定事項と確定の条件                             | 「140 で人間が承認した後に行う」の「140」が何を指すか読み取れず、`ready` にした後は古い記述になる                                                                                                                                                                                                                            | 本書の末尾                                                                                                                     | `ready` にするときに、この行を消す                                                                                                                                                                  | 軽い |
| F-16 | `cdt-exec-mode`                           | 概要（適用範囲）、作業モードの選定               | 対象を計画タスクとするが、同じ 2 値は登録項目の実行の plan と、agent が行う Job の `task.mode` でも使う。Job は `command` だけが別の値と書かれ、`edit`・`review` の Job がこの分類か読み取れない                                                                                                                             | `docs/specdojo/schemas/v1/job.schema.yaml` 128〜129 行、`exec-plan-frontmatter.schema.yaml` 75 行                              | 適用範囲に 1 文足す                                                                                                                                                                                 | 軽い |
| F-17 | `cdt-register-type`                       | 概要、関連仕様との関係                           | 「第4章の状態定義」「第1章の辞書」と章番号で指し、自文書の章か相手の文書の章かを誤って読める                                                                                                                                                                                                                                 | 本書の該当箇所、`.github/instructions/markdown.instructions.md` の「見出し階層と番号付け」                                     | 章タイトルと文書名（`stsd-register-entry`・`bdd-register-entry`）で書く                                                                                                                             | 軽い |
| F-18 | `cdt-routine-action-kind`                 | 処理の種類の選定                                 | `job` の付随項目に、互換用の `commit` が無い                                                                                                                                                                                                                                                                                 | `docs/specdojo/schemas/v1/routine.schema.yaml` の `jobAction.commit`、`src/routine/definition.ts` の `parseRoutineAction`      | 「互換用の `commit` は新しい定義で使わない」と 1 句足す                                                                                                                                             | 軽い |
| F-19 | `stsd-register-entry`                     | 後続検証へ渡す判定基準                           | 「全 T-ID との対応は未照合である」が残り、どの遷移にテストが無いかが分からない                                                                                                                                                                                                                                               | 本書の該当箇所、`tests/src/register/`                                                                                          | `ready` の後でよい。照合を別の項目にし、その ID を書く                                                                                                                                              | 軽い |

重い指摘は F-01・F-02・F-05・F-13 の 4 件である。

文書どうしの食い違いと、正しいとする側:

- F-02・F-06: 辞書の `id` を正しいとする。ファイルが実在し、ほかの文書の wikilink も修飾なしの ID で書かれている。
- F-05・F-08・F-13: 業務ルール（`br-execution-result-judgment`・`br-routine-action-routing`）を正しいとする。どちらも `ready` で、実装と合い、F-13 は決定（D-12）にも合う。
- F-01: 2 つの状態定義のどちらも書いていない動きで、実装だけが持つ。文書を実装に合わせるのを勧めるが、位置づけは J-01 で人が決める。

### 5.4. 判断が要ること

| No   | 決めること                                                             | 選べる案                                                                                                                                                                    | お勧めと理由                                                                                | 決まらないと `ready` にできないか                                                                                          |
| ---- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| J-01 | 登録操作が個票の `status` を変える動き（F-01）の位置づけ               | A: 今の動きを認め、`stsd-deliverable` に個票の例外として書く。B: 個票を `stsd-deliverable` の対象外にする。C: 実装を直し、`register close`・`reject` で `status` を変えない | A。実装を変えずに済み、個票は運営の記録（`control`）で、完了の記録が確定に当たる            | `stsd-deliverable` と `stsd-register-entry` はできない。ただし、未決として今の動きを当面の扱いに書けば、決定の前でもできる |
| J-02 | 再開した個票の `status` を戻すか                                       | A: 戻さない（今のまま）。B: `register reopen` で `draft` に戻す                                                                                                             | A。降格は人が個別に判断すると `stsd-deliverable` が決めている                               | できる。J-01 の記述に含めて書く                                                                                            |
| J-03 | `stsd-register-entry` の `M-01`（業務図にない CLI の操作の採否）の起票 | A: 図表を業務の規則とし、CLI は制限しないと決める。B: CLI を制限する変更要求を出す                                                                                          | A。type 別の終了先を CLI で制限しない決定（PJR-AE64 の 6、PJR-Q4KD の 8）と同じ考え方になる | できる。当面の扱いが書いてある（PJR-M6XM の D-15）。本文が「起票と日程は未設定」と書くので、起票だけは要る                 |

### 5.5. 残る未決の印

| 文書                  | 残る印              | `ready` にした後に困るか                                                                                           |
| --------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `stsd-deliverable`    | 未決 3 件           | 1 行目は事実と違うので困る（F-02）。3 行目は決定時期だけ困る（F-03）。2 行目は当面の扱いがあり困らない             |
| `stsd-job-run`        | 未決 2 件           | 困らない。どちらも当面の扱い（人が終了を確かめて再実行する、成功から処理不要への記録し直しだけを使う）が書いてある |
| `stsd-register-entry` | 未決 1 件（`M-01`） | 困らない。当面は遷移表を業務の基準とすると書いてある。起票は要る（J-03）                                           |
| `stsd-routine-run`    | なし                | 困らない                                                                                                           |
| `stsd-task-execution` | なし                | 印は無いが、昇格の時機を書いた行が古くなる（F-15）                                                                 |
| コード定義の 5 文書   | なし                | 困らない                                                                                                           |

### 5.6. 残課題

- 指摘の反映は、この項目では行っていない。文書を直す項目を別に起こす。
- F-01 の位置づけ（J-01・J-02）と、`M-01` の起票（J-03）は人が決める。
- この個票の「関連ドキュメント」の章は、executor が書ける範囲の外のため、記入案内のままである。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 10 文書の判定・根拠つきの指摘 19 件（重い 4）・決めること 3 件がそろい、文書を変えていないことを確かめた。
- 直しは後続の項目で行う。決めること（J-01〜J-03）は indie に聞く。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
