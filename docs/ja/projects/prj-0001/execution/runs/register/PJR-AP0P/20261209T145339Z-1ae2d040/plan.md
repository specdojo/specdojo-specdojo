---
specdojo:
  id: prj-0001:xep-pjr-ap0p-20261209t145339z-1ae2d040
  type: exec-plan
  rulebook: none
  task_id: PJR-AP0P
  name: "prj-0002 の develop で index の生成が prj-0001 の登録簿の一覧の欠けで止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-AP0P prj-0002 の develop で index の生成が prj-0001 の登録簿の一覧の欠けで止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-AP0P「prj-0002 の develop で index の生成が prj-0001 の登録簿の一覧の欠けで止まる」に対応する。

prj-0002 の develop は prj-0001 の文書を持つが、設定の projects に prj-0001 が無いため一覧が作られず、specdojo build の index の段が止まる。exec run の worktree の準備も止まり、prj-0002 の run が流せない

## 2. 対象項目

- `id`: PJR-AP0P
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-09
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-ap0p-prj-0002-index-build-missing-register.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-AP0P/20261209T145339Z-1ae2d040/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002:PJR-RF1S の exec run --register --worktree（2026-12-09）が、worktree の準備の specdojo build で止まった。prj-0001:PJR-S3PZ の作業 13 で行った prj-0002 の移動の後の構成で起きる
- エラー: index build が「Generated project register index is missing or invalid: ja/projects/prj-0001/controls/project-register/generated/pjr-index.md」で exit 1。register build と yaml-pages build は通る
- 原因: specdojo-specdojo の project/prj-0002/develop は prj-0001 の develop から分かれたため docs/ja/projects/prj-0001 の 27,355 ファイルを持つ。prj-0002 の設定の projects は prj-0002 だけで、prj-0001 は `external_projects` のため register build が prj-0001 の一覧を作らない。index の生成（specdojo-cli の src/docs/doc-index.ts）は docs の下の controls/project-register のすべてに generated/pjr-index.md を求め、除外の設定が無い
- 選択肢（prj-0002 の indie の判断、2026-12-09）: B を推す。本体の index の生成を、設定に無い project の登録簿を飛ばすように直す。A（prj-0002 の develop から prj-0001 の文書を外す）は prj-0001 の develop の取り込みの運用に関わるため、採るかは prj-0001 で判断する。prj-0002 の文書 9 件に prj-0001 への wikilink がある。C（prj-0002 の projects に prj-0001 を足す）は分担の決まりに反するため採らない
- 影響: prj-0002 の PJR-RF1S は waiting で、worktree prj-0002-PJR-RF1S を残している。直った版を受け取ったら prj-0002 の側で exec resume する。prj-0002 の PJR-B3W9（親の検証の確かめ）も待つ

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
