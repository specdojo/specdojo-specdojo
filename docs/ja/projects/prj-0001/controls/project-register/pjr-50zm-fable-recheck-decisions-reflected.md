---
specdojo:
  id: prj-0001:pjr-50zm-fable-recheck-decisions-reflected
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2027-01-02T00:30:44Z"
  completed_at: "2027-01-02T02:17:06Z"
  conclusion: 14 文書とも ready にできる。22 点の決定はすべて正しく入った。軽い指摘が 5 件ある
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-70QY
    - PJR-PZ06
    - PJR-R9C2
    - PJR-C4YW
    - PJR-4ZVF
  read_only: true
---

# PJR-50ZM 決定を反映した 14 文書と変えた文書を、Fable で見直す

## 1. 概要

決定の反映と実装の直しの後に、14 文書が ready にできるかを Fable が確かめる。文書は変えない

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 対象: 14 文書（bes-index、bps-task-selection-preparation、bps-task-completion、br-actor-assignment、br-execution-result-judgment、br-review-verdict、cdfd-schedule、bes-routine-due、bes-derived-content-requested、br-routine-action-routing、bps-deprecation-storage、br-deprecation-route-selection、bps-parallel-sync-integration、br-branch-integration-direction）と、PJR-70QY・PJR-PZ06 が変えた文書
- 前例と書き方: PJR-8WP9、PJR-V8PM

## 3. 完了条件

- 22 点の決定の 1 件ごとに、文書と実装に正しく入ったか（入った・入っていない・食い違いがある）と、確かめた箇所が表にある。
- 14 文書は全文を読み、「今すぐ `ready` にできる」「直しが要る」「決定の後」のどれかと理由が表にある。残る未決の印には、当面の扱いがあるかを書いてある。
- 変えた文書と、その章を参照する文書に、新しい誤りや食い違いがあるかを書いてある。図は番号と説明の対応も見ている。
- 承認済み（`ready`）の文書に入った変更は、文書ごとに変わった点と、決定どおりかを表にしてある。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                                                                          |
| --- | ------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 決定と実装・文書を照らす       | QA   | done | 22 点とも文書に入っている。実装の直し 3 件（PJR-R9C2・PJR-C4YW・PJR-4ZVF）は文書と合う。食い違いは既知の 1 件（隔離しない実行の理由の上書き） |
| 2   | 14 文書を読んで判定する        | QA   | done | 14 文書とも全文を読んだ。今すぐ `ready` にできる 14、直しが要る 0、決定の後 0。新しい食い違いは軽い 5 件（N-01〜N-05）                        |
| 3   | 確定済みの文書の変更を表にする | QA   | done | `ready` の 19 文書（プロダクト文書 17、ガイド 2）の変更を表にした。どれも決定か、決定に伴う実装の直しのとおり                                 |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `f99733be`（決定の反映と実装の直しを取り込んだ commit）で確かめた。文書の反映は `57d2e048`（PJR-70QY）と `334ca3b1`（PJR-PZ06）、実装の直しは `e1812b4a`（PJR-R9C2）、`3a0d43e9`（PJR-C4YW）、`f1e65c99`（PJR-4ZVF）の差分を読んだ。
- 対象の 14 文書は、今の本文を全文読んだ。`cdfd-schedule` は 3 つの図の線の番号と説明・入出力の表の対応も見た。
- PJR-70QY・PJR-PZ06 が変えたほかの 25 文書は、差分（変わった行とその前後）を読んだ。全文は読んでいない。
- 決定と食い違う古い記述の残りを、プロダクト文書の全体で検索した。検索したのは、消えた未決の番号（`U-01`〜`U-05`、`Q-02`）への参照、未決の章が空になった文書の「未決事項」「メモ / 将来課題」への参照、定時の起動の主体を選ぶ言い回し、着手の前の利用制限の確認である。残りは無い。`br-task-selection-strategy` と `bps-register-resume-audit` の `U-` は、その文書自身の番号である。
- 実装は次の箇所をコードで読んだ。`src/exec/review-completion.ts`、`src/exec/run/in-place.ts`（review の停止の理由）、`src/exec/run/schedule-task.ts`（review の停止・対象の変更・記入の確認の順、統合の再開）、`src/exec/run/schedule-integrate.ts`（`prepareIntegrationRetry`）、`src/exec/finalize-gate.ts`（`readLaterHumanFinalizeTaskIds`）、`src/dashboard/shared.ts`・`src/dashboard/action-required.ts`・`src/dashboard/messages/ja.ts`、`src/deliverable/deliverable.ts`（保管の警告）、`src/exec/run/job-lock.ts`・`src/routine/routine.ts`（待ち時間の超過と busy の流し直し）。
- 確かめていない範囲がある。run・Job・ダッシュボードの生成は動かしていない。テストは流していない（親の検証に任せる）。「今の実装のまま」とした決定（D-01・D-03・D-04・D-06・D-09・D-10・D-11）は、PJR-8WP9・PJR-V8PM が実装と照らした結果を引き継ぎ、文書の記述が変わっていないことだけを見た。
- 完了条件についての仮説は置いていない。対象の文書と `status` は変えていない。

### 5.2. 決定ごとの結果

22 点とも文書に入っている。入っていない決定、決定と逆に入った決定は無い。

| ID   | 結果                    | 確かめた箇所                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | 入った                  | `br-review-verdict` の判定規則の 2 つ目の箇条書き（最新の評価結果を得られなくても review を始め、保留の verdict を残す）。`bps-task-completion` の前提条件・`T-01`・`E-01` と合う                                                                                                                                                                                                                                                                                       |
| D-02 | 入った                  | `cdfd-exec-cycle` の人の確定のタスクの段落と、未決事項（無くなった）。`bps-task-completion` の処理の表の後の 2 つ目の箇条書き（人の確定のタスクを置かない schedule では成果物の `ready` だけで表れる）と合う                                                                                                                                                                                                                                                            |
| D-03 | 入った                  | `bps-task-selection-preparation` の `S-03`・`E-01`（利用制限が無くなった）と、表の後の箇条書き（着手の前には確かめない）。`br-actor-assignment` の対象外と合う                                                                                                                                                                                                                                                                                                          |
| D-04 | 入った                  | `br-actor-assignment` の `R-05`（ロールは候補の条件にしない）、`R-03`（起動経路による意図した差）、`R-07` と「メモ / 将来課題」（事後レビューの既定の alias は固定）                                                                                                                                                                                                                                                                                                    |
| D-05 | 入った。実装は 1 点違う | `U-01`: `br-execution-result-judgment` の `R-04` 項 2 と例 20。`U-02`: 同書の `R-02` 項 4・例 18・19、`br-review-verdict` の `E-05`、`bps-task-completion` の `E-05`、`cdfd-exec-cycle` の `E-11-05`、`stsd-task-execution` の `T-06`。実装（`reviewTaskBlockReason`）は、schedule の review で verdict を読めないと、後ろの人の確定のタスクの有無によらず止める。`U-03`: 同書の判定規則の冒頭と例 21。隔離した実行の順は合う。隔離しない実行の差は「実装との食い違い」 |
| D-06 | 入った                  | `br-review-verdict` の判定規則（`R-02` が先に成立、`note` だけでも `complete-with-findings`）と例 11・13・14、出力の表（補完担当は review task の `owner`）。`bps-task-completion` の `E-02` の担当と合う                                                                                                                                                                                                                                                               |
| D-07 | 入った                  | `bes-index` の未決事項の「事実データの照合」「PO・QE の確認証跡」の行（制限事項）と、表の後の文。冒頭と「網羅の確認」の後の文も制限事項として書いている                                                                                                                                                                                                                                                                                                                 |
| D-08 | 入った                  | `bes-index` の `bes-routine-tick-issued` の主体と「主体の確認」の行、`bes-routine-due` の「誰が／何が」、`cdfd-orchestrator` の概要・起動条件の文・図の 2 と 30・未決事項、`cdfd-routine` の対象外と委譲の行、`cdfd-uc-routine`、`bps-routine-register-schedule-cycle`・`bac-routine` の未決の行                                                                                                                                                                        |
| D-09 | 入った                  | `cdfd-schedule` の `P-04-03` の起動条件、「スケジュール計画展開」の図の説明（15〜19）、未決事項（無くなった）。`cdfd-uc-schedule` の図の後の文と合う。図の線は N-02                                                                                                                                                                                                                                                                                                     |
| D-10 | 入った                  | `bes-routine-due` の「いつ」（判定の時点。仮定の印が無くなった）                                                                                                                                                                                                                                                                                                                                                                                                        |
| D-11 | 入った                  | `bes-derived-content-requested` の「何が起きたか」の組の表と「発生条件」の数え方・場面の表。`bes-index` の未決事項と「網羅の確認」の行、3 つの BPS のトリガーの後の文、`bac-derived-content` の BAC-05 と合う                                                                                                                                                                                                                                                           |
| D-12 | 入った                  | `br-routine-action-routing` の `R-04` の表の後の文、例 3、「メモ / 将来課題」。実装は、待ち時間の超過の出力が busy の判定（`exec busy` の行）に当たらず、流し直さない                                                                                                                                                                                                                                                                                                   |
| D-13 | 入った                  | `cdfd-schedule` の `P-03-02`・`P-10-01`・`P-10-02`、データストアの 2 行、2 つの図、主要入出力の 3 行。`cdfd-overview` の図の線、`cdfd-uc-schedule`、`bps-planning-catalog-strategy-update`、`bps-derived-standalone`、`bac-catalog-planning`、`sf-index` と合う                                                                                                                                                                                                         |
| D-14 | 入った                  | `bes-index` の `bes-cycle-arrived` の発生条件の 2 文目。`cdfd-orchestrator` の起動条件の文と合う。「網羅の確認」の行は N-05                                                                                                                                                                                                                                                                                                                                             |
| D-15 | 入った（変更は不要）    | ドキュメントメタ情報標準が `ready` を禁じる印は `_CONTEXT_` だけである。型は変わっていない。`br-deprecation-route-selection` は、残る印を理由にした承認の条件を外している                                                                                                                                                                                                                                                                                               |
| J-01 | 入った                  | `bps-deprecation-storage` の前提条件・`S-01`・`E-03`・受入観点「非推奨でない文書」。`cdfd-deprecation` の `E-13-07`、`bac-deprecation` の BAC-04 の C-22 と合う。実装（`src/deliverable/deliverable.ts`）は警告を出して続ける                                                                                                                                                                                                                                           |
| J-02 | 入った                  | `cdfd-deprecation` の `P-13-01` の主な担当と図の枠、`cdfd-overview` の `P-13` の行、`bps-deprecation-process` の `S-05` と未決事項、`bac-deprecation` の PM の役割                                                                                                                                                                                                                                                                                                      |
| J-03 | 入った                  | `br-deprecation-route-selection` の変更の種類の表（内容の改訂に一部の切り出しを含む）、表の後の文（基準は PO の判断）、例 16                                                                                                                                                                                                                                                                                                                                            |
| J-04 | 入った                  | `br-branch-integration-direction` の対象外・`R-04`・例 5・出力・`E-02`・「メモ / 将来課題」。成果物カタログ（`dct-business-model-br.yaml`）の同書の `overview` も範囲が合う                                                                                                                                                                                                                                                                                             |
| J-05 | 入った                  | `cdfd-schedule` の `P-09` の表の後の段落と未決事項、`bps-reporting-monitoring-detection` の処理の後の文、`bac-reporting`。実装（`unreadableRecordLines`、`isMissingRecordError`）は、読めない記録のパスを節に示し、無い記録は今までどおり扱う                                                                                                                                                                                                                           |
| J-06 | 入った                  | `bps-parallel-main-promotion` の概要の後の段落（ID は変えない）と、未決事項の章（無くなった）。`bps-parallel-sync-integration` の対象外と合う                                                                                                                                                                                                                                                                                                                           |
| J-07 | 入った                  | `bps-parallel-sync-integration` の `T-02` の後の文・`E-03`・受入観点「再開で取り込んだ後の検査」。実装（`prepareIntegrationRetry`）は、統合先を取り込み、取り込んだか前回の検査が失敗していれば親の検証をすべて流し直し、失敗したら統合しない                                                                                                                                                                                                                           |

残る直し（PJR-8WP9 の N-02、PJR-V8PM の N-01〜N-03、PJR-FG8N の F-11・F-12）も直っている。`bac-task-completion` の BAC-06 と `bds-progress-report` の 2 行は「承認済みの文書に入った変更」に書いた。

### 5.3. 実装との食い違い

新しい食い違いは無い。既知の 1 件が残る。

- 隔離しない実行（`src/exec/run/in-place.ts`）は、verdict を読めない場合を除き、後で調べた理由で停止の理由を上書きする。D-05 の `U-03` の順（`R-02` → `R-03` → `R-04`）と違う。blocked になる判定は変わらない。`br-execution-result-judgment` の「メモ / 将来課題」がこの差を書いている。実装を直す項目は起票されていない。

### 5.4. 14 文書の判定

14 文書とも、今すぐ `ready` にできる。「今すぐ」は、決定がすべて入り、残る未決の印に当面の扱いがあるという意味である（PJR-8WP9 と同じ）。

| 文書                              | 判定                    | 理由                                                                                                                                                | 残る未決の印と当面の扱い                                                                                                                   |
| --------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `bes-index`                       | 今すぐ `ready` にできる | D-07・D-08・D-11・D-14 が入り、留保は制限事項として書いてある                                                                                       | 印は無い。制限事項 2 件（事実データの照合、QE の確認）と、カタログ側の改訂 1 件は、扱いと記録先がある。起票はまだである                    |
| `bps-task-selection-preparation`  | 今すぐ `ready` にできる | D-03 が入り、本文に実装が満たさない条件が残っていない                                                                                               | 1 件（register 系の範囲選択を扱う業務イベント）。当面の扱いがある（`T-02` で受ける）                                                       |
| `bps-task-completion`             | 今すぐ `ready` にできる | D-01・D-02・D-05・D-06 が入り、終了点・例外・受入観点が `E-05` まで合う                                                                             | 無い                                                                                                                                       |
| `br-actor-assignment`             | 今すぐ `ready` にできる | D-03・D-04 が入り、未決が無い。例 1・10・28・30 は規則から導けることを確かめ直した                                                                  | 無い                                                                                                                                       |
| `br-execution-result-judgment`    | 今すぐ `ready` にできる | D-05 の 3 点が規則と例 18〜21 に入った。承認の条件は PO の確認だけである                                                                            | 無い（`_TODO_` の 3 か所は規則の説明）                                                                                                     |
| `br-review-verdict`               | 今すぐ `ready` にできる | D-01・D-05・D-06 が入り、例 1〜14 が `R-01`〜`R-07` から導ける                                                                                      | 無い                                                                                                                                       |
| `cdfd-schedule`                   | 今すぐ `ready` にできる | D-09・D-13・J-05 が入り、3 つの図は線の番号（1〜14、1〜21、1〜23）が順に並び、説明・データストア・主要入出力と合う。軽い点が 2 つある（N-02・N-03） | 無い                                                                                                                                       |
| `bes-routine-due`                 | 今すぐ `ready` にできる | D-08・D-10 が入り、発生時点が定義になった                                                                                                           | 1 件（interval の同じ回の識別）。当面の扱い（同じ 1 回と数える）と、決める人（PM）・時機がある                                             |
| `bes-derived-content-requested`   | 今すぐ `ready` にできる | D-11 が入り、対象の組と数え方が決まった                                                                                                             | 1 件（事実データの照合先）。決める人（BA）と時機がある。当面の扱いは `bes-index` の制限事項（事実データ列を確定入力にしない）に従う        |
| `br-routine-action-routing`       | 今すぐ `ready` にできる | D-12 が入り、例 1〜17 の前提が変わっていない                                                                                                        | 無い                                                                                                                                       |
| `bps-deprecation-storage`         | 今すぐ `ready` にできる | J-01 が入り、`E-03` が CDFD・実装と同じ向きになった。承認の記録が無い場合の非起動（`T-01`）とは別の条件で、食い違わない                             | 2 件（保管の要求の業務イベント、保管後の削除・復元の方針）。どちらも当面の扱いがある                                                       |
| `br-deprecation-route-selection`  | 今すぐ `ready` にできる | J-03 が入り、例 16 が `R-05` から導ける                                                                                                             | 1 件（下書きを削除するときのカタログと参照元）。当面の扱い（削除の前に個別に決める）と、決める人・時機がある                               |
| `bps-parallel-sync-integration`   | 今すぐ `ready` にできる | J-06・J-07 が入り、`T-02`・`E-03`・受入観点が登録項目と schedule のタスクの両方を含む。PJR-V8PM の N-03 は解けた                                    | 1 件（カタログの `overview` に同期の範囲を書くか）。当面の扱いはある。決める場として書いた PJR-AK5V は完了しており、決め直しが要る（N-01） |
| `br-branch-integration-direction` | 今すぐ `ready` にできる | J-04 が入り、例 1〜5 が `R-01`〜`R-05` から導ける                                                                                                   | 無い                                                                                                                                       |

`_TODO_`・`_CONTEXT_` の印は 14 文書に無い。

### 5.5. 変えた文書と、その章を参照する文書で見つけたこと

重い食い違いは無い。軽い点が 5 件ある。どれも `ready` を止めない。ここでは直していない。

| ID   | 文書                                   | 章                                        | 何が起きているか                                                                                                                                                                                                            | 直し方                                                                                                  | 重さ |
| ---- | -------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---- |
| N-01 | `bps-parallel-sync-integration`        | 未決事項                                  | 「PJR-AK5V の照合で…決め」と書くが、PJR-AK5V は完了している。決める人と時機が無い状態である（PJR-PZ06 の残課題と同じ）                                                                                                      | 当面の扱いの欄を、決める人（PO か BA）と時機（カタログの次の改訂など）に書き直す                        | 軽い |
| N-02 | `cdfd-schedule`                        | 「スケジュール計画展開（P-04）」の図      | 説明は、15〜19 を実行の指示ごとに通ると書く。図には、実行の指示（実行準備の要求）が `P-04-03` へ入る線が無く、15 は Schedule 展開から、19 は `P-04-03` から実行サイクルへ出る線だけである。図だけを読むと展開の続きに見える | 次の改訂で、実行準備の要求の線を足すか、15 の線のラベルに「実行の指示ごと」と足す                       | 軽い |
| N-03 | `cdfd-schedule`                        | `P-03-02` の起動条件                      | 完了条件と図の 11 は「成果物ファイルの雛形作成を求められた場合」と書くが、誰が求めるかと、起動条件への対応が無い。`bps-planning-catalog-strategy-update` は雛形作成を対象外にしており、業務の流れの側にも要求元が無い       | 次の改訂で、起動条件か完了条件に要求元（BA・PM など）を足す                                             | 軽い |
| N-04 | `bps-planning-catalog-strategy-update` | 未決事項                                  | 未決が無くなった後も、章が「未決事項はない。」として残る。`bps-rulebook` は、未決がある場合だけ章を置くと定める。後ろの章の番号が変わるため残したと読める。`ready` の文書である                                             | 次の改訂で章を外し、後ろの章の番号を詰める。急がない                                                    | 軽い |
| N-05 | `bes-index`                            | 「網羅の確認」の `bes-cycle-arrived` の行 | D-14 で発生条件に足した「利用者が対話型の運転を求めたこと」が、確かめる場合として挙がっていない。「条件の成立による到来」に含まれると読め、食い違いではない                                                                 | QE の確認（制限事項）のときに、対話の開始と、プロジェクトの開始に当たる場合の境界を、確かめる場合に足す | 軽い |

指摘に数えていない点は次のとおり。

- 図の番号と説明の対応: 図が変わったのは `cdfd-schedule`（2 つ）、`cdfd-orchestrator`、`cdfd-exec-cycle`、`cdfd-deprecation`、`cdfd-overview`、`cdfd-uc-schedule` である。`cdfd-schedule` の「成果物カタログ定義」の図は 11 が足されて 1〜14 になり、説明（8〜12 へ合流、11 は求められた場合だけ、13・14 は補完）と合う。「進捗可視化報告と派生生成閲覧提供」の図は線の番号が変わらず、6 と 23 のラベルと説明にサイトが入った。`cdfd-orchestrator` は 2 と 30 の相手が外部のスケジューラになり、番号と説明は変わらない。`cdfd-exec-cycle` は線のラベルに `E-11-05` が入り、説明の文と合う。`cdfd-deprecation` は枠の名前だけが変わった。`cdfd-overview` と `cdfd-uc-schedule` は番号の無い図で、足した線（成果物ファイルの雛形）がデータストアの表と合う。
- `cdfd-overview` の `P-13` の主な担当（BA・PM・ARC）は、`cdfd-deprecation` の `P-13-01`（BA・PM）と `P-13-02`（ARC）を合わせたものと合う。
- `bps-deprecation-storage` の `E-03` は担当が PM、`S-01` は ARC である。警告を受けて非推奨化へ戻すのが PM と読め、食い違いにはしていない。
- 成果物カタログの `bes-routine-due` の `overview` は「期限または条件」と書き、本文は条件の成立による起動を対象外とする。`bes-index` の未決事項「カタログ側の詳細化の対応」が、この改訂を別の項目にすると書いている。起票はまだである。
- `bps-derived-document-wide`・`bps-derived-project-scoped` の「第 9 章」「第 6.3 節」のような番号での参照は、前からある書き方で、この直しで入ったものではない。

### 5.6. 承認済みの文書に入った変更

`ready` の 19 文書に変更が入った。どれも決定か、決定に伴う実装の直しのとおりである。`status` は変わっていない。差分だけを読み、全文は読み直していない。

| 文書                                   | 変わった点                                                                                                                                     | 決定どおりか                                                   |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `cdfd-exec-cycle`                      | 人の確定のタスクの段落に、人間の完了の判断の表し方を足した。`E-11-05` を足し、図の説明・線のラベル・状態遷移の表に入れた。未決事項が無くなった | どおり（D-02、D-05 の `U-02`）                                 |
| `cdfd-orchestrator`                    | 定時の起動元を外部のスケジューラとし、概要・起動条件の文・図の枠を直した。未決事項は起動周期・停止・再開だけになった                           | どおり（D-08）                                                 |
| `cdfd-overview`                        | 図に、schedule 系から成果物への「成果物ファイルの雛形」の線を足した。`P-13` の主な担当を BA・PM・ARC にした                                    | どおり（D-13、J-02）                                           |
| `cdfd-routine`                         | 対象外・領域の説明・委譲の行で、定時の起動の発行を外部のスケジューラ、Orchestrator を引き渡しと停止・再開の調整とした                          | どおり（D-08）                                                 |
| `cdfd-uc-routine`                      | 図の後の文に、定時の起動は外部のスケジューラが発行すると足した                                                                                 | どおり（D-08）                                                 |
| `cdfd-uc-schedule`                     | データストアの表と図に成果物ファイルの雛形を足し、図の後の文に、実行計画を実行の指示ごとに作ると足した                                         | どおり（D-13、D-09）                                           |
| `cdfd-deprecation`                     | `P-13-01` の主な担当と図の枠を BA・PM にした。保管を止めるかの未決の行が無くなった                                                             | どおり（J-02、J-01）                                           |
| `bps-derived-document-wide`            | 要求の数え方の参照先を個別仕様にし、未決事項から要求の重なりを外した                                                                           | どおり（D-11）                                                 |
| `bps-derived-project-scoped`           | 要求の数え方と、重なったときは別々の要求とすることを書き、未決の 1 行が無くなった                                                              | どおり（D-11）                                                 |
| `bps-derived-standalone`               | 要求の数え方を書き、サイト生成と変更監視の置き場の未決が無くなった                                                                             | どおり（D-11、D-13）                                           |
| `bps-planning-catalog-strategy-update` | 対象外と機能との対応に、雛形作成は `P-03-02` の出力と書いた。未決事項が無くなった                                                              | どおり（D-13）。章の残りは N-04                                |
| `bps-routine-register-schedule-cycle`  | 未決事項が起動周期・停止・再開だけになった                                                                                                     | どおり（D-08）                                                 |
| `bps-deprecation-process`              | `S-05` の担当を BA・PM に分け、担当の食い違いの未決が無くなった                                                                                | どおり（J-02）                                                 |
| `bps-parallel-main-promotion`          | 概要に、ID は変えず食い違いを残すと書いた。未決事項の章が無くなった                                                                            | どおり（J-06）                                                 |
| `bps-reporting-monitoring-detection`   | 処理の後の文を、読めない記録のパスを節に示し「該当なし」としない、に直した                                                                     | どおり（J-05）。実装（PJR-4ZVF）と合う                         |
| `bac-task-completion`                  | BAC-06 の操作・期待結果・判定方法を、人の確定のタスクの有無で分けた。判定例と件数は変わっていない                                              | どおり（PJR-8WP9 の N-02 の直し方と同じ）                      |
| `bds-progress-report`                  | 「メモ / 将来課題」の 2 行を、`bds-index` が作成済みであることと、Job の定義へ反映済みであることに直した                                       | どおり（PJR-V8PM の N-01・N-02）。残る確認は未起票と書いてある |
| `specdojo:review-guide`                | verdict の無い review も blocked にすることと、schedule に無い review では止めないことを足した                                                 | どおり（D-05 の `U-02`。PJR-R9C2 の実装と合う）                |
| `specdojo:exec-operation-guide`        | 統合の再開での取り込みと再検証を、schedule と register で同じ扱いに書き直し、schedule で親検証に失敗した場合の行を足した                       | どおり（J-07。PJR-C4YW の実装と合う）                          |

`draft` の文書への変更（`stsd-task-execution`、`sf-index`、`bac-catalog-planning`、`bac-derived-content`、`bac-routine`、`bac-deprecation`、`bac-reporting`、`sysd-agent-settings`、`specdojo:exec-outcome-guide`）も差分を読み、決定と食い違う点は見つからなかった。

### 5.7. 変えていないものと残課題

- 対象の文書・実装・`status` は変えていない。変えたのは、この個票の作業内容・対応結果・関連ドキュメントだけである。
- 必要な変更（ここでは変えていない）: N-01〜N-05。どれも軽く、`ready` の後の改訂で直せる。N-01 だけは、`ready` にする前に 1 行を直すと、決める人と時機が欠けた印を残さずに済む。
- 起票されていない項目が 5 つある。隔離しない実行の停止の理由の順（D-05 の `U-03`）、事後レビューの既定の alias の設定化（D-04）、`bes-index` の事実データと QE の照合（D-07）、`bds-progress-report` の残る確認（過ぎた週で 1 回流す）、成果物カタログの `bes-routine-due` の改訂。起票するかは PM が決める。
- `ready` にする人が知っておくとよい点: 実装との照合はコードの読みだけで、run を動かしていない。「今の実装のまま」の決定は前の見直しの結果を引き継いだ。`ready` の 19 文書は差分だけを見た。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 22 点の決定・14 文書・変えた文書の表がそろい、対象の文書を変えていないことを確かめた。
- 「起票されていない」とある 5 件のうち 4 件は起票済みである（PJR-TQSN・PJR-FHYG・PJR-RG26・PJR-6AKE）。残るカタログの `bes-routine-due` の改訂は、N-01〜N-05 の直しと一緒に扱う。
- 14 文書の `ready` は indie の承認を待つ。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-m6xm-business-flow-decisions-2|PJR-M6XM]]、[[prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3|PJR-8WP9]]、[[prj-0001:pjr-v8pm-fable-recheck-business-flow-4|PJR-V8PM]]、[[prj-0001:pjr-70qy-reflect-decisions-business-flow-2-3|PJR-70QY]]、[[prj-0001:pjr-pz06-reflect-decisions-business-flow-4|PJR-PZ06]]
- 実装の直し: [[prj-0001:pjr-r9c2-review-without-verdict-completes|PJR-R9C2]]、[[prj-0001:pjr-c4yw-revalidate-on-integration-retry|PJR-C4YW]]、[[prj-0001:pjr-4zvf-dashboard-show-unreadable-records|PJR-4ZVF]]
- 見直した 14 文書: [[bes-index]]、[[bps-task-selection-preparation]]、[[bps-task-completion]]、[[br-actor-assignment]]、[[br-execution-result-judgment]]、[[br-review-verdict]]、[[cdfd-schedule]]、[[bes-routine-due]]、[[bes-derived-content-requested]]、[[br-routine-action-routing]]、[[bps-deprecation-storage]]、[[br-deprecation-route-selection]]、[[bps-parallel-sync-integration]]、[[br-branch-integration-direction]]
- 変更を確かめた `ready` の文書: [[cdfd-exec-cycle]]、[[cdfd-orchestrator]]、[[cdfd-overview]]、[[cdfd-routine]]、[[cdfd-uc-routine]]、[[cdfd-uc-schedule]]、[[cdfd-deprecation]]、[[bps-derived-document-wide]]、[[bps-derived-project-scoped]]、[[bps-derived-standalone]]、[[bps-planning-catalog-strategy-update]]、[[bps-routine-register-schedule-cycle]]、[[bps-deprecation-process]]、[[bps-parallel-main-promotion]]、[[bps-reporting-monitoring-detection]]、[[bac-task-completion]]、[[bds-progress-report]]、[[specdojo:review-guide]]、[[specdojo:exec-operation-guide]]
- 相手として確かめた文書: [[stsd-task-execution]]、[[sf-index]]、[[bac-deprecation]]、[[bac-reporting]]、[[bac-routine]]、[[bac-derived-content]]、[[bac-catalog-planning]]、[[prj-0001:dct-business-model-br]]、[[specdojo:document-metadata-standard]]
- 追跡先: [[prj-0001:pjr-2f91-fable-review-to-ready]]
