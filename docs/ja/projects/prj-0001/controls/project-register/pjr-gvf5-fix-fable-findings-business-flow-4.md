---
specdojo:
  id: prj-0001:pjr-gvf5-fix-fable-findings-business-flow-4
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
  registered_at: "2027-01-01T15:38:20Z"
  completed_at: "2027-01-01T15:58:49Z"
  conclusion: 13 文書の指摘 16 件をすべて直し、照らしていなかった範囲の違い 7 か所も直した。残った点は後続の項目で扱う
  derived_from:
    - PJR-E9MD
  depends_on:
    - PJR-E9MD
---

# PJR-GVF5 廃止・並行作業・報告・安全の境界の 13 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-E9MD の指摘 16 件（D・P・R・S の各番号）を直す。人が決めること（J-01〜J-06）は変えない

## 2. 入力

- PJR-E9MD の対応結果の「指摘」の表（D-01〜D-05、P-01〜P-08、R-01・R-02、S-01）と「文書どうしの食い違いと、正しいとする側」
- J-01〜J-06 は indie がこれから決める。D-02 は残る差だけに書き直し、どちらに合わせるかは決めない。P-07 は経路の規則と判定例だけを直し、U-01 の枝の間の方向は未決のまま残す
- S-01 の bps-config-change-proposal-approval は、ready への昇格が承認済みの 12 文書の 1 つなので、指摘の点だけを直す
- PJR-E9MD が src と行ごとに照らしていないと書いた範囲（bps-parallel-isolation-work の S-02・E-02、bps-parallel-sync-integration の S-01〜S-04・E-01〜E-03・E-05、bps-parallel-main-promotion の S-01・S-05・E-02〜E-04）も照らし、違えば直す

## 3. 完了条件

- 指摘 16 件の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- 入力に挙げた「照らしていない範囲」を `src/` と照らし、段・例外ごとに、合う・違う（直した）が表にある。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-06 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                             |
| --- | -------------------------------- | ---- | ---- | ---------------------------------------------------------------- |
| 1   | D-01・P-01・P-05（重い）を直す   | DEV  | done | 3 件とも直した                                                   |
| 2   | 残りの軽い指摘を直す             | DEV  | done | 13 件とも直した。D-02・P-07 は、人が決める部分を未決のまま残した |
| 3   | 照らしていない範囲を実装と照らす | DEV  | done | 15 の段・例外を照らし、違う 8 つを直した                         |

## 5. 対応結果

指摘 16 件をすべて直し、照らしていなかった範囲を `src/` と照らして、違う所も直した。指摘の誤りは見つからなかった。対象の文書の `status` は変えていない。

### 5.1. 指摘 16 件の結果

| ID   | 直した文書                                                   | 直した章                                                                   | 直した内容                                                                                                                                     |
| ---- | ------------------------------------------------------------ | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | `bps-deprecation-storage`                                    | 前提条件、処理（`S-02`）、例外（`E-04`）、受入観点                         | 別リポジトリの文書は `E-04` で止め、担当がそのリポジトリで移してカタログの `path` を直すとした。受入観点を同じリポジトリと別リポジトリに分けた |
| D-02 | `bps-deprecation-process`                                    | 未決事項（1 行目）                                                         | 残る差（影響分析と追従の管理の担当）だけに書き直した。どちらに合わせるかは決めていない（J-02）                                                 |
| D-03 | `bps-deprecation-process`                                    | 未決事項（2 行目）                                                         | 参照を `sf-index` の `SF-DEPR-01` の行とその後の文へ直した                                                                                     |
| D-04 | `cdfd-deprecation`                                           | 適用範囲、データストア、概念データフロー、個別プロセス主要入出力           | 登録簿を足し、図の線の番号と説明の番号を振り直した                                                                                             |
| D-05 | `cdfd-deprecation`                                           | 概念データフローの説明、グループ外への委譲                                 | `cdfd-schedule` への委譲に、移動後の索引と表示の再生成（`P-10`）を足した                                                                       |
| P-01 | `bps-parallel-required`                                      | 入力、処理（`S-04`）、例外（`E-02`）、受入観点                             | 止まった先行は、未統合の変更のファイルとだけ比べる（調べられなければ予約した範囲の全体）とした                                                 |
| P-02 | `bps-parallel-required`                                      | 処理の表の後、例外（`E-02`）                                               | 予約が外れる 4 つ目の例外として、人の要求で解く操作を足した                                                                                    |
| P-03 | `bps-parallel-required`、`bps-parallel-main-promotion`       | 処理（`S-04`、`S-05`）、受入観点                                           | 古い予約の条件を実装に合わせた。`bps-parallel-main-promotion` は条件を書かず参照にした                                                         |
| P-04 | `bps-parallel-required`                                      | 処理（`S-03`・`S-05`）、受入観点                                           | 調べるだけの項目は範囲を持たず、待たせないことを足した                                                                                         |
| P-05 | `bps-parallel-sync-integration`                              | 概要、処理（`S-05` と表の後）、出力、例外（`E-04` と到達点の表）、受入観点 | 取り込みを `S-05` から外し、行う時点を登録項目・途中・統合後のレビュー・schedule に分けて書いた                                                |
| P-06 | `bps-parallel-main-promotion`                                | 概要、トリガー（`T-02`）、入力、処理（`S-02`）、例外（`E-02`）、受入観点   | 登録項目の実行の終わりに 1 回取り込むことと、止まった場合の扱いを足した                                                                        |
| P-07 | `br-branch-integration-direction`                            | 入力、判定規則（`R-04`・`R-05`）、判定例、メモ                             | 同期先を使わない場合の経路を `R-05` と判定例にした。`U-01` の枝の間の方向は未決のまま残した（J-04）                                            |
| P-08 | `bps-parallel-isolation-work`、`bps-parallel-main-promotion` | 入力、処理（`S-01`、`S-04`）、例外（`E-01`）、受入観点                     | 使い直すのは再開だけとし、新しい実行での残りの扱い（断る・退避して作り直す・明示で消す）を足した                                               |
| R-01 | `bps-reporting-monitoring-detection`                         | トリガーの後の文、復元の根拠                                               | 週報の定期実行の定義を置いていないと直し、無いファイルを根拠から外した                                                                         |
| R-02 | `bps-reporting-consistency-delegation`                       | 復元の根拠                                                                 | 週報の定期実行の定義は無いと直した                                                                                                             |
| S-01 | `bps-config-change-proposal-approval`                        | 処理（`S-02`）                                                             | 違反の列挙を、`br-agent-config-safety-boundary` の `V-01`〜`V-07` への参照に置き換えた                                                         |

### 5.2. 照らしていなかった範囲の結果

| 文書                            | 段・例外       | 結果           | 実装で確かめたこと                                                                                     | 根拠                                                                                         |
| ------------------------------- | -------------- | -------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `bps-parallel-isolation-work`   | `S-02`         | 違う（直した） | 依存を作業場所ごとに用意することは合う。用意は統合と同じ順番に並ぶため、ほかのタスクの統合は待つ       | `src/exec/worktree.ts`、`src/exec/run/register-worktree.ts`、`src/exec/run/schedule-mode.ts` |
| `bps-parallel-isolation-work`   | `E-02`         | 違う（直した） | 利用者の確定待ちを変えないことは合う。作業場所を使い直すのは登録項目の再開だけで、新しい実行は作り直す | `src/exec/run/schedule-prepare.ts`、`src/exec/run/register-resume.ts`                        |
| `bps-parallel-sync-integration` | `S-01`         | 合う           | 検査の枠は合流した実行と共有し、空くまで待つ                                                           | `ParentValidationGate`                                                                       |
| `bps-parallel-sync-integration` | `S-02`         | 合う           | 統合可否によらず結果を記述して確認する                                                                 | `src/exec/run/register-finalize.ts`                                                          |
| `bps-parallel-sync-integration` | `S-03`         | 違う（直した） | 状態と主体の照合は schedule のタスクだけが行う                                                         | `readCompletionPreflight`                                                                    |
| `bps-parallel-sync-integration` | `S-04`         | 違う（直した） | 登録項目は個票と審査待ちへの遷移を 1 件で転送する。schedule の完了は統合と片付けの後に記録する         | `src/exec/run/register-finalize.ts`、`src/exec/run/schedule-integrate.ts`                    |
| `bps-parallel-sync-integration` | `E-01`         | 合う           | 検査の失敗・時間超過で統合不可とし、ほかのタスクは続ける                                               | `ParentValidationGate`                                                                       |
| `bps-parallel-sync-integration` | `E-02`         | 違う（直した） | schedule だけに起き、主体が替わっていれば現在の主体で中断を記録する                                    | `readCompletionPreflight`                                                                    |
| `bps-parallel-sync-integration` | `E-03`         | 合う           | 統合先を戻し、作業場所と予約を残す。先に統合したプロダクトリポジトリは戻さないことを処理に補った       | `src/exec/worktree-ops-merge.ts`                                                             |
| `bps-parallel-sync-integration` | `E-05`         | 違う（直した） | 記述からの再開でも、検査が不足・失敗している場合と統合先を取り込んだ場合は流し直す                     | `refreshParentValidationsForReporterResume`                                                  |
| `bps-parallel-main-promotion`   | `S-01`         | 合う           | 登録項目の審査待ちは統合の前、schedule の完了は片付けの後に記録する                                    | `src/exec/run/register-finalize.ts`、`src/exec/run/schedule-integrate.ts`                    |
| `bps-parallel-main-promotion`   | `S-05`         | 違う（直した） | 枠の解放は合う。古い予約の条件が違った                                                                 | `src/exec/run/change-scope.ts`                                                               |
| `bps-parallel-main-promotion`   | `E-02`         | 違う（直した） | 公開の失敗は合う。実行の終わりの取り込みの停止が無かったので足した                                     | `src/shared/register-branch.ts`、`src/exec/run/sync-intake.ts`                               |
| `bps-parallel-main-promotion`   | `E-03`・`E-04` | 合う           | 実行中のまま残ったタスクを示す。確定できない記録は残して次の操作を示す                                 | `src/exec/trailing-records.ts`                                                               |

### 5.3. 連動して直した文書

| 文書                            | 直した理由                                                                                                  |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `bac-deprecation`（未決の表）   | 別リポジトリの保管を「BPS に定めがない」としていたが、D-01 で手順を定めた。残る未決は完了の記録だけになった |
| `bac-multi-project`（`BAC-05`） | 取り込みが止まる時点と再開の仕方を、P-05・P-06 に合わせた                                                   |
| `bac-reporting`（未決の表）     | 業務プロセス仕様の記述は R-01・R-02 で直ったため、削除前のまま残る文書を帳票仕様に直した                    |

`sf-task-execution` は直した後の内容と合うため、変えていない。`cdfd-overview` の図は登録簿との線を持たないが、要約の図なので変えていない。

### 5.4. 残課題

- J-01〜J-06 は決めずに残した。
- schedule で統合だけをやり直す再開は、統合先を取り込んだ後に検査を流し直さない。業務の規則と実装が違うため、`bps-parallel-sync-integration` の未決事項に足した。実装を直すか規則を緩めるかを決める必要がある。
- 作業場所の片付けに失敗したとき、`bps-parallel-main-promotion` の `E-01` と `bps-task-judgment-integration` の `S-06` は「完了を取り消さず警告」と書く。実装は、schedule では中断を記録して完了にせず、登録項目では審査待ちのまま失敗で終える。警告だけになるのは枝の削除の失敗である。入力の範囲の外なので直していない。
- `bds-progress-report` の 3 か所と [[prj-0001:pjr-3tmc-weekly-report-enable-routine|PJR-3TMC]] は、削除済みの `rtn-weekly-report` があるように書いている。対象の外なので直していない。
- 親の検証が行う検査（lint など）は、この作業では流していない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-e9md-fable-review-business-flow-4|PJR-E9MD]]、[[br-agent-config-safety-boundary]]、[[sf-index]]
- 直した文書（廃止）: [[bps-deprecation-storage]]、[[bps-deprecation-process]]、[[cdfd-deprecation]]
- 直した文書（並行作業）: [[bps-parallel-required]]、[[bps-parallel-isolation-work]]、[[bps-parallel-sync-integration]]、[[bps-parallel-main-promotion]]、[[br-branch-integration-direction]]
- 直した文書（報告・安全の境界）: [[bps-reporting-monitoring-detection]]、[[bps-reporting-consistency-delegation]]、[[bps-config-change-proposal-approval]]
- 連動して直した文書: [[bac-deprecation]]、[[bac-multi-project]]、[[bac-reporting]]
- 残課題の影響先: [[bds-progress-report]]、[[bps-task-judgment-integration]]、[[prj-0001:pjr-3tmc-weekly-report-enable-routine|PJR-3TMC]]
