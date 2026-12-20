---
specdojo:
  id: prj-0001:xep-pjr-1eez-20261220t083744z-38cb0363
  type: exec-plan
  rulebook: none
  task_id: PJR-1EEZ
  name: "modeline の移行のお知らせが、新しいリポジトリにも出る"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-1EEZ modeline の移行のお知らせが、新しいリポジトリにも出る

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-1EEZ「modeline の移行のお知らせが、新しいリポジトリにも出る」に対応する。

init しただけで modeline がすでに URL のリポジトリにも yaml-modeline-schema-url-0-19 が出る。お知らせの条件にファイルの中身を見るものを足し、相対の modeline があるときだけ出す。

## 2. 対象項目

- `id`: PJR-1EEZ
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-1eez-notice-modeline-false-positive.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-1EEZ/20261220T083744Z-38cb0363/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- - 0.19.1 の `npm pack` の確かめ（2026-12-20、オーケストレーター）で、新しく `init --yes --provider claude` しただけのリポジトリの `orchestrator brief` に、お知らせ `yaml-modeline-schema-url-0-19` が出た。init はすでに URL の modeline を書くため、移行の `--dry-run` は 0 件だった。
  - 原因: お知らせの条件が「`docs/specdojo/schemas/v1` が無い」かつ「`{base_path}/**/*.yaml` がある」だけで、modeline の中身を見ていない。お知らせの条件には、ファイルの中身を見るものが無い。
  - 0.19.1 の目玉の直しのため、リリースの前に直す（indie からリリースの準備を任されている、2026-12-20）。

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

## 再開の指示（2026-12-20T08:41:32.246Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の作業ツリーの変更（CLI 側の `files_contain`）を引き継ぎ、残りを終える。1 つ目は、`packages/update/src/notices.js` の条件の検証と判定を `files_contain` に対応させること（CLI と同じ意味、同じ除外）。2 つ目は、新しく init しただけのリポジトリでは出ず相対の modeline があると出ること、秘密のパスと symlink を読まないことのテストを足すこと。3 つ目は、変えたファイルを整え、関係するテストを流すこと。`packages/update/package.json` の版は変えない（オーケストレーターがリリースで上げる）。終えたら complete で終える。

## 再開の指示（2026-12-20T08:51:33.928Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の lint:ts で、`tests/src/notice/notice.test.ts` の 26 行目の `import()` の型注釈がエラー（`@typescript-eslint/consistent-type-imports`）になった。ファイルの先頭の `import type` に直す。ほかの変更は済んでいるので、これを直して `npx eslint tests/src/notice/notice.test.ts` と関係するテストを通し、complete で終える。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
