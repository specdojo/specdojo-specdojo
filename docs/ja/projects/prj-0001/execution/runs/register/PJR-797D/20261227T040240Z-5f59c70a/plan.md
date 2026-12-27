---
specdojo:
  id: prj-0001:xep-pjr-797d-20261227t040240z-5f59c70a
  type: exec-plan
  rulebook: none
  task_id: PJR-797D
  name: "register の実行の記帳の commit をまとめ、題名を分かりやすくする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-797D register の実行の記帳の commit をまとめ、題名を分かりやすくする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-797D「register の実行の記帳の commit をまとめ、題名を分かりやすくする」に対応する。

1 項目の実行で残る commit を減らし、題名と本文で何が起きたか分かるようにする。

## 2. 対象項目

- `id`: PJR-797D
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-30
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-797d-exec-bookkeeping-commit-consolidation.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-797D/20261227T040240Z-5f59c70a/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の意見（2026-12-27）: プロジェクトリポジトリの commit は多く、細かすぎて追うのが大変。題名を分かりやすくし、回数を減らし、同じ commit はまとめたい。案を示して承認を得た
- 計測（2026-12-27、直近 7 日）: 3,830 件。sync の取り込みの merge 779、exec の結果と同じ題名の merge 709、start 404、review 309、対応結果の転記 307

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

## 再開の指示（2026-12-27T05:11:26.407Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で 3 件落ちた。(1) `tests/tools/check-japanese-literals.test.ts`: `src/register/commit-message.ts` に日本語の文を直に書いている。既存のメッセージの表（日英）へ移す。(2) `tests/docs/specdojo/english-docs-japanese.test.ts`: 英語版の登録簿運用ガイドの表に日本語の題名の列がある。英語版には英語の題名だけを載せ、日本語の題名は日本語版に載せる。(3) `tests/src/shared/command-shape.test.ts`: 変えたコマンドの形のスナップショットを、意図した差か確かめて更新する。あわせて題名の形を見直す。項目の題名は「〇〇を直す」のような文で終わることが多く、「〇〇を直す に着手する」「〇〇を直す を完了にする」は文としてつながらない。「着手: 〇〇」「確認待ち: 〇〇」「完了: 〇〇」のように、起きたことを先頭に置く短い形にする（英語も同じ考え方）

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
