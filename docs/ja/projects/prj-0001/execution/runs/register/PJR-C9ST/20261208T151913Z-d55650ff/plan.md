---
specdojo:
  id: prj-0001:xep-pjr-c9st-20261208t151913z-d55650ff
  type: exec-plan
  rulebook: none
  task_id: PJR-C9ST
  name: "規約の写しの同梱のテンプレートを実行中の CLI のパッケージから読み、specdojo:`<path>` で記録する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-C9ST 規約の写しの同梱のテンプレートを実行中の CLI のパッケージから読み、specdojo:`<path>` で記録する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-C9ST「規約の写しの同梱のテンプレートを実行中の CLI のパッケージから読み、specdojo:`<path>` で記録する」に対応する。

prj-0001 は exec のテンプレートを specdojo-cli の作業版から読み、規約の写しに cli:docs/... と書く。実行中の CLI と同じパッケージから読み、写しには導入のしかたに依存しない specdojo:`<path>` で記録し、agent・reporter に渡すときに開けるパスへ直す。

## 2. 対象項目

- `id`: PJR-C9ST
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-c9st-conventions-bundled-package-refs.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-C9ST/20261208T151913Z-d55650ff/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-09 の対話で利用者が決めた方針: 規約の写しのテンプレートは、作業版（cli:）ではなく同梱の npm パッケージを参照する。記録には `node_modules` を付けず、パッケージの中を指す specdojo:`<path>` で書く。[[specdojo:`<id>`]] と見た目が似るのは、どちらも SpecDojo のパッケージの中を指すため問題としない
- 現状: リソースは eject したもの → repos で宣言したリポジトリの作業版（working kata repo）→ 同梱の順で探す（cli:src/shared/template-resolution.ts）。写しの参照は cli:src/shared/plan-templates.ts の conventionsResourceReference が書き、prj-0001 では cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md になる。写しは agent に渡すとき文面のまま戻され、パスの書き換えはない
- 背景: exec のテンプレートと schema は CLI の版と対になる前提（eject できない）。作業版を優先すると npm の CLI と specdojo-cli の develop のテンプレートがずれ得る。specdojo-specdojo では npm link で `node_modules/specdojo` が specdojo-cli を指すため、同梱から読んでも手元の直しは使われる
- 導入のしかたで同梱の場所が変わる: npm は `node_modules/specdojo`、pnpm は `node_modules/.pnpm/...` への symlink、npx・global はリポジトリの外、npm link は specdojo-cli の作業ツリー。パッケージの中からの相対パスだけでは、agent が開けず、eject したファイル（利用リポジトリの docs/ja/specdojo/...）と区別できない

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

## 再開の指示（2026-12-08T15:37:59.872Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の実装（worktree に残る cli の変更）はそのまま使い、作り直さない。前回の手元で失敗した tests/src/exec/run/pinned-rate-limit.test.ts と tests/src/exec/pipeline-e2e.integration.test.ts は、オーケストレーターが SPECDOJO_REPO_* を外した環境で C9ST の変更のまま流し、17 件すべて通ることを確かめた（2026-12-09）。親の検証（cli:test-unit・cli:test-integration を含む）も前回すべて通っている。失敗は agent の環境変数によるもので、この項目の失敗ではない。今回は広いテストを流し直さず、追加・更新したテスト 4 ファイルだけを流し、変更の確認と報告を行う。報告の validations に、2 ファイルの扱いを上の事実のとおり書き、failed としない。

`共通規約 sha256:c8fd08dd3497a94a1cde8bf277d71ceac6d4f246d1916a20978cce50b1c9fd9f` `docs/ja/projects/prj-0001/execution/conventions/c8fd08dd3497a94a1cde8bf277d71ceac6d4f246d1916a20978cce50b1c9fd9f.txt`
