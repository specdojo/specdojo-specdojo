---
specdojo:
  id: prj-0001:xep-pjr-yyhb-20261211t140509z-c5c83792
  type: exec-plan
  rulebook: none
  task_id: PJR-YYHB
  name: "projects.specdojo.org のサイドバーから個票を 1 件ずつ並べるのをやめ、登録簿の一覧の入口だけにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-YYHB projects.specdojo.org のサイドバーから個票を 1 件ずつ並べるのをやめ、登録簿の一覧の入口だけにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-YYHB「projects.specdojo.org のサイドバーから個票を 1 件ずつ並べるのをやめ、登録簿の一覧の入口だけにする」に対応する。

サイドバーが個票 1,565 件などへのリンク 1,891 本を全ページの HTML に埋め込み、個票のページの 9 割（約 770 KB）を占め、成果物が 200 MB になって GitHub Pages の配置が打ち切られる。個票はサイドバーに並べず、登録簿の一覧と集計ビューから辿る

## 2. 対象項目

- `id`: PJR-YYHB
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-12
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-yyhb-docs-site-sidebar-without-register-items.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-YYHB/20261211T140509Z-c5c83792/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-11）: 案 1（サイドバーから個票を外し、登録簿の一覧への入口だけにする）を採る
- 2026-12-11 の測定: projects.specdojo.org の個票のページは約 860 KB のうちサイドバーが約 770 KB（リンク 1,891 本）。トップのページは約 6 KB。成果物は 204 MB で、配置の同期（`syncing_files`）が既定の 10 分を 3 回続けて超えた（待ち時間は 30 分に延ばした）
- 実行記録の plan・result は既にサイドバーとページから外し、GitHub へリンクしている（exec-record-paths.ts）。同じ考え方を個票にも当てる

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

## 再開の指示（2026-12-11T14:15:47.791Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の cli:typecheck が失敗した。`packages/docs-site/.vitepress/register-item-paths.ts` の 1 行目の相対の import に拡張子 `.js` を付ける（TS2835）。`tests/packages/docs-site/register-item-paths.test.ts` の 38 行目の引数に型を書く（TS7006）。直した後に `npx tsc -b --noEmit` が通ることを確かめる。

## 再開の指示（2026-12-11T14:20:01.525Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の再開で型のエラーは直り、`npx tsc -b --noEmit` は通る。runner は対象ごとの対応（target coverage）の `path` を、変わったファイルの一覧（`cli:` などの接頭辞つき）と照らす。cli のファイルの対応の `path` は `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md` のように `cli:` を付けて書く。コードは変えなくてよい。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
