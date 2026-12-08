---
specdojo:
  id: prj-0001:xep-pjr-a9s4-20261208t143137z-5fd905e9
  type: exec-plan
  rulebook: none
  task_id: PJR-A9S4
  name: "plan の展開した規約の参照をプロダクトリポジトリの対象と数えない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-A9S4 plan の展開した規約の参照をプロダクトリポジトリの対象と数えない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-A9S4「plan の展開した規約の参照をプロダクトリポジトリの対象と数えない」に対応する。

repos で cli を宣言した prj-0001 では、plan の共通の規約の節の [[specdojo:...]] が cli:docs/... に展開され、targetedProductRepos が cli を対象と数える。そのため cli を変えない exec run --register がすべて「no product changes in cli」で waiting になる（PJR-JSEY の smoke で発覚）。

## 2. 対象項目

- `id`: PJR-A9S4
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-a9s4-plan-convention-refs-not-product-targets.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-A9S4/20261208T143137Z-5fd905e9/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-08 の PJR-JSEY の smoke（S3PZ の作業 9）で、executor は個票だけを変えて完了したのに、`block_reason`「no product changes in cli although the plan targets it」で waiting になった
- 原因: exec run の setup が expandPromptRefs(readPlanFile(planPath)) で plan を展開し、共通の規約の節の参照が cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md などになる。editOutcomeFailure（cli:src/exec/run/agent-pipeline.ts）がこの展開後の文面を targetedProductRepos（cli:src/exec/executor-outcome-checks.ts）に渡し、本文の `<repo>`:`<path>` の正規表現で cli を対象と判定する。失敗した plan を同じ手順で展開して ['cli'] が返ることを手元で再現した
- 利用者の決定（2026-12-08）: 直した CLI は 0.15.1 の公開の前に、specdojo-cli の npm link で specdojo-specdojo へ当てて先に試す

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

`共通規約 sha256:c8fd08dd3497a94a1cde8bf277d71ceac6d4f246d1916a20978cce50b1c9fd9f` `docs/ja/projects/prj-0001/execution/conventions/c8fd08dd3497a94a1cde8bf277d71ceac6d4f246d1916a20978cce50b1c9fd9f.txt`
