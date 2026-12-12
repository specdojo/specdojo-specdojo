---
specdojo:
  id: prj-0001:xep-pjr-ektn-20261212t085201z-f6001453
  type: exec-plan
  rulebook: none
  task_id: PJR-EKTN
  name: "job の実行の記録（runs/job/）の残し方を決める"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-EKTN job の実行の記録（runs/job/）の残し方を決める

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-EKTN「job の実行の記録（runs/job/）の残し方を決める」に対応する。

夜間の job の実行の記録が作業ツリーに commit されないまま残る。runs/job/ を commit するか・同期のブランチへ送るか・残さないかを決めて揃える

## 2. 対象項目

- `id`: PJR-EKTN
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-ektn-job-run-records.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-EKTN/20261212T085201Z-f6001453/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-12 時点で runs/job/ は 1,152 ファイルが git 管理下にあり、job-nightly-integration-tests の 20261211T190000Z の回が未追跡のまま残っていた（c09522b4 で commit した）
- XZZM の範囲の外として切り出した（2026-12-12、リリースの後に回した作業）
- 12/11 から 12/12 の昼までに routine のブランチへ 175 件の commit が入った。毎時の rtn-exec-watch-scan と rtn-dashboard-refresh の取り合い（take）と記録（record）が各 17 件で、routine の 1 回ごとに 2 回 commit・push している
- routine の次の実行の時刻は手元の状態（.specdojo の local state）にあり git に依らない。Job の idempotency と checkpoint は runs/job/ の job-run.json と手元の noop の記録から読む。見張りの手当て（watch.remedies）は prj-0001 では設定していない
- 利用者の決定（2026-12-12）: routine・job・watch の commit と push は極力少なくする。取り合いの回避（lease）は必要。案: 1 記録を lease から切り離す、2 lease を develop へ取り込まない、3 routine ごとに lease の有無を選ぶ（dashboard の作り直しと見張りは lease なし）、4 報告は 1 日 1 回まとめて取り込む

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

## 再開の指示（2026-12-12T09:18:19.494Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `test-unit` で、`tests/src/routine/execution.test.ts` の「records a failure without a job run in Git and releases its local lock」が落ちた（git の呼び出しが 2 回の見込みに対し 0 回）。routine の失敗の記録を git に入れなくした今回の変更による意図どおりの変化なら、テストの名前と見込みを新しい動き（失敗の記録は手元に書き、git を呼ばない、手元のロックは放す）に合わせて直す。実装の漏れなら実装を直す。どちらと判断したかと理由を個票の対応結果に書く。ほかの変更は増やさない。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
