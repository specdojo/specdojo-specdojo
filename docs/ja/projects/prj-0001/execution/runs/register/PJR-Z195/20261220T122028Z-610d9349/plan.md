---
specdojo:
  id: prj-0001:xep-pjr-z195-20261220t122028z-610d9349
  type: exec-plan
  rulebook: none
  task_id: PJR-Z195
  name: "コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-Z195 コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-Z195「コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える」に対応する。

command-reference-exec の章立てを、目的ごとの ## とサブコマンドごとの同じ #### の並びに整え、残りの群のファイルの見本にする。

## 2. 対象項目

- `id`: PJR-Z195
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-z195-cmdref-exec-structure.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-Z195/20261220T122028Z-610d9349/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- - indie の指摘（2026-12-20）: コマンドリファレンスは分割して良くなったが、まだ読みにくい。`###` のレベルまで使って章立てを工夫すれば読みやすくなるのでは。
  - オーケストレーターの調べ: exec の章では、サブコマンドの中に見出しが無く、`exec run` は細かい場合分け（変更範囲の予約・rate limit・agent の決め方）が先に並び、基本の使い方と例が最後にある。サブコマンドの並びも、保守用の `exec shorten-run-dirs` が先頭で、よく使う `exec run` は 8 番目。
  - 進め方（indie の承認）: exec で形を決めて確かめ、残りの 5 つの群のファイルは別の項目でそれに合わせる。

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

## 再開の指示（2026-12-20T12:24:28.401Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回は完了条件を確かめただけで、章立ての変更をしないまま止まった。今回は `command-reference-exec.md` を実際に組み替えて終える。手順は次のとおり。1. 今のファイルを作業用に写し、見出しの行を除いた本文の行の一覧を取る。2. `##` を目的ごとに作り直し、各 `###` のサブコマンドを移す。3. 各 `###` の中に `####` の小見出しを立て、既存の段落・表・例をそのまま振り分ける。4. 1 の一覧と比べて、本文の行が欠けていないことを確かめる。5. 入口と参照を付け替え、`npm run lint:md` を通す。分量が多くても、途中で止めずに最後まで終える。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
