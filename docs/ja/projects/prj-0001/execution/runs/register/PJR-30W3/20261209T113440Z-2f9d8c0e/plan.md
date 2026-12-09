---
specdojo:
  id: prj-0001:xep-pjr-30w3-20261209t113440z-2f9d8c0e
  type: exec-plan
  rulebook: none
  task_id: PJR-30W3
  name: "移行の入口が symlink 経由の起動で何もせずに終わる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-30W3 移行の入口が symlink 経由の起動で何もせずに終わる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-30W3「移行の入口が symlink 経由の起動で何もせずに終わる」に対応する。

migrate-records.js の入口の判定（import.meta.url と process.argv[1] の比較）が、`node\_modules/specdojo` が symlink（npm link・pnpm）のときに一致せず、出力なし・終了コード 0 で何もしない。お知らせの案内どおりに流すと、移したと誤解する。

## 2. 対象項目

- `id`: PJR-30W3
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-30w3-migration-entry-symlink-noop.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-30W3/20261209T113440Z-2f9d8c0e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-08 に specdojo-specdojo で npm link した CLI に対し、node `node_modules/specdojo/dist/migrations/migrate-records.js` --project prj-0001 --dry-run を流すと、出力が空で終了コード 0 だった。readlink -f した実体のパスから流すと JSON の報告が出た
- 入口の判定は cli:src/migrations/migrate-records.ts の末尾の if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)。同じ形の判定が他の `migrate-*.ts` にもあるかは未確認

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

## 再開の指示（2026-12-09T11:41:27.123Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `cli:test-integration` で、足した `tests/src/migrations/migration-entry-symlink.integration.test.ts` の 4 件が落ちた。symlink を通さない起動（`direct`）も終了コード 1 になっている。`spawnSync` の cwd が一時ディレクトリのため、`--import tsx` が tsx を見つけられないのが原因とみられる。tsx を `sourceRoot` から解決した絶対の URL（例: `pathToFileURL(createRequire(import.meta.url).resolve("tsx"))` などの形）で渡すか、cwd に依存しない起動に直し、失敗したときに `stderr` を検査のメッセージに含める。入口の判定の直しはそのままでよい。手元の単体テストは `SPECDOJO_REPO_` で始まる環境変数を外して流す。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
