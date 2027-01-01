---
specdojo:
  id: prj-0001:pjr-r5j0-fix-fable-findings-business-flow-3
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
  registered_at: "2027-01-01T14:22:12Z"
  completed_at: "2027-01-01T15:30:14Z"
  conclusion: 15 文書の指摘 17 件のうち 15 件を直した。F-11（J-01）と F-12（J-05）は決定の後に直す
  derived_from:
    - PJR-FG8N
  depends_on:
    - PJR-FG8N
---

# PJR-R5J0 定期実行・計画・派生文書の 15 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-FG8N の指摘 F-01〜F-17 を直す。人が決めること（J-01〜J-06）は変えない

## 2. 入力

- PJR-FG8N の対応結果の「指摘」の表（F-01〜F-17）
- J-01〜J-06 は indie がこれから決める。F-11（J-01）と F-12（J-05）は決定の後に直すので、ここでは変えない
- 表の下の「対象の外で見つけた点」2 つも直す。bes-index と cdfd-exec-cycle は PJR-086N でも直しているので、今の本文を読み、済んでいれば変えない

## 3. 完了条件

- F-11・F-12 を除く F-01〜F-17 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書・schema・`src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- `cdfd-uc-schedule` と `cdfd-schedule` で、`P-09`・`P-10` が読み書きするデータストアが一致している（F-01）。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-06 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                 |
| --- | ------------------------ | ---- | ---- | -------------------------------------------------------------------- |
| 1   | F-01・F-02（重い）を直す | DEV  | done | 2 件とも直した                                                       |
| 2   | 残りの軽い指摘を直す     | DEV  | done | 13 件を直した。F-11・F-12 は J-01・J-05 の決定を待つため変えていない |

## 5. 対応結果

### 5.1. 指摘ごとの結果

F-11・F-12 を除く 15 件を直した。指摘が誤りだったものは無い。

| ID   | 直した文書と章                                                                                                                                                            | 直した内容                                                                                                                                                                                 | 確かめた根拠                                                                       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| F-01 | `cdfd-uc-schedule` のデータストア、「進捗の可視化報告」「派生情報の閲覧提供」の図と説明                                                                                   | `P-10` は稼働構成・カタログ・成果物・進捗報告だけを読み、Schedule・登録簿・実行記録は `P-09` が読むとした。`P-09` は定期実行定義を読み、スケジュール戦略は読まないとした                   | `cdfd-schedule` の「データストア」「個別プロセス主要入出力」                       |
| F-02 | `bps-routine-required` の概要・前提条件・入力・処理（`S-01`）・出力・例外（`E-01`）・検証・受入観点                                                                       | 段の対象をジョブにするか操作にするかの判断と、操作にしてよい条件を足した。ジョブ定義と `E-01` は、ジョブを対象にする段だけに掛かるとした                                                   | `routine.schema.yaml` の `specdojoAction`、`br-routine-action-routing` の `R-03`   |
| F-03 | `bps-routine-required` の概要・処理（`S-03`）・出力、`bps-routine-register-schedule-cycle` の入力                                                                         | 重複起動の扱いを決める事項から外し、常に止まると書いた。代わりに `policy.lease` を使うかどうかの判断を足した                                                                               | `routine.schema.yaml` の `policy.overlap`・`policy.lease`                          |
| F-04 | `bps-routine-required` の処理（`S-04`）・例外（`E-01`・`E-02`）と、例外の表の後の文                                                                                       | システムによる書式の検証と、担当がジョブの事前確認の実行で行う参照先・入力の確かめに分けた。確かめずに有効にすると実行時に段が失敗すると書いた                                             | `src/routine/definition.ts`、`src/job/job.ts`（事前確認でも定義と入力を検査する）  |
| F-05 | `bps-routine-required` の概要（対象者）                                                                                                                                   | 定義を読んで起動を判定するのは `P-05-02` とした                                                                                                                                            | `cdfd-routine` のプロセス領域                                                      |
| F-06 | `bps-routine-required` の処理（`S-05`）・検証・受入観点                                                                                                                   | 無効にした理由の記録先を、定義の説明（`description`）かコメントとした                                                                                                                      | `routine.schema.yaml`、prj-0001 の `routines/rtn-*.yaml`                           |
| F-07 | `cdfd-routine` の主要例外                                                                                                                                                 | 上限超過を `E-05-03` から `E-05-10` に分け、停止範囲を今回の起動の全定義とした。`cdfd-uc-routine` の方針の決定と `bps-routine-register-schedule-cycle` の `E-05` からも `E-05-10` を指した | `src/routine/definition.ts` の `cronOccurrences`（「流さない」では上限を数えない） |
| F-08 | `cdfd-routine` のプロセス領域（`P-05-01`・`P-06-01`）、定義の図（9・10 を追加）と説明、個別プロセス主要入出力、グループ外への委譲。`cdfd-exec-cycle` のグループ外への委譲 | 実行サイクルから Job の定義の不足（`P-06-01`）と、参照できない対象 Job（`P-05-01`）が返る経路を足した                                                                                      | `cdfd-uc-routine` の「例外時の戻り」                                               |
| F-09 | `cdfd-uc-routine` の「例外時の戻り」の後の文                                                                                                                              | 人間の完成確定の例外は、全体概要の「適用範囲」に従うと足した                                                                                                                               | `cdfd-overview` の「適用範囲」                                                     |
| F-10 | `cdfd-uc-routine` の適用範囲・プロセス領域、「サイクル到来から job run の計画まで」の図と説明                                                                             | 人間の即時実行を 2 つ目の起点として足し、有効・無効と時期によらず 1 回を選ぶと書いた                                                                                                       | `cdfd-routine` の `P-05-02`、`bes-index` の `bes-routine-immediate-requested`      |
| F-11 | 変えていない                                                                                                                                                              | J-01 の決定の後に直す                                                                                                                                                                      | 入力の指定                                                                         |
| F-12 | 変えていない                                                                                                                                                              | J-05 の決定の後に直す                                                                                                                                                                      | 入力の指定                                                                         |
| F-13 | `bps-routine-register-schedule-cycle` の処理（`S-02`）                                                                                                                    | 待つジョブを「command の段（`task.steps`）を持つジョブ」とした。同じ書き方だった `cdt-routine-action-kind` も直した                                                                        | `src/exec/run/job-lock.ts`                                                         |
| F-14 | `bps-derived-project-scoped` の処理の表の後の文                                                                                                                           | 実行情報の再計算の委ね先を `P-09-01`（報告対象確定・進捗集計）とした                                                                                                                       | `cdfd-schedule` の `P-09-01`                                                       |
| F-15 | `bps-derived-document-wide` の入力                                                                                                                                        | 登録簿一覧の表示を進捗報告とした。同じ区分を書いている `bps-derived-standalone` の入力・出力も合わせた                                                                                     | `cdfd-overview`・`cdfd-schedule` の「データストア」                                |
| F-16 | `bps-derived-document-wide`・`bps-derived-standalone` の未決事項                                                                                                          | 参照先を、`bps-derived-project-scoped` の「未決事項」と文書名で書いた。未決は閉じていない                                                                                                  | `bps-derived-project-scoped` の「未決事項」                                        |
| F-17 | `cdfd-uc-schedule` のデータストア、「管理対象の確定から計画展開まで」の図と説明                                                                                           | 図の線を「agent 名簿」とし、人のメンバーとロールは `PM` が戦略を定めるときに参照すると書いた                                                                                               | `cdfd-schedule` の `P-04-02`                                                       |

### 5.2. 対象の外で見つけた点

- `bes-index` の「未作成」: PJR-086N で直し済みのため変えていない。「カタログ側の詳細化の対応」は未決事項に残る。同書が PM・BA の別項目で扱うと決めているため、変えていない。
- `cdfd-exec-cycle` の `E-07-07`: 「command の段（`task.steps`）を持つ Job」に直した。

### 5.3. 検証と残課題

- `P-09`・`P-10` が読み書きするデータストアを `cdfd-uc-schedule` と `cdfd-schedule` で突き合わせ、一致を確かめた。直した図の線・番号と、説明・表の行も一致している。
- J-01〜J-06 は決めていない。対象の文書の `status` は変えていない。
- 残るのは、J-01 の決定の後の F-11 と、J-05 の決定の後の F-12 である。
- lint と図の検査は親の検証で確かめる。

## 6. 関連ドキュメント

- 直した文書: [[cdfd-routine]]、[[cdfd-uc-routine]]、[[cdfd-uc-schedule]]、[[cdfd-exec-cycle]]、[[cdt-routine-action-kind]]、[[bps-routine-required]]、[[bps-routine-register-schedule-cycle]]、[[bps-derived-document-wide]]、[[bps-derived-project-scoped]]、[[bps-derived-standalone]]
- 根拠: [[prj-0001:pjr-fg8n-fable-review-business-flow-3]]、[[cdfd-overview]]、[[cdfd-schedule]]、[[br-routine-action-routing]]、[[bes-index]]
- 関連する直し: [[prj-0001:pjr-086n-fix-fable-findings-business-flow-2]]
