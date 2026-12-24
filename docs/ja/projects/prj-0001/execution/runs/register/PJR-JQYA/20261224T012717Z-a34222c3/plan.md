---
specdojo:
  id: prj-0001:xep-pjr-jqya-20261224t012717z-a34222c3
  type: exec-plan
  rulebook: none
  task_id: PJR-JQYA
  name: "監査の残りの指摘を直す（実行のしくみと登録簿）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-JQYA 監査の残りの指摘を直す（実行のしくみと登録簿）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-JQYA「監査の残りの指摘を直す（実行のしくみと登録簿）」に対応する。

3 つの監査の指摘のうち、0.20.0 の前に直さないものを仕分けて直す

## 2. 対象項目

- `id`: PJR-JQYA
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-jqya-audit-rest-after-0200.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-JQYA/20261224T012717Z-a34222c3/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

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

## 再開の指示（2026-12-24T02:02:25.984Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `cli:lint-ts` だけが失敗した。`tests/src/exec/product-branch-records.integration.test.ts` の 15 行目、`tests/src/exec/queue-cancel-race.test.ts` の 19 行目、`tests/src/register/fetch-sync-branch.integration.test.ts` の 11 行目と 22 行目の `import()` の型注釈を、`import type` の文に直し、`npm run lint:ts` のエラーが 0 件になることを確かめる。あわせて、申し送りに書いた `tests/src/exec/scheduler-lock-async.test.ts` の「reports the owner periodically」が、実時間の heartbeat の影響で落ちないように、テストの側だけを直す。直したら、このファイルを 5 回続けて流して通ることを確かめ、対応結果と申し送りを合わせる。統合先を取り込んだ英語版の `source_hash` が今の日本語版と違えば、計算し直す。ほかの変更はそのまま残す。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
