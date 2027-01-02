---
specdojo:
  id: prj-0001:pjr-a5ge-recheck-data-model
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
  registered_at: "2027-01-02T04:54:00Z"
  completed_at: "2027-01-02T05:14:14Z"
  conclusion: 前回の指摘 37 件はすべて直り、29 文書は ready にできる。残る 3 文書は、未決の印に決める人と時機を足せばできる
  derived_from:
    - PJR-2F91
---

# PJR-A5GE データモデルの直した所を見直し、ready にできるかを判定する

## 1. 概要

前回の見直しの後に変わった所と、そこから影響を受ける所を、実装・決定と照らし、32 文書を ready にできるかを判定する

## 2. 入力

- 前回の見直し: PJR-4CHX（状態の定義 7 文書）と PJR-QK63（データモデル 25 文書）の対応結果
- その後の直し: PJR-E29H・PJR-F32E・PJR-YFVA・PJR-BF4D（cli の feature/acceptance-checks）と、決定 PJR-69MN

## 3. 完了条件

- 前回の指摘のうち、直すとしたものがすべて直っているかを、指摘の ID ごとに書いてある。
- 前回の見直しの後に変わった所を、実装（`src/`・schema・型）と決定に照らして読み、食い違いが無いか、あれば重さ（blocker・major・minor）と直し方を書いてある。
- 32 文書それぞれに、`ready` にできるか、できないなら理由を書いてある。`ready` を妨げる目印（`_TODO_`、決める人・時機の無い `_UNDECIDED_`）が残っていないことも確かめてある。
- 直しはこの項目の範囲では、意味を変えない誤記だけとする。`status` は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                                     |
| --- | ------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------- |
| 1   | 前回の指摘と変更を照らす | QE   | done | 指摘 37 件（19＋18）はすべて直っている。見直しの後の変更に、実装・決定との食い違いは無い |
| 2   | 文書ごとに判定する       | QE   | done | 32 文書のうち 29 は `ready` にできる。3 文書は、決める人も時機も無い未決の印が残る       |

## 5. 対応結果

### 5.1. 実施内容

- 対象は specdojo-cli の `docs/ja/product/010-business-specs/020-data-model/` の 32 文書（`stsd-*` 5、`cdt-*` 5、`ccd-*` 3、`cdsd-*` 3、`bdd-*` 16）である。入力は「7 文書と 25 文書」と書くが、前回の見直しの実際の内訳は PJR-4CHX が 10 文書、PJR-QK63 が 22 文書である。
- 前回の見直しの前（`b9b8e04b`）から今の HEAD（`a6ae6e20`）までの、この置き場の差分（25 文書）をすべて読んだ。変わっていない 7 文書（`cdt-deliverable-kind`・`cdt-role`・`cdsd-planning`・`bdd-exec-event`・`bdd-exec-state`・`bdd-job-run`・`bdd-schedule-strategy`）は、目印とキーだけを確かめ、全文は読み直していない。
- 直した記述を、次の実装・schema・決定に照らした。パスは specdojo-cli のリポジトリルートからの相対パスである。
  - 個票の `status`: `src/register/update.ts`（`updateTicketStatusForItem`・`ticketBodyHasTodo`）、`src/register/transition-commands.ts`、`src/exec/run/register-post-review.ts`、`src/register/item.ts`（`ITEM_TYPE_ALLOWED_STATUSES`）、`pjr-rulebook` の「個票 status の遷移基準」。
  - 実行と Job: `src/exec/events.ts`（`foldEventsToState`）、`src/job/job.ts`（`recordJobRunStop`）、`src/exec/run/job-lock.ts`、`br-execution-result-judgment` の `R-02`〜`R-04` と判定例。
  - 定期処理: `src/routine/routine.ts`（`settleRoutineSkip`・`executeRoutineActions`）、`src/routine/definition.ts`（`RoutineActionResult`）。
  - キー: `exec-evidence.schema.yaml`・`pipeline-state.schema.yaml`、`src/exec/evidence.ts`、16 の辞書の `key_fields` の一覧と 3 つの概念クラス図の辞書対応。
  - 設定と schema: `specdojo-config.schema.yaml`、`exec-result-frontmatter.schema.yaml`（`block_reason`）、`src/exec/types.ts`（`paths`）、`src/exec/task-repos.ts`、`src/git/guarded-push.ts`。
  - 対応プロセス: `cdfd-overview` の「プロセス領域」の名称と ID。
- 決定は PJR-69MN の 1〜5 と、PJR-M6XM の D-12・D-15 に照らした。
- 確かめていないこと: `index broken-refs` は executor の権限で流せなかった。代わりに、32 文書の project 修飾の参照がすべて project の文書（個票・議事録など）を指し、プロダクト文書を修飾した参照が無いことを `grep` で確かめた。PJR-QK63 の F-14 の読込の経路（`src/exec/agent-config.ts`）は読み直さず、schema の列挙 14 個と辞書の 14 個が合うことだけを見た。
- 文書は 1 つも変えていない。意味を変えない誤記は見つからなかった。`status` は 32 文書とも `draft` のままである。

### 5.2. 前回の指摘の対応

PJR-4CHX の指摘（状態とコードの定義）。19 件すべて直っている。

| No   | 直っているか | 確かめたこと                                                                                                                                      |
| ---- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-01 | 直っている   | 2 文書が、登録簿のコマンドによる個票の `status` の変更を正規の動きと書き、基準を `pjr-rulebook` に置く。再開で戻さない。未決の印は無い（決定 1）  |
| F-02 | 直っている   | `stsd-deliverable` の `based_on` は `bdd-deliverable`。「未作成」は無い                                                                           |
| F-03 | 直っている   | 決定時期が「降格・復帰・読み替えのいずれかが初めて必要になったとき」                                                                              |
| F-04 | 直っている   | `T-02` に、agent による昇格を commit の前に止めること（`sf-execution-guard` の `G-12`）がある。未決は人の直接の編集と `T-03`〜`T-06` に絞ってある |
| F-05 | 直っている   | `T-06` を記録しない条件は `br-execution-result-judgment` の `R-02`〜`R-04` を正本とし、`incomplete` の例外だけを書く。判定例 8〜10・12 と合う     |
| F-06 | 直っている   | `stsd-task-execution` の `based_on` に project の修飾は無い                                                                                       |
| F-07 | 直っている   | 図表にない並びの再生の書き方が `foldEventsToState` と合う（`claim`・`unblock`・`block`・`complete`・`cancel`・`release`・`reopen` の 7 種とも）   |
| F-08 | 直っている   | 実行ロックの待ち時間の超過の行がある。`job-lock.ts` の動きと合う                                                                                  |
| F-09 | 直っている   | `job-command.ts` が根拠に足してある                                                                                                               |
| F-10 | 直っている   | 止めた理由の追記の行と `run-stop.test.ts` がある。`recordJobRunStop` は `state` と試行の `status` を変えない                                      |
| F-11 | 直っている   | `T-06` の補足にも、事前判定を再実施しないと書いてある                                                                                             |
| F-12 | 直っている   | `start`・`wait`・`review`・`reject`・`defer` の `handoff` の拒否と、`reopen` の制約がある。`handoff` が取れる状態は `open`・`done` だけで、合う   |
| F-13 | 直っている   | 流し直さないスキップに、待ち時間の超過がある（D-12）                                                                                              |
| F-14 | 直っている   | 0.21.0 までの形式の lock を 1 時間で回収することがある                                                                                            |
| F-15 | 直っている   | 「140 で人間が承認した後」の行は無い                                                                                                              |
| F-16 | 直っている   | `cdt-exec-mode` の適用範囲に、登録項目の plan と Job の `task.mode` がある                                                                        |
| F-17 | 直っている   | 章番号の参照が、`stsd-register-entry`・`bdd-register-entry` へのリンクになっている                                                                |
| F-18 | 直っている   | 互換用の `commit` は新しい定義で使わないとある                                                                                                    |
| F-19 | 直っている   | テストと遷移 ID が未照合であることが分かる文になっている。照合そのものは残る（`ready` の後でよいと前回判定）                                      |

PJR-QK63 の指摘（概念・構造・項目）。18 件すべて直っている。

| No   | 直っているか | 確かめたこと                                                                                                                                                   |
| ---- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-01 | 直っている   | `precondition` が busy と lease 以外のスキップと書いてある。`settleRoutineSkip` は busy でなければ `precondition` とする（決定 5）                             |
| F-02 | 直っている   | 統合は現在のブランチ、push の範囲の判定では `develop` と、2 つの辞書が書き分けている。`task-repos.ts`・`guarded-push.ts` と合う（決定 5）                      |
| F-03 | 直っている   | `cdsd-sharing` の対応プロセスが `cdfd-overview` の名称と ID になっている                                                                                       |
| F-04 | 直っている   | `ccd-sharing` の 3 点に PJR-5XVR と、決める人（PO）・時機がある。PJR-5XVR は起票済みで、同じ 3 点を扱う（決定 4）                                              |
| F-05 | 直っている   | `bdd-report-record` の仮定に PJR-5XVR と、決める人・時機がある（決定 4）                                                                                       |
| F-06 | 直っている   | `cdsd-execution` の `based_on` の 7 件に project の修飾は無い                                                                                                  |
| F-07 | 直っている   | `cdsd-execution` の対応プロセスが `cdfd-overview` の名称と ID になっている                                                                                     |
| F-08 | 直っている   | 実行 event の行に `--records-only` があり、2 つのオプションの範囲を分けて書いてある                                                                            |
| F-09 | 直っている   | 登録簿一覧行のキーが `path`・`id` で、`ccd-sharing` の辞書対応と合う（決定 2）                                                                                 |
| F-10 | 直っている   | 検証結果のキーが親の `task_id`・`run_id` と `source`・`repo`・`command`、委任処理の段が `routine_id`・`index`。`ccd-task-execution` の仮定の印は無い（決定 2） |
| F-11 | 直っている   | 未照合の行は無く、循環がエラーになることが整合性確認にある                                                                                                     |
| F-12 | 直っている   | 参照先が無くても警告で通る参照が書いてある                                                                                                                     |
| F-13 | 直っている   | 「未作成」は無い                                                                                                                                               |
| F-14 | 直っている   | 辞書の ID は 14 個で、設定の schema の列挙にも 3 つが入った（PJR-YFVA）。食い違いの説明は無い                                                                  |
| F-15 | 直っている   | `routine` は実行機会の印だけと書き、`-reports` のブランチがある                                                                                                |
| F-16 | 直っている   | `bdd-register-entry` が、完了と却下で値が変わり再開で戻さないと書く。条件は `stsd-register-entry` の「状態の判定」を指す                                       |
| F-17 | 直っている   | 未決の印 4 か所は、schema と型を直して消えた（決定 3、PJR-YFVA）。result の schema に `block_reason`、型に `paths` がある                                      |
| F-18 | 直っている   | 2 つの辞書の未決の印に、決める時機がある                                                                                                                       |

人が決めるとした点（PJR-4CHX の J-01〜J-03、PJR-QK63 の J-01〜J-05）は、PJR-69MN の 1〜5 で決まり、すべて文書に反映されている。J-03 は PJR-0CJZ として起票済みである。

### 5.3. 見直しの後に変わった所の食い違い

実装・決定と食い違う記述は無く、blocker は無い。見つかったのは、未決の印の書き方（N-01〜N-06）と、直しの後に古くなった記述・書き足すとよい点（N-07〜N-10）である。重さは、`ready` を妨げるものを major、妨げないものを minor とした。

| No   | 重さ  | 文書                             | 何が問題か                                                                                                                                                                                                        | 直し方                                                                                                             |
| ---- | ----- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| N-01 | major | `cdsd-sharing`                   | 「確認事項と変更影響」の `_UNDECIDED_` 2 件（費用・作業記録の記録単位と保管先、監視結果の保管先・保持期間）に、決める人も時機も無い。本文が「担当は決まっていない」「登録簿の項目はまだない」と書く               | 決める人と時機を人が決めて 1 句ずつ足す。または PJR-5XVR と同じく質問として起票し、ID を書く                       |
| N-02 | major | `cdsd-planning`                  | 「確認事項と変更影響」の `_UNDECIDED_`（更新内容を確認する担当 Role code）に、決める人も時機も無い                                                                                                                | N-01 と同じ                                                                                                        |
| N-03 | major | `stsd-job-run`                   | 「未決事項」の `_UNDECIDED_` 2 件に決める人が無く、決定時期が「再試行・復旧方針の合意時」「結果訂正方針の合意時」で、決めることそのものを時機にしている                                                           | 決める人を足し、時機を出来事で書く（例: 実行中のまま残った試行が初めて見つかったとき、結果の訂正が初めて要るとき） |
| N-04 | minor | `ccd-task-execution`             | 「未解決事項」の `_UNDECIDED_`（実行タスクと run を辞書に定義するか）に、決める人（BA が ARC と）はあるが時機が無い                                                                                               | 時機を 1 句足す                                                                                                    |
| N-05 | minor | `stsd-deliverable`               | 「未決事項」の 2・3 行目に、決定時期はあるが決める人が無い。1 行目は PO と書く                                                                                                                                    | 決める人を 1 句足す                                                                                                |
| N-06 | minor | `bdd-report-record`              | 進捗報告の `period_start` の `_UNDECIDED_`（週次以外の初回の開始日）に、時機はあるが決める人が無い                                                                                                                | 決める人を 1 句足す                                                                                                |
| N-07 | minor | `cdsd-execution`                 | 「確認事項と変更影響」の申し送りが「辞書側の schema と実装の食い違い（`_UNDECIDED_`）は各辞書で判断する」と書くが、その印は PJR-YFVA で schema と型を直して消えた。今はどの辞書にも、この種類の印は無い           | この 1 文を消す                                                                                                    |
| N-08 | minor | `bdd-exec-plan-result`           | タスク起点の `job` を「対象または変更範囲を持つ」と書くが、変更範囲を表す `paths` が項目に無い。未決の印が `paths` に触れていたが、印と一緒に説明も消えた                                                         | 実行計画の項目に `paths` を 1 つ足す                                                                               |
| N-09 | minor | `cdsd-execution`・`cdsd-sharing` | 見直しの後に足された検査（`exec records audit`、`index broken-refs`）が「照合手順と受入条件」に無い。今の手順と矛盾はしない                                                                                       | 実行 event・監査履歴の行に `exec records audit`、成果物索引の行に `index broken-refs` を足す。`ready` の後でよい   |
| N-10 | minor | `bdd-exec-state`                 | タスク実行状態と日程計算結果のキーは `task_id`・`id` だけで、同じ形の計画タスク（`bdd-schedule-track`）は `project_id` を足した。`ccd-task-execution` が一つの project の中で識別すると書くため、読み誤りはしない | そろえるなら `project_id` を足す。今のままでもよい                                                                 |

N-01〜N-03 を major としたのは、完了条件の「決める人・時機の無い `_UNDECIDED_`」に当たるためである。3 文書のうち `stsd-job-run` と `cdsd-planning` は、前回の見直しでは「当面の扱いがあり困らない」として合格だった。判定が変わったのは、PJR-M6XM の D-15 が認めるのが「決める人と時機を書いた」印だからで、文書の中身が悪くなったのではない。N-04〜N-06 は片方が欠けるだけで、当面の扱いも書いてあるため minor とした。どこまでを妨げとするかは PO が決める（申し送り）。

型の側の気付き（32 文書の外）: `pjr-rulebook` の「個票 status の遷移基準」は `ready` の条件を「必須節を満たすと判定した時点」と書く。実装は、本文のコードの外に `_TODO_` が 1 つも無いことを条件にする。`stsd-deliverable` は実装のとおりに書いてあり、直す必要は無い。

### 5.4. 文書ごとの判定

`_TODO_` は 32 文書のどこにも、未記入の印としては残っていない（出てくる 4 か所は、`_TODO_` という値や検査の説明である）。`_CONTEXT_` も無い。

| 文書                       | `ready` にできるか | 理由・残る目印                                                                                                   |
| -------------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `stsd-deliverable`         | できる             | 個票の `status` の記述は実装・決定と合う。未決 3 件は時機があり、2 件に決める人が無い（N-05）                    |
| `stsd-job-run`             | できない           | 遷移と規則は実装と合う。未決 2 件に決める人が無く、時機も出来事になっていない（N-03）                            |
| `stsd-register-entry`      | できる             | `status` の連動と `handoff` の制約は実装と合う。未決 1 件（`M-01`）は PJR-0CJZ・PO・時機がある                   |
| `stsd-routine-run`         | できる             | 流し直さないスキップと旧形式の lock は実装・D-12 と合う。目印なし                                                |
| `stsd-task-execution`      | できる             | 完了を止める条件は業務ルールを正本とし、再生の規則は実装と合う。目印なし                                         |
| `cdt-deliverable-kind`     | できる             | 前回合格で、その後変わっていない。目印なし                                                                       |
| `cdt-exec-mode`            | できる             | 足した 1 文は schema と合う。目印なし                                                                            |
| `cdt-register-type`        | できる             | 参照がリンクになった。目印なし                                                                                   |
| `cdt-role`                 | できる             | 前回合格で、その後変わっていない。目印なし                                                                       |
| `cdt-routine-action-kind`  | できる             | 足した 1 句は schema と合う。目印なし                                                                            |
| `ccd-project-planning`     | できる             | 整合性確認の記述は実装と合う。未決 1 件は ARC が決め、時機は参照先の `bdd-deliverables-catalog` にある           |
| `ccd-sharing`              | できる             | 辞書対応はキーと合う。未決 3 件・仮定 1 件は、PJR-5XVR か公開前に PO が決めると書いてある                        |
| `ccd-task-execution`       | できる             | 辞書対応は辞書のキーと合い、仮定の印は無い。未決 1 件に時機が無い（N-04）                                        |
| `cdsd-planning`            | できない           | 前回合格で、その後変わっていない。未決 1 件に決める人も時機も無い（N-02）                                        |
| `cdsd-execution`           | できる             | 対応プロセスと検証の記述は合う。未決の印は無い。古くなった 1 文がある（N-07）。留保 2 件は当面の扱いがある       |
| `cdsd-sharing`             | できない           | 対応プロセスは `cdfd-overview` と合う。未決 3 件のうち 2 件に決める人も時機も無い（N-01）                        |
| `bdd-project-config`       | できる             | 統合先の既定、`routine` のブランチ、親検証の ID 14 個は schema・実装と合う。目印なし                             |
| `bdd-operations-config`    | できる             | 注記と、足したキー（`project_id`・`file_path`）は親のキーと合う。目印なし                                        |
| `bdd-register-entry`       | できる             | 文書成熟度の説明は実装・決定と合う。目印なし                                                                     |
| `bdd-deliverables-catalog` | できる             | 未決 1 件は ARC と時機がある                                                                                     |
| `bdd-schedule-strategy`    | できる             | 前回合格で、その後変わっていない。目印なし                                                                       |
| `bdd-schedule-track`       | できる             | 足したキー（`project_id`）は親の計画のキーと合う。目印なし                                                       |
| `bdd-exec-event`           | できる             | 前回合格で、その後変わっていない。目印なし                                                                       |
| `bdd-exec-state`           | できる             | 前回合格で、その後変わっていない。目印なし。キーの書き方だけ、計画タスクとそろっていない（N-10）                 |
| `bdd-exec-plan-result`     | できる             | 未決の印は schema と型を直して消え、今の schema・型と合う。`paths` の項目が無い（N-08）                          |
| `bdd-exec-evidence`        | できる             | 足したキーと `repo`・`command` の項目は schema と合う。executor の検査に `repo` が無いことも実装と合う。目印なし |
| `bdd-worktree-branch`      | できる             | 統合ブランチの説明は `bdd-project-config`・実装と合う。目印なし                                                  |
| `bdd-routine-definition`   | できる             | スキップの内訳と、段のキー（`routine_id`・`index`）は実装と合う。目印なし                                        |
| `bdd-job-run`              | できる             | 前回合格で、その後変わっていない。目印なし                                                                       |
| `bdd-deliverable`          | できる             | 未決 1 件は PO と時機がある                                                                                      |
| `bdd-derived-view`         | できる             | 登録簿一覧行のキーは概念クラス図と合う。目印なし                                                                 |
| `bdd-report-record`        | できる             | 仮定 1 件と未決 2 件は決める人と時機がある。未決 1 件（初回の開始日）に決める人が無い（N-06）                    |

できるが 29 文書、できないが 3 文書（`stsd-job-run`・`cdsd-planning`・`cdsd-sharing`）である。3 文書は、N-01〜N-03 の 1 句ずつを足せばできる。

### 5.5. 残課題（申し送り）

- N-01〜N-03 の「決める人と時機」は人が決める。決めた後に 3 文書へ書けば、32 文書とも `ready` にできる。決める人と時機の片方だけが欠ける印（N-04〜N-06）を妨げとするかも、PO が決める。
- N-07〜N-10 は、`ready` の前に直すなら別の項目で行う。どれも意味を変える直しのため、この項目では直していない。
- `index broken-refs` は流せていない。`ready` に上げる前に、オーケストレーターが specdojo-cli で流して 0 件を確かめる。
- `ready` への昇格は行っていない。承認の後に人が行う。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 判定と指摘 N-01〜N-10 を読み、未決の印の本文を自分でも確かめた。文書は変わっていない。
- 実施できなかった `index broken-refs` を流した。データモデルの 32 文書に参照切れは無い。project 全体では 179 件（余分な project 名 141、指す先なし 38）で、PJR-44M8 で直す。
- 次に、決める人と時機の案（N-01〜N-06）と、`ready` への昇格を indie に聞く。N-07〜N-10 の直しも、その反映と一緒に行う。

## 6. 関連ドキュメント

- 前回の見直し: [[prj-0001:pjr-4chx-fable-review-data-model-1|PJR-4CHX]]、[[prj-0001:pjr-qk63-fable-review-data-model-2|PJR-QK63]]
- その後の直し: [[prj-0001:pjr-e29h-fix-data-model-1|PJR-E29H]]、[[prj-0001:pjr-f32e-fix-data-model-2|PJR-F32E]]、[[prj-0001:pjr-yfva-align-plan-result-schema|PJR-YFVA]]、[[prj-0001:pjr-bf4d-apply-data-model-decisions|PJR-BF4D]]
- 決定: [[prj-0001:pjr-69mn-data-model-and-follow-up-decisions|PJR-69MN]]
- 残る論点: [[prj-0001:pjr-5xvr-derived-and-report-identity|PJR-5XVR]]、[[prj-0001:pjr-0cjz-register-transitions-outside-diagram|PJR-0CJZ]]
- 親の項目: [[prj-0001:pjr-2f91-fable-review-to-ready|PJR-2F91]]
- `ready` にできないとした文書: [[stsd-job-run]]、[[cdsd-planning]]、[[cdsd-sharing]]
