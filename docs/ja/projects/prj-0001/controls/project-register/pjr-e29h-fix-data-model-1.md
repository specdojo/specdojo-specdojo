---
specdojo:
  id: prj-0001:pjr-e29h-fix-data-model-1
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T02:52:48Z"
  completed_at: "2027-01-02T03:11:05Z"
  conclusion: 状態とコードの定義の 8 文書を、指摘 19 件に沿って直した
  derived_from:
    - PJR-4CHX
---

# PJR-E29H 状態とコードの定義の 10 文書を、Fable の指摘に沿って直す

## 1. 概要

PJR-4CHX の指摘 F-01〜F-19 を直す。人が決めること（J-01〜J-03）は変えない

## 2. 入力

- PJR-4CHX の対応結果の「指摘」の表と「文書どうしの食い違いと、正しいとする側」
- J-01・J-02 は indie がこれから決める。F-01 は、今の実装の動きを当面の扱いとして両方の文書に書き、位置づけを `_UNDECIDED_`（決める人: PO、決める時機: この 2 文書を ready にする前）として残す
- F-15 は、古くなる行を今消す。F-19 は照合を別の項目にするので、本文は「未照合の遷移がある」と分かる形に直し、項目の ID は書かない

## 3. 完了条件

- F-01〜F-19 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- F-05 の直しで、`stsd-task-execution` と `br-execution-result-judgment` の完了を止める条件がそろっている。
- 同じことを書いているほかの文書で、新しい食い違いを作っていない。`ready` の文書を変えた場合は、変えた箇所と理由が表にある。
- J-01〜J-03 に当たる点は、決めずに残してある。型と文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                  |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------- |
| 1   | 指摘を直す                     | DEV  | done | F-01〜F-19 の 19 件を 8 文書に反映した                                                |
| 2   | 関わる文書の食い違いを確かめる | DEV  | done | `src/`・業務ルール・CDFD・BPS・運用ガイド・型と照らした。`ready` の文書は変えていない |

## 5. 対応結果

### 5.1. 実施内容

- 指摘 19 件をすべて直した。直す前に 1 件ずつ根拠の文書と `src/` の実装を読み、誤りの指摘は無かった。
- 変えたのは specdojo-cli の `docs/ja/product/010-business-specs/020-data-model/` の 8 文書である。`cdt-deliverable-kind` と `cdt-role` は指摘が無いため変えていない。
- 文書と型の `status`、`ready` の文書、`src/`、schema は変えていない。

### 5.2. 指摘ごとの対応

| No   | 直した文書と章                                                                                        | 対応                                                                                                                                                                                                                                       |
| ---- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| F-01 | [[stsd-deliverable]] の「適用範囲」「未決事項」、[[stsd-register-entry]] の「状態の判定」「未決事項」 | 今の実装の動き（`register close` は `ready`、`register reject` は `deprecated`、`register reopen` は戻さない）を当面の扱いとして書いた。位置づけは両方に `_UNDECIDED_`（決める人: PO、決める時機: この 2 文書を `ready` にする前）で残した |
| F-02 | `stsd-deliverable` の frontmatter と「未決事項」                                                      | `based_on` を `bdd-deliverable` にした。「未作成」を消し、残る論点を辞書の `_UNDECIDED_` と同じ「種類ごとの受入条件と、`ready` にした判断の証跡の残し方」にした。辞書の仕様策定時としていた決定時期も直した                                |
| F-03 | `stsd-deliverable` の「未決事項」                                                                     | 決定時期を「降格・復帰・読み替えのいずれかが初めて必要になったとき」にした                                                                                                                                                                 |
| F-04 | `stsd-deliverable` の「状態遷移」「未決事項」                                                         | agent による `ready` への昇格は commit の前に止まることを `T-02` に足し、検証の未決を人の直接の編集と `T-03`〜`T-06` に絞った                                                                                                              |
| F-05 | [[stsd-task-execution]] の「状態遷移」の共通条件                                                      | 2 つの場合と verdict を読めない場合の列挙をやめ、runner が完了を止める条件は [[br-execution-result-judgment]] の `R-02`〜`R-04` を正本と書いた。人の確定のタスクの定義と、差し戻しの規則は残した                                           |
| F-06 | `stsd-task-execution` の frontmatter                                                                  | `based_on` の 2 件から project の修飾を外した                                                                                                                                                                                              |
| F-07 | `stsd-task-execution` の「状態の判定」（互換の扱い）                                                  | 図表にない並びの記録も、イベントの種類どおりに再生することを、種類ごとの結果とともに足した                                                                                                                                                 |
| F-08 | [[stsd-job-run]] の「状態遷移」（結果の通知の規則）                                                   | 実行ロックの待ち時間を超えた場合の扱いを 1 行足した                                                                                                                                                                                        |
| F-09 | `stsd-job-run` の「状態遷移」                                                                         | コマンドの作業の結果を選ぶファイルとして `src/exec/run/job-command.ts` を足した                                                                                                                                                            |
| F-10 | `stsd-job-run` の「状態遷移」（表に現れない記録）と末尾のテストの一覧                                 | 止めた理由の追記の扱いと、`run-stop.test.ts` を足した                                                                                                                                                                                      |
| F-11 | `stsd-job-run` の「再試行」                                                                           | 事前判定を再実施しないことを `T-06` の補足にも書いた                                                                                                                                                                                       |
| F-12 | `stsd-register-entry` の「現行制約との対応」                                                          | `start`・`wait`・`review`・`reject`・`defer` が `handoff` を拒否することを足した。同じ検査が効く `reopen`（起票済み以外への再開を拒否）と、表の後の文の例外も合わせた                                                                      |
| F-13 | [[stsd-routine-run]] の「busy の流し直し」                                                            | 流し直さないスキップに、実行ロックの待ち時間の超過を足した                                                                                                                                                                                 |
| F-14 | `stsd-routine-run` の「due 判定と実行機会の選択」                                                     | 0.21.0 までの形式の lock は、更新が 1 時間止まったときに回収することを足した                                                                                                                                                               |
| F-15 | `stsd-task-execution` の「決定事項」                                                                  | 古くなる行を消し、章名を「決定事項と確定の条件」から「決定事項」にした。この章名を指す文書は無い                                                                                                                                           |
| F-16 | [[cdt-exec-mode]] の「概要」（適用範囲）                                                              | 同じ 2 値を登録項目の実行の plan と、agent が行う Job の `task.mode` でも使うことを足した                                                                                                                                                  |
| F-17 | [[cdt-register-type]] の「概要」「関連仕様との関係」                                                  | 章番号の参照を、[[stsd-register-entry]] と [[bdd-register-entry]] へのリンクに直した                                                                                                                                                       |
| F-18 | [[cdt-routine-action-kind]] の「処理の種類の選定」                                                    | 互換用の `commit` は新しい定義で使わないことを足した                                                                                                                                                                                       |
| F-19 | `stsd-register-entry` の「後続検証へ渡す判定基準」                                                    | テストは遷移 ID と対応付けておらず、未照合の遷移があると分かる文にした                                                                                                                                                                     |

### 5.3. 食い違いの確かめ

- F-05: `br-execution-result-judgment` の `R-02`（評価の失敗、保留の verdict、`incomplete`、verdict が無いか読めない）・`R-03`・`R-04` と、`src/exec/review-completion.ts` に合う。`stsd-task-execution` の `T-06` を参照する [[bps-task-completion]] と [[cdfd-exec-cycle]] の記述とも食い違わない。
- F-01: [[specdojo:pjr-rulebook]] の「個票 status の遷移基準」と [[specdojo:register-operation-guide]] の記述に合う。
- F-08・F-13: [[br-routine-action-routing]] の `R-04` と判定例 3 に合う。
- `specdojo catalog validate --project prj-0001` は成功した。出た警告は、廃止した文書を指すカタログの項目のもので、今回の変更とは関係しない。

### 5.4. 残課題

- PJR-4CHX の J-01・J-02 は `_UNDECIDED_` で残し、J-03（`M-01` の起票）も決めずに残した。J-01・J-02 が決まったら、F-01 で書いた 2 文書の当面の扱いと未決を直す。
- F-19 の照合（どの遷移にテストが無いか）は別の項目で行う。
- 対象外の `cdsd-execution` の `based_on` にも、F-06 と同じ、実在しない `prj-0001:bdd-*` の ID が 7 件ある。この項目では直していない。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 8 文書の差分を読み、指摘 19 件の対応と合うことを確かめた。J-01・J-02 は決めずに `_UNDECIDED_` で残っている。`status` と型は変わっていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-4chx-fable-review-data-model-1]]、[[br-execution-result-judgment]]、[[br-routine-action-routing]]
- 影響先: [[stsd-deliverable]]、[[stsd-job-run]]、[[stsd-register-entry]]、[[stsd-routine-run]]、[[stsd-task-execution]]、[[cdt-exec-mode]]、[[cdt-register-type]]、[[cdt-routine-action-kind]]
