---
specdojo:
  id: prj-0001:xep-pjr-6jdc-20261225t223842z-ad52048a
  type: exec-plan
  rulebook: none
  task_id: PJR-6JDC
  name: "初めての導入で、案内どおりに進めない所を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-6JDC 初めての導入で、案内どおりに進めない所を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-6JDC「初めての導入で、案内どおりに進めない所を直す」に対応する。

init の一括の設定でニックネームが保存されない、案内するブランチの名前が違う、次の手順の順が逆、という 3 つと軽い文の誤りを直す

## 2. 対象項目

- `id`: PJR-6JDC
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-28
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-6jdc-onboarding-first-run-fixes.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-6JDC/20261225T223842Z-ad52048a/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- PZVF の No 1（npm の 0.21.0 で再現済み）: `init --yes --nickname <名前>` の後も `orchestrator brief` が `missing-nickname` を出す
- No 2（再現済み）: README と Quick Start は `git init -b develop` で始めるが、brief は `project/prj-0001/develop` を作るよう案内する。`init` は `integration_branch` を書かない
- No 3（再現済み）: init の「次の手順」は commit より起動を先に案内する。commit の無いまま brief の案内に従うと、ブランチの作成が失敗する
- 軽い指摘は PZVF の対応結果の表の No 6〜17 にある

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
