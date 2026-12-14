---
specdojo:
  id: prj-0001:xep-pjr-r9mt-20261214t141450z-51210997
  type: exec-plan
  rulebook: none
  task_id: PJR-R9MT
  name: "register の変化を数える監視の部品と register changes を作る"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-R9MT register の変化を数える監視の部品と register changes を作る

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-R9MT「register の変化を数える監視の部品と register changes を作る」に対応する。

Git の ref から register の変化（新規・遷移・受信箱）をカーソルつきで数える部品と、読み取りのコマンド register changes を作る（統括では管理する全 project）

## 2. 対象項目

- `id`: PJR-R9MT
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-r9mt-register-changes.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-R9MT/20261214T141450Z-51210997/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PJR-9SCM で設計した統括のガイドの「register の変化の通知」の章の「実装の分け方の案」の 1 段目。cli は feature/coordinator で統合する
- 利用者は 2026-12-14 夜、PTY の件を朝まで自律で進めるよう指示した（indie）。node-pty は案 A で承認済み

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

## 再開の指示（2026-12-14T14:25:13.314Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 実装と対象のテストは前回の実行で済んでいる。親の検証（`npm run lint:ts`・`npm run typecheck`・`npm test`）は executor の後に runner が流すため、executor では流さず、完了の判定に含めない。足りないものが無ければ作業を変えずに complete と報告する

## 再開の指示（2026-12-14T14:37:44.135Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の再開で、検証の欄に ・・ を not_run と書いたため、runner が失敗として止めた。executor が流していないコマンドは検証の欄に書かない（親の検証は runner が別に流して記録する）。executor が流したテスト（新しい単体・結合テスト、・）だけを書き、作業は変えずに complete と報告する

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
