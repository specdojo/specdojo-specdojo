---
specdojo:
  id: prj-0001:xep-pjr-ahzk-20261210t120522z-d229fe8e
  type: exec-plan
  rulebook: none
  task_id: PJR-AHZK
  name: "流し直したときのプロダクトへの commit を PR の前に畳める形にする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-AHZK 流し直したときのプロダクトへの commit を PR の前に畳める形にする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-AHZK「流し直したときのプロダクトへの commit を PR の前に畳める形にする」に対応する。

review の項目を流し直すと、プロダクトのリポジトリに「(run N)」の commit が積み重なり、利用者が PR の前に squash している。統合先がまだ公開されていなければ前の commit に畳み、公開済みなら fixup! の commit にして rebase --autosquash で畳めるようにするなど、流し直しの commit の形を選べるようにする

## 2. 対象項目

- `id`: PJR-AHZK
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-ahzk-product-rerun-commit-squash.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-AHZK/20261210T120522Z-d229fe8e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: 統合先が未公開なら前の commit に畳む、公開済みなら fixup! の commit にして rebase --autosquash で畳める、などの選択肢がほしい。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 利用者の判断（2026-12-10）: fixup だけを入れ、前の commit に畳む amend は作らない。merge の統合では先端が merge commit で効く場面が少なく、公開済みかの誤判断で履歴を壊す危険があるため。必要になれば後で足す。Refs: の行は残す
- 今の作り: cli:src/exec/register-product-message.ts の runSuffix と countPriorItemCommits が、同じ Refs: の前の commit を数えて「(run N)」を付ける。関連: PJR-BNMV。PJR-3KWM の本文の欄の後に流す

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

## 再開の指示（2026-12-10T12:17:11.308Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `cli:test-unit` で `tests/src/shared/git-environment-isolation.test.ts` が落ちた。新しいテスト `tests/src/exec/register-rerun-commit.integration.test.ts` の 27 行目付近の `git` の補助関数が、`gitEnvironment()` を使わずに `process.env` から git を起動している。ほかのテストと同じく `gitEnvironment()` の環境を元にし、`GIT_SEQUENCE_EDITOR` と `GIT_EDITOR` だけを足す形に直す。直した後、`git-environment-isolation.test.ts` とこのテストを手元で流して通ることを確かめる。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
