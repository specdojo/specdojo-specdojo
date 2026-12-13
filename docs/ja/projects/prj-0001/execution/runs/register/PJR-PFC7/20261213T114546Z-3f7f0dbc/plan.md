---
specdojo:
  id: prj-0001:xep-pjr-pfc7-20261213t114546z-3f7f0dbc
  type: exec-plan
  rulebook: none
  task_id: PJR-PFC7
  name: "統括オーケストレーターの設計を決める"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-PFC7 統括オーケストレーターの設計を決める

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-PFC7「統括オーケストレーターの設計を決める」に対応する。

PJR-M9H2 で、統括オーケストレーター（coordinator-orchestrator）が利用者の代わりに各 project の登録簿を読み、実行計画を作り、利用者が 1 回承認した計画の項目にだけ autopilot を付ける形に決めた。子の todo を並べて作る前に、コマンド・記録の書式・承認つきの autopilot の付与・統括の project の設定・新しいリポジトリへの移し方を 1 本の設計の文書にまとめ、子の todo の分け方を決める。この項目では src を変えない。

## 2. 対象項目

- `id`: PJR-PFC7
- `type`: todo
- `priority`: high
- `owner`: BA
- `due`: 2026-12-16
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-pfc7-coordinator-orchestrator-design.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-PFC7/20261213T114546Z-3f7f0dbc/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PJR-M9H2 の決定（2026-12-13、indie 承認）: ① 計画の一括承認。許す操作は読む・計画の案・承認された項目への autopilot（承認の記録への参照が必須）・起票・催促。close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリースは許さない。上限は 1 日 10 件・project ごとに同時 2 件。予約名 coordinator-orchestrator。置き場は specdojo-specdojo の prj-0000 で、新しいリポジトリへ移せる設計
- 9C2B の決定: 統括の管理の置き場は登録簿に新しい種類を足さず、統括用の project の epic・schedule（sch-milestones.yaml）・project をまたぐ todo で組む。既存の種類で表せないものが出たら、種類を足す decision を起票する
- 使える既存の仕組み: `external_projects` と project をまたぐ起票（`origin_project`・`origin_repository`）、受信箱と doctor の受信箱の行（5425）、autopilot と夜間の routine rtn-night-approved-register、epic の子の一覧 pjr-epic-items.md、dashboard、project move

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
