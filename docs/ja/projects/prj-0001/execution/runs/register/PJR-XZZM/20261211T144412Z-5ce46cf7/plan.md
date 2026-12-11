---
specdojo:
  id: prj-0001:xep-pjr-xzzm-20261211t144412z-5ce46cf7
  type: exec-plan
  rulebook: none
  task_id: PJR-XZZM
  name: "routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-XZZM routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-XZZM「routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ」に対応する。

cron の routine の記録（報告・job の実行記録・watch の記録）が作業ツリーに残り続けるため、3 つ目の同期の種類 routine を足して専用ブランチへ記帳する。同じブランチへの fast-forward の push で実行枠を取り合い、複数のマシンで同じ回を二重に実行しない

## 2. 対象項目

- `id`: PJR-XZZM
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-12
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-xzzm-routine-sync-branch-lease.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-XZZM/20261211T144412Z-5ce46cf7/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-11）: 次のリリース（0.16.0）の前に入れる。routine を複数のマシンで起動しないよう、sync/routine で制御する
- 今の同期の種類は register と exec-events（cli:src/shared/specdojo-config.ts の `SYNC_BRANCH_KINDS`）。develop への取り込みは register branch-merge
- 2026-12-08〜12-10 の routine の記録 97 ファイルが commit されずに残っていた（オーケストレーターが 8ef46433 でまとめて commit した）
- watch の生の記録（events・diagnoses）も、今は routine の記録として同じブランチに置く。残すかどうかの見直しは別の項目にする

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

## 再開の指示（2026-12-11T15:10:13.408Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の cli:typecheck が失敗した。`tests/src/routine/routine.test.ts` の 578 行目の記録に、新しく足した鍵 `forced` が無い（TS2741）。608 行目の `Record<RoutineSkipReason, true>` に `lease` が無い（TS2741）。どちらも足し、`npx tsc -b --noEmit` が通ることを確かめる。cli のファイルの対象の対応の `path` は `cli:` を付けて書く。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
