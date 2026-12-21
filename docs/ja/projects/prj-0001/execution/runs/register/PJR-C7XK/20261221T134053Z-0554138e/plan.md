---
specdojo:
  id: prj-0001:xep-pjr-c7xk-20261221t134053z-0554138e
  type: exec-plan
  rulebook: none
  task_id: PJR-C7XK
  name: "プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-C7XK プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-C7XK「プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる」に対応する。

run の統合で、project 側の commit は通った検査の hook を飛ばすが、プロダクト側の commit には渡していない。cli を変える run ごとに全件テストが重なり、その間ロックを持ってほかの run と記帳を待たせる

## 2. 対象項目

- `id`: PJR-C7XK
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-c7xk-product-commit-hook-skips.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-C7XK/20261221T134053Z-0554138e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 観測（2026-12-21）: PJR-BQXF の統合で、親の検証の `cli:test-unit`・`cli:test-integration` が passed なのに、cli への commit の lefthook が `npm test` を 8 分ほど流した。その間、PJR-C4KY の開始・6 件の起票・guarded-push の確認が待った。`cli:src/exec/repo-integration.ts` の `commitProductWorktree` は hook を飛ばす環境変数を渡していない。project 側は `integrationCommitSkipHooks` で渡している
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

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

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
