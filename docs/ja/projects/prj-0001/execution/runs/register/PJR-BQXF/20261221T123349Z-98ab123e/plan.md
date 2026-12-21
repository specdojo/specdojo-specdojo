---
specdojo:
  id: prj-0001:xep-pjr-bqxf-20261221t123349z-98ab123e
  type: exec-plan
  rulebook: none
  task_id: PJR-BQXF
  name: "再採点で、前回の指摘が確かめられないまま写される"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-BQXF 再採点で、前回の指摘が確かめられないまま写される

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-BQXF「再採点で、前回の指摘が確かめられないまま写される」に対応する。

grade の再採点で、採点者が plan の「前回の指摘」を本文と照らさずに一字一句写し、直した指摘や本文に無い話の指摘が残り続ける。点と verdict が仕上がりを表さなくなる

## 2. 対象項目

- `id`: PJR-BQXF
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-bqxf-grade-copies-previous-findings.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-BQXF/20261221T123349Z-98ab123e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 観測（2026-12-21、run-id `kinuya-samples-grade-r4-1221`、`luna-review-executor`）: `kinuya-accounting-bac-sample` は指摘 16 件すべて、`kinuya-accounting-cdfd-overview-sample` は 20 件のうち 19 件が、前回の文と一字一句同じだった。bac の指摘は「販売プロセスとの接続」を求めるが、この文書に「販売プロセス」の語は無い（2 回目の採点 `kinuya-samples-grade-r2-1221` で初めて付いた）
- 比較（同じ日、run-id `kinuya-expert-r4c-1221`、`sol-review-executor`）: 同じ bac と `kinuya-accounting-cdfd-bridge-sample` で写しは 0 件。bridge は luna が 2 回目に指摘 0 件・100 点としたが、sol は本文と照らして正しい major を 2 件出した
- 仕組み: `cli:src/grade/plan.ts` が前回の指摘を渡し、未解消なら message を一字一句変えずに含めるよう指示する（PJR-X40M の設計）。解消を確かめた根拠を求めておらず、写しを機械で見分ける段も無い。採点者が写したというのは文の一致からの推測
- luna は同じ日に、bridge で出力の形の崩れを 3 回続けた（1 回の流し直しと、その中の再試行を含む）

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

## 再開の指示（2026-12-21T12:51:52.025Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証 `cli:test-unit` で 2 件だけ落ちた。実装の方針は変えずにテストを合わせる。(1) `tests/src/shared/command-shape.test.ts` は `--without-previous-findings` が増えただけなので、差分がこの追加だけであることを確かめてスナップショットを更新する。(2) `tests/src/grade/repo-results.test.ts` の `omits the obsolete placeholder finding from prior findings only for kata` は、2 回目の apply が引用の無い再掲になり外れたため。この試験の狙い（kata では示さず成果物では示す）を保ち、本文にある引用を付けるなどで直す。直した後に `tests/src/grade` と `tests/src/shared` の単体テストをすべて流す。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
