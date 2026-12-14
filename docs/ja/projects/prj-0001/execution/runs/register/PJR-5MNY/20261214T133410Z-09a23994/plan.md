---
specdojo:
  id: prj-0001:xep-pjr-5mny-20261214t133410z-09a23994
  type: exec-plan
  rulebook: none
  task_id: PJR-5MNY
  name: "Contract-Based Testing の型の用語を言い換える（自分の契約・相手の契約、代役、導通テスト）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-5MNY Contract-Based Testing の型の用語を言い換える（自分の契約・相手の契約、代役、導通テスト）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-5MNY「Contract-Based Testing の型の用語を言い換える（自分の契約・相手の契約、代役、導通テスト）」に対応する。

利用者の指摘で、段の名前を「自分の契約のテスト／相手の契約のテスト」に、テストダブルを「代役（テストダブル）」と説明つきに、smoke を「導通テスト（smoke テスト）」に言い換える

## 2. 対象項目

- `id`: PJR-5MNY
- `type`: todo
- `priority`: high
- `owner`: BA
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-5mny-cbt-terms.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-5MNY/20261214T133410Z-09a23994/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の指摘（2026-12-14、indie）: 「相手に前提とする契約のテスト」が日本語として分かりにくい。テストダブルがいきなり出てきて意味が分からない。smoke は導通テストとした方がよい
- 利用者は 2026-12-14 にオーケストレーターの推奨の案（自分の契約・相手の契約、代役を主な言葉にして説明を足す、導通テストを本文の名前にし ISTQB の smoke テストを出典に残す、ID は変えない）を承認した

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

## 再開の指示（2026-12-14T13:38:11.848Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 一括置換（sed・perl・node のスクリプト）は使わず、文書ごとに編集の道具で直す。まず cbt-policy の rulebook の用語定義と用語の対応を直し、それに合わせて残りの文書を 1 つずつ直す。型の ID（`cbt-smoke`）・ファイル名・テスト名（`kinuya-smoke` など）・出典の用語の smoke は変えない。直した後に、旧い言い方（自分が保証する契約・相手に前提とする契約・保証か前提か）が本文に残っていないことを grep で確かめる

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
