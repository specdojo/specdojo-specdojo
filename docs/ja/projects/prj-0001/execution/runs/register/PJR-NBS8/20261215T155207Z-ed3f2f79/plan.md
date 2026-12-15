---
specdojo:
  id: prj-0001:xep-pjr-nbs8-20261215t155207z-ed3f2f79
  type: exec-plan
  rulebook: none
  task_id: PJR-NBS8
  name: "grade run で複数の文書を評価役を振り分けて並べて評価できるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-NBS8 grade run で複数の文書を評価役を振り分けて並べて評価できるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-NBS8「grade run で複数の文書を評価役を振り分けて並べて評価できるようにする」に対応する。

grade run は project ごとに 1 本ずつ文書を順に評価するため、26 文書で約 2.5 時間かかった。1 つの run の中で評価役（claude・codex・agy）を振り分けて並べ、結果の書き込みだけを順にする

## 2. 対象項目

- `id`: PJR-NBS8
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-nbs8-grade-parallel-graders.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-NBS8/20261215T155207Z-ed3f2f79/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-15、indie の依頼: grade を claude 3・codex 1・agy 2 で並べて早く終わらせたい。今の CLI は project の grade のロックで直列になり、agy の同時実行は exec-defaults で 1 のため、そのままではできなかった
- 1 文書あたり codex（sol-review-executor）で約 6 分かかった（run kata-cbt-k-and-592z-grade）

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

## 再開の指示（2026-12-15T16:14:03.392Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 実装は完了条件に沿っている。次の 2 点だけを直す。ほかは変えない。(1) `CHANGELOG.md` は項目では変えない決まりのため、cli の `CHANGELOG.md` を変更前の内容に戻す。足した行の文案は、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（追加）と一緒に移す。対応結果の中の「CHANGELOG の Unreleased に追加した」という記述も直す。(2) `src/grade/run.ts` の `REQUEST_EXCLUDED_OPTIONS` に `parallel` を足し、同じ `--run-id` の再開で並べる数だけを変えられるようにする（評価役の `--by` の扱いは今のまま）。並べる数を変えた再開が通るテストを `tests/src/grade/run-parallel.test.ts` に足し、コマンドリファレンスの再開の説明に 1 文で書く。前回の親の検証 `cli:test-docs` の失敗は負荷による偶然で、オーケストレーターが手元で流し直して通ることを確かめた。そのための修正はしない。親の検証は executor の後に runner が流す。流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
