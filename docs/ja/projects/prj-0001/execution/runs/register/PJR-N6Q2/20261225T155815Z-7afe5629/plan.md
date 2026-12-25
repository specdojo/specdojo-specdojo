---
specdojo:
  id: prj-0001:xep-pjr-n6q2-20261225t155815z-7afe5629
  type: exec-plan
  rulebook: none
  task_id: PJR-N6Q2
  name: "specdojo 0.21.0 のリリースを Fable でレビューする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-N6Q2 specdojo 0.21.0 のリリースを Fable でレビューする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-N6Q2「specdojo 0.21.0 のリリースを Fable でレビューする」に対応する。

これまで ChatGPT に頼んでいた版ごとのレビューを、同じ観点と形で Fable が行う

## 2. 対象項目

- `id`: PJR-N6Q2
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-n6q2-release-review-0210.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-N6Q2/20261225T155815Z-7afe5629/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie の依頼（2026-12-26）: 版を上げるたびに ChatGPT にレビューしてもらっていたが、利用上限に当たっているため、Fable でレビューする
- 前回（0.20.0、ChatGPT、2026-12-24）の総合評価: 英語版の公開、成果物カタログの軽量化、文書間の整合の確認、実行の安全の向上を高く評価。特に評価した改善は、規模に応じた成果物の軽量化、事実の台帳、cross-deliverable-check、並行実行の安全
- 前回の残る課題: 1. 英語版の Onboarding の検査（中〜高。init --yes は日本語になる）、2. 翻訳の鮮度をリリースの条件にする（中）、3. ランディングページの英語化（普及上は高）、4. 大きな更新の後の実運用の検証（中。既存の project の更新、複数のオーケストレーターの長時間運転、Windows の実機）
- 前回の優先順位: 英語のランディングページと英語圏への発信が最優先、チュートリアルと事例・第三者の利用・0.20.x の安定化が高、型の品質の改善が中、新しい CLI の機能が低。新機能は原則止めるという勧め
- 前回の成熟度（0.19.2 → 0.20.0）: 基本機能 ◎→◎、型の体系 ◎→◎、成果物間の整合 ○→◎、品質評価 ◎→◎、複数の agent の運用 ◎→◎、障害時の復旧 ◎→◎、小規模への適用 ○→◎、国際化 △→○〜◎、普及の準備 ○→○〜◎、外部の利用実績 △→△
- 前回の数字: commit 260、変更したファイル 1,327、テストの成功 9,394 件（単体 7,647・結合 1,148・文書 599）、日英のファイル数の比 90.8%
- オーケストレーターが数えた今回の数字（確かめ直すこと）: commit 126（merge を除くと 52）、変更したファイル 460（追加 27・変更 433）、main の ci（run 51799522770）のテストの成功 9,753 件（単体 7,946・結合 1,197・文書 610）。公開は specdojo 0.21.0・docs-site 0.13.1・docs-lint 0.10.0
- リリースの経過: PJR-NGHM の対応結果。Windows の不具合は PJR-WR0Y。ランディングページは別のリポジトリ specdojo-lp にあり、この環境に無ければ公開サイトだけで確かめる
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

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
