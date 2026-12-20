---
specdojo:
  id: prj-0001:xep-pjr-a8vh-20261220t071744z-fb68457c
  type: exec-plan
  rulebook: none
  task_id: PJR-A8VH
  name: "Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: PM
---

# Edit Plan: PJR-A8VH Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-A8VH「Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く」に対応する。

対話式 init と config init の後は agent の名簿と exec-defaults が無く exec が止まる。Quick Start は『その後の会話で必要に応じて設定します』とだけ書き、足し方（init --exec --provider `<name>` --project `<id>`）を示していない。

## 2. 対象項目

- `id`: PJR-A8VH
- `type`: todo
- `priority`: low
- `owner`: PM
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-a8vh-quick-start-add-exec-later.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-A8VH/20261220T071744Z-fb68457c/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 確かめたこと（prj-0002、0.19.0、2026-12-19、使い捨てのリポジトリ）: 対話式 init（provider と nickname の 2 問）→ config init --project prj-0001 --name … の後は .specdojo/agent-members.yaml と exec-defaults.yaml が無く、exec run --executor-by claude-executor --dry-run が『--executor-by agent nickname not found in agent-members.yaml』で止まる。config scaffold --provider claude を流しても名簿はできない（config scaffold には --exec が無い）。npx specdojo init --exec --provider claude --project prj-0001 を流すと、既にある project と登録簿を残して名簿と exec-defaults が足され、dry-run が sonnet-executor・sonnet-reporter で通る。
- 今の文書: quick-start-guide の会話の手順は『agent への委譲や開発環境は、その後の会話で必要に応じて設定します』。配布の skill specdojo-onboarding には config scaffold --provider と init --exec --provider --project の両方が挙がっている。
- LP（specdojo.org）は prj-0002:PJR-KF5F で、Do の前にオーケストレーターが init --exec --provider claude --project prj-0001 を提案する場面を載せた（PR #7）。文書と LP を揃えたい。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの todo。Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く。受け付ける。担当 PM・期限 2026-12-24（indie）。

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

## 再開の指示（2026-12-20T07:21:08.161Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回は agy の executor の利用枠が尽きて止まった。完了条件のとおりに進める。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
