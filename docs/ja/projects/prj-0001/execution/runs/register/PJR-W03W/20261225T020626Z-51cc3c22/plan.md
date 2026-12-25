---
specdojo:
  id: prj-0001:xep-pjr-w03w-20261225t020626z-51cc3c22
  type: exec-plan
  rulebook: none
  task_id: PJR-W03W
  name: "直した完成例の採点で残った指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-W03W 直した完成例の採点で残った指摘を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-W03W「直した完成例の採点で残った指摘を直す」に対応する。

直した完成例 44 件の採点で要修正になった 6 件と、重要フローの追跡先の誤りを直す

## 2. 対象項目

- `id`: PJR-W03W
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2027-01-05
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-w03w-regrade-fix-round3.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-W03W/20261225T020626Z-51cc3c22/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。採点の run は `regrade-1225-k2`
- `bdd-sample` F001・F004（86 点）: 取引 ID が「売上記録」の項目に無く、売上 ID との関係が分からない。受付状態の値が無いことを受付済みと扱わないとするが、`ifx-api-sample` は 409 を受付済みとして扱う
- `cop-sample` F008（83 点）: `otp-index-sample` が定める権限の検証が、動作確認の手順にも GO3 にも無い
- `kinuya-accounting-br-receivable-check-sample` F005（86 点）: 1〜11 月分が不一致の月は、当月の最後のファイルが照合済みにならないため、Z-02 の直し方と前提が矛盾する
- `opr-change-sample` F005（87 点）: 同じ取得日の取得は同じ世代を上書きするため、適用前の手動バックアップが、適用後の夜間の取得で上書きされうる
- `pm-communication-plan-sample` F002（90 点）: 登録簿の同行レビュー担当の情報要求に応える機会が無い
- `prj-success-criteria-and-acceptance-criteria-sample` F001（92 点）: スコープの日次売上一覧・在庫低下一覧を確かめる受入条件が無い
- `sysd-critical-flows` の `CF-U01` が、CDFD との照合の追跡先を、対象に含めていない PJR-Y2X4 にしている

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
