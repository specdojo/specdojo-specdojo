---
specdojo:
  id: prj-0001:pjr-70qy-reflect-decisions-business-flow-2-3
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
  registered_at: "2027-01-02T00:27:50Z"
  completed_at: "2027-01-02T01:16:21Z"
  conclusion: 決定 D-01〜D-14 と残る直し 3 点を cli の 27 文書に反映した
  derived_from:
    - PJR-M6XM
---

# PJR-70QY 業務の流れの 2・3 分野目の文書に、決定 D-01〜D-14 を反映する

## 1. 概要

PJR-M6XM の決定を文書に書き、解けた未決の印を消す。承認済みの bac-task-completion に残る 1 文も直す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 残る直し: PJR-8WP9 の N-02（bac-task-completion の BAC-06）、PJR-FG8N の F-11・F-12（cdfd-schedule）
- J-05 のうち cdfd-schedule の未決の行もここで直す。J-02 の cdfd-overview の P-13 は 4 分野目の項目が直すので触らない
- D-05 の U-02 は PJR-R9C2 が、J-05 は PJR-4ZVF が実装を直す。文書には直した後の動きを書く

## 3. 完了条件

- D-01〜D-14 の 1 件ごとに、変えた文書と章、変えなかった場合はその理由が、対応結果の表にある。
- 決定で解けた `_UNDECIDED_`・`_ASSUMPTION_` が、対象の文書から消え、本文の規則・判定例・受入観点・図と説明が決定と合う。決定で解けない印は残し、残した理由が表にある。
- 決めた内容に関わるほかの文書（状態定義・システム化機能・業務受入条件・`bes-index` など）に、決定と食い違う記述が無い。読んで変えなかった文書も書いてある。
- `bac-task-completion` の BAC-06 の 1 文（PJR-8WP9 の N-02）と、`cdfd-schedule` の 2 点（PJR-FG8N の F-11・F-12）が直っている。
- 型（`docs/ja/specdojo`）と、文書の `status` は変えていない。決定に無い規則を足していない。足す必要があると分かった点は、残課題に書く。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                        |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 決定ごとに関わる文書を洗い出して直す | DEV  | done | D-01〜D-14 と J-05 の残りを、`bac-task-completion` を含む 27 文書へ反映した |
| 2   | 残る直し 3 点を直す                  | DEV  | done | N-02・F-11・F-12 を直した                                                   |

## 5. 対応結果

### 5.1. 決定ごとの反映

| ID   | 変えた文書と章                                                                                                                                                                                                                                                                                                                                                             | 変えなかった文書と理由                                                                                                              |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | `br-review-verdict`（判定の規則、メモ）、`bps-task-completion`（前提条件）                                                                                                                                                                                                                                                                                                 | `cdfd-exec-cycle`・`stsd-task-execution`・`bac-task-completion` は、もとから review を始めて保留の verdict を残すと書いている       |
| D-02 | `cdfd-exec-cycle`（タスクの完了の段落、未決事項）、`bps-task-completion`（未決を参照していた文）                                                                                                                                                                                                                                                                           | `stsd-task-execution` は、もとから人の確定のタスクの完了・中断で表している                                                          |
| D-03 | `bps-task-selection-preparation`（`S-03`、`E-01`、未決事項）、`br-actor-assignment`（対象外、メモ）                                                                                                                                                                                                                                                                        | `bps-task-edit` の `E-03` は実行中の待機・切替、`bac-task-execution` の C-12 も同じ扱いで合う                                       |
| D-04 | `br-actor-assignment`（`R-03`、`R-05`、メモ）                                                                                                                                                                                                                                                                                                                              | `br-task-selection-strategy` は、起動経路の差を意図した差とすでに書いている                                                         |
| D-05 | `br-execution-result-judgment`（判定の規則、判定例 18〜21、メモ）、`br-review-verdict`（判定例、`E-05`、メモ）、`bps-task-completion`（`E-05`、受入観点）、`cdfd-exec-cycle`（図と説明、`E-11-05`）、`stsd-task-execution`（`T-06` を記録しない場合）                                                                                                                      | `bps-task-judgment-integration` の `E-04` は Job の扱いで、対象が違う                                                               |
| D-06 | `br-review-verdict`（`R-06` の説明、判定例、例外の補完担当、メモ）、`bps-task-completion`（`E-02` の担当）                                                                                                                                                                                                                                                                 | `bps-deliverable-evaluation` に食い違う記述は無い                                                                                   |
| D-07 | `bes-index`（メモの留保を、制限事項として残して確定する形に直した）                                                                                                                                                                                                                                                                                                        | `bes-index` の確定の前提だけを扱う決定のため、ほかの文書は対象にしていない                                                          |
| D-08 | `bes-routine-due`（主体）、`bes-index`（主体、照合の結果、メモ）、`cdfd-orchestrator`（概要、図、未決事項）、`cdfd-routine`（対象外、委譲先）、`cdfd-uc-routine`（定期起点の図の説明）、`bps-routine-register-schedule-cycle`（未決事項）、`bac-routine`（メモ）                                                                                                           | `cdfd-overview` の定時の起動の線は、Orchestrator からの引き渡しを表すもので合う                                                     |
| D-09 | `cdfd-schedule`（`P-04-03` の起動条件、計画展開の図の説明、未決事項）、`cdfd-uc-schedule`（計画の図の説明）                                                                                                                                                                                                                                                                | `bps-planning-schedule-event-update` は、もとから必要な時に作ると書いている                                                         |
| D-10 | `bes-routine-due`（発生時点の仮定の印を外した）                                                                                                                                                                                                                                                                                                                            | `cdfd-routine` の `P-05-02` は、もとから判定のときに機会を確定する。`bps-routine-required` は時期の定め方だけを扱い、食い違わない   |
| D-11 | `bes-derived-content-requested`（対象の組、数え方、場面の表、メモ）、`bes-index`（数え方）、`bps-derived-project-scoped`・`bps-derived-document-wide`・`bps-derived-standalone`（トリガー、受入観点、未決事項）、`bac-derived-content`（BAC-05、メモ）                                                                                                                     | -                                                                                                                                   |
| D-12 | `br-routine-action-routing`（`R-04`、メモ）                                                                                                                                                                                                                                                                                                                                | `stsd-routine-run` は、もとから待ち時間の超過を流し直しの対象にしていない                                                           |
| D-13 | `cdfd-schedule`（`P-03-02`・`P-10-01`・`P-10-02`、データストア、図、主要入出力）、`cdfd-overview`（schedule 系から成果物への雛形の線）、`cdfd-uc-schedule`（データストア、計画の図）、`bps-planning-catalog-strategy-update`（対象外、未決事項、復元の根拠）、`bps-derived-standalone`（未決事項）、`bac-catalog-planning`（対象外、メモ）、`sf-index`（`P-10-02` の対応） | `cdfd-overview` のデータストアは、もとからサイトビルド出力を派生ビュー・索引に含む。`sf-index` の `SF-PLAN-01` は `P-03` に対応済み |
| D-14 | `bes-index`（`bes-cycle-arrived` の発生条件）                                                                                                                                                                                                                                                                                                                              | `cdfd-orchestrator` の対話の開始の文は決定と合う。`cdfd-overview` の起点イベントは増やさない決定である                              |
| J-05 | `cdfd-schedule`（`P-09-02` の後の段落、未決事項）                                                                                                                                                                                                                                                                                                                          | `bps-reporting-monitoring-detection`・`bac-reporting` は PJR-PZ06 が直した                                                          |

成果物カタログ（業務モデル・データフロー・業務受入条件）は、決定に関わる語で検索し、食い違う記述が見つからないため変えていない。

### 5.2. 残る直し

- N-02: `bac-task-completion` の BAC-06 を、人の確定のタスクが無い場合は review を中断にし、直す点と起票の案内を理由に残す文に直した。操作に合わせて、期待結果と判定方法も直した。判定例と期待する件数は変えていない。
- F-11: `cdfd-schedule` の実行計画を作る時期の未決を消し、`P-04-03` に必要な時に作ると書いた。
- F-12: `cdfd-schedule` の `P-10-02` とデータストアに文書サイトを、`P-10-01` の起動条件に変更監視を足した。

### 5.3. 残した未決の印

次の印は D-01〜D-14 では解けないため残した。

| 文書                                                                                                      | 残した論点                                     | 理由                                            |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------- |
| `cdfd-orchestrator`・`bps-routine-register-schedule-cycle`・`bac-routine`                                 | 定時の起動の起動周期・停止・再開の定め方       | D-08 は主体だけを決めた                         |
| `bes-routine-due`                                                                                         | 間隔で動く定義の、同じ回の識別                 | D-10 は発生時点だけを決めた                     |
| `bes-derived-content-requested`                                                                           | 事実データとデータモデル・schema の照合        | D-11 の対象外                                   |
| `bps-derived-project-scoped`・`bps-derived-document-wide`・`bps-derived-standalone`                       | 実際の閲覧の証跡                               | 決定の対象外                                    |
| `bps-task-selection-preparation`                                                                          | register 系の範囲選択を扱う業務イベント        | 決定の対象外                                    |
| `bps-routine-required`                                                                                    | 条件の成立による起動                           | 定期実行の起動の論点で、D-14 の対話の開始とは別 |
| `bac-task-completion`・`bac-task-execution`・`bac-routine`・`bac-derived-content`・`bac-catalog-planning` | 確認の分担、受入の範囲、復旧手順などの残りの行 | 決定の対象外                                    |

`bes-index` は印ではなく、事実データの照合と PO・QE の確認を制限事項として残した（D-07）。

### 5.4. 判断したこと

- `cdfd-overview` は、`P-13` の行には触れず、D-13 に合わせて雛形の線を 1 本だけ足した。
- `bac-catalog-planning` は、雛形作成の置き場が決まっても受入の範囲を広げていない。範囲を変える決定が無いためである。
- 雛形作成は `P-03-02` の出力とし、求められた場合だけ行うと書いた。既にあるファイルを上書きしない点は、`deliverable scaffold` の今の動きで確かめた。

### 5.5. 残課題

- J-05 は直した後の動きを書いた。PJR-4ZVF が入るまで、実装とは食い違う。
- 隔離しない実行（`src/exec/run/in-place.ts`）は、複数の停止の理由が重なると、後で調べた理由で上書きする。D-05 の `U-03` で決めた順（隔離した実行の順）と違い、直す項目は起票していない。
- 事後レビューの既定の alias を設定で変えられるようにする作業（D-04）と、`bes-index` の事実データ・QE の照合（D-07）は、別の項目にする決定だが、起票していない。

### 5.6. 検証

型（`docs/ja/specdojo`）と文書の `status` は変えていない。整形・履歴リンク・カタログの検査は executor の報告に、lint は親の検証に記録する。

### 5.9. 確かめ（specdojo-orchestrator、2027-01-02）

- 決定ごとの表・差分を読み、型と `status` を変えていないこと、親の検証の合格を確かめた。中身は PJR-50ZM で Fable が見直す。
- 変更は cli の `feature/business-flow-decisions` にあり、見直しの前に `develop` へ取り込む。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-m6xm-business-flow-decisions-2|PJR-M6XM]]、[[prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3|PJR-8WP9]]、[[prj-0001:pjr-v8pm-fable-recheck-business-flow-4|PJR-V8PM]]、[[prj-0001:pjr-fg8n-fable-review-business-flow-3|PJR-FG8N]]
- 実装の直し: [[prj-0001:pjr-r9c2-review-without-verdict-completes|PJR-R9C2]]、[[prj-0001:pjr-4zvf-dashboard-show-unreadable-records|PJR-4ZVF]]
- 並行する文書の直し: [[prj-0001:pjr-pz06-reflect-decisions-business-flow-4|PJR-PZ06]]
