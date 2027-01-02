---
specdojo:
  id: prj-0001:xer-pjr-70qy-20270102t005002z-dc301ee7
  type: exec-result
  task_id: PJR-70QY
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-70QY/20270102T005002Z-dc301ee7/plan.md
  started_at: "2027-01-02T00:51:19.078Z"
  completed_at: "2027-01-02T01:07:26.291Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: lint:md / lint:fm / lint:d2 などの親の検証"
---

# Edit Result

## 1. 実施内容

- 決定 D-01〜D-14、残る直し 3 点（N-02・F-11・F-12）、`cdfd-schedule` に残っていた J-05 の未決の行を、`cli` の 27 文書に反映した。
- 個票に決定ごとの対応結果を書いた。型と文書の `status` は変えていない。
- 反映した主な内容は次のとおり。`verdict` の無い review は中断にし、停止の理由は決まった順で 1 つに定める。利用制限は着手の前ではなく、実行中に検知して扱う。定時の起動は外部のスケジューラが発行し、期限到来は判定の時点とする。
- ほかに、実行計画は実行の指示ごとに作ること、派生生成の要求は入口の起動 1 回を 1 回と数えることを反映した。文書サイト・変更監視・成果物ファイルの雛形作成はデータフローでの置き場を定め、要対応の元の記録を読めないときは報告に示すとした。
- 決定で解けない未決の印は残した。
- 親の検証で実行された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功した。そのほかの親の検証は、変更の種類により適用外となった。
- executor は整形、`validate:history-links`、`catalog validate` を実行し、エラーはなかった。`catalog validate` には廃止した文書を指す警告が 15 件あり、どれも今回変えていないカタログの項目である。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`: 実行サイクルのデータフロー文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md`: オーケストレーターのデータフロー文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: データフローの全体文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 定期実行のデータフロー文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`: 決定の反映に加え、残る直し F-11・F-12 と、残っていた J-05 の未決の行を直した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-routine.md`: 定期実行のユースケースのデータフロー文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`: スケジュールのユースケースのデータフロー文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: タスク実行の状態遷移の文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md`: 派生生成の要求の業務イベント文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md`: 業務イベントの一覧を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-routine-due.md`: 定期実行の期限到来の業務イベント文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-document-wide.md`: 派生生成の業務プロセス文書（`document-wide`）を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`: 派生生成の業務プロセス文書（`project-scoped`）を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-standalone.md`: 派生生成の業務プロセス文書（`standalone`）を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-planning-catalog-strategy-update.md`: 計画（カタログと戦略の更新）の業務プロセス文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`: 定期実行の業務プロセス文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md`: タスク完了の業務プロセス文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-selection-preparation.md`: タスク選定と準備の業務プロセス文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md`: 担い手の割り当ての業務ルール文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/br-execution-result-judgment.md`: 実行結果の判定の業務ルール文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/br-review-verdict.md`: レビュー判定の業務ルール文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md`: 定期実行の対応の振り分けの業務ルール文書を、決定の反映に伴って更新した。
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: システム機能の一覧を、決定の反映に伴って更新した。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md`: カタログ計画の業務受入基準を、決定の反映に伴って更新した。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-derived-content.md`: 派生生成の業務受入基準を、決定の反映に伴って更新した。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`: 定期実行の業務受入基準を、決定の反映に伴って更新した。
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 決定の反映に伴って更新し、残る直し N-02（BAC-06）を反映した。

## 3. 申し送り

- J-05 は直した後の動きを書いたため、PJR-4ZVF が入るまで実装と食い違う。
- 隔離しない実行（cli の src/exec/run/in-place.ts）は、複数の停止の理由が重なると後で調べた理由で上書きし、D-05 の U-03 で決めた順と違う。直す項目は未起票。
- 事後レビューの既定の alias の設定化（D-04）と、bes-index の事実データ・QE の照合（D-07）は、別の項目にする決定だが未起票。
- 使い捨てファイル project/tmp/pjr70qy/edit1.py は、rm に承認が必要で削除できず残っている。Git の変更一覧には出ない。手で削除してほしい。

## 4. 進め方

PJR-M6XM の決定を業務の流れの文書の本文の規則・判定例・受入観点・図に反映し、解けた未決の印を消した。決定で解けない未決の印は残した。D-05 の U-02 と J-05 は、個票の前提に従い、実装を直した後の動きを文書に書いた。
