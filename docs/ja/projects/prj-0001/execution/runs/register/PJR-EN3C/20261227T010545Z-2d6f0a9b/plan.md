---
specdojo:
  id: prj-0001:xep-pjr-en3c-20261227t010545z-2d6f0a9b
  type: exec-plan
  rulebook: none
  task_id: PJR-EN3C
  name: "別リポジトリの project への register add でも --section を使えるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-EN3C 別リポジトリの project への register add でも --section を使えるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-EN3C「別リポジトリの project への register add でも --section を使えるようにする」に対応する。

`external\_projects` の project への register add は --section をエラーで拒む。--batch では章を渡せるため、--section も同じように渡せるようにし、起票と章の記入を 1 件の commit で済ませる

## 2. 対象項目

- `id`: PJR-EN3C
- `type`: todo
- `priority`: low
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-en3c-external-register-add-section.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-EN3C/20261227T010545Z-2d6f0a9b/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の承認（2026-12-27）: 別リポジトリへの起票で --section を使えない制限の改善を起票する。優先度は低、担当は DEV、期限は未定
- きっかけ（2026-12-26）: prj-0002 から PJR-QFTZ を起票したとき、`--section` が `Cross-repository register add for external project prj-0001 does not support --section.` で止まり、起票と章の記入の commit が 2 件に分かれた
- 経緯: `--section` は PJR-5N1Q で足し、外部の project への起票では使えない（エラーにする）とした。使えなくした理由は個票に書かれていない
- 確認（0.20.0 の実装）: PJR-SS31 で直した外部の project への `--batch` は、YAML の `sections` を読み込んで相手の CLI に渡す（`src/register/external-project.ts`）
- 仕分け（2026-12-27、specdojo-orchestrator）: 理由: 完了条件がそろった小さな改善のため、そのまま着手する。次の版に間に合えば含める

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
