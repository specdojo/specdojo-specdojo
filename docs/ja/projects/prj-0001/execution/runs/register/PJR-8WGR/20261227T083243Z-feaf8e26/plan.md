---
specdojo:
  id: prj-0001:xep-pjr-8wgr-20261227t083243z-feaf8e26
  type: exec-plan
  rulebook: none
  task_id: PJR-8WGR
  name: "project を作る前に init --devcontainer を流すと、作業ツリーの置き場が project の設定と食い違う"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-8WGR project を作る前に init --devcontainer を流すと、作業ツリーの置き場が project の設定と食い違う

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-8WGR「project を作る前に init --devcontainer を流すと、作業ツリーの置き場が project の設定と食い違う」に対応する。

LP と README の Dev Container の手順どおりに進めると、devcontainer の volume は ../worktrees、project の `worktree\_base` は ../`<repo>-worktrees` になり、導入直後から配布ファイル 2 つに差分があると注意が出る

## 2. 対象項目

- `id`: PJR-8WGR
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-30
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-8wgr-init-devcontainer-worktree-base-mismatch.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-8WGR/20261227T083243Z-feaf8e26/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002:PJR-8JET で LP の手順を使い捨てのリポジトリで通したときに見つけた（2026-12-27）。利用者（indie）が 0.22.0 の公開前に直す前提での起票を承認した
- 再現（0.21.0 の公開版と、0.22.0 の準備中の cli の develop を npm pack した版の両方）: git init -b main、npm install --save-dev specdojo、対話の npx specdojo init --devcontainer（claude）、commit、git switch -c project/prj-0001/develop main、npx specdojo init --exec --provider claude --project prj-0001。続けて orchestrator brief を流すと distributed-files の注意が出る。project を config init --project で作っても同じ
- 差分は .devcontainer/devcontainer.json の worktrees の volume の target と、.devcontainer/post-create.sh の `WORKTREE_DIR` の 2 か所。どちらも ../worktrees から ../`<repo>-worktrees` に変わる
- 見込みの原因: init は project があるときだけ `worktree_base` を devcontainer の生成へ渡す（cli の src/init/init.ts の 1322 行付近）。無いときは ../worktrees になる。後で作る project の `worktree_base` は defaultWorktreeBase で ../`<repo>-worktrees` になる
- コンテナの作成と exec run は試していない。volume から外れて速度が落ちることは、設定の差からの見込み
- 仕分け（2026-12-27、specdojo-orchestrator）: 理由: 0.22.0 の公開前に直す。原因を確かめ、範囲を対応方針に書いた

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
