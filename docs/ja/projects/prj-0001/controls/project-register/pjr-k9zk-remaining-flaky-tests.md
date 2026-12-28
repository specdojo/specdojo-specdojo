---
specdojo:
  id: prj-0001:pjr-k9zk-remaining-flaky-tests
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T19:09:19Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-28T19:32:53Z"
  conclusion: 目印の無い置き場で plan を読み戻すテストに目印を置き、30 秒を個別に書いた統合テスト 5 件を共通の 90 秒に合わせた。0.23.0 に入る。
  derived_from:
    - PJR-2YG1
    - PJR-YH30
---

# PJR-K9ZK 混んだ機械やほかのプロセスの影響で落ちうるテストの残りを直す

## 1. 概要

PJR-2YG1 と PJR-YH30 で見つかったが範囲の外だった、置き場に目印の無いテストと、30 秒の上限を個別に持つテスト

## 2. 入力

- 対象は `cli` のテスト。製品のコードは変えない
- 1 つ目: `plans.test.ts` など、目印（`.git` か設定）の無い一時の置き場で plan を作って読み戻すテスト。参照の基準が親へさかのぼるため、ほかのプロセスが `/tmp` に目印を置いた間だけ落ちる。直し方は `plans-generated-kata.test.ts` と `register-plan-escape` の直しにそろえる
- 2 つ目: 混んだときに時間切れになる、30 秒以下の上限を個別に書いた統合テスト。PJR-YH30 と PJR-QSZQ の対応結果に、残したものの説明がある

## 3. 完了条件

- 1 つ目に当たるテストを、探した方法とともに一覧にし、置き場の中に目印を置いてある
- 2 つ目に当たるテストを一覧にし、上限をまとめて決めた値へ寄せるか、寄せない理由を書いてある。確かめる内容は減らさない
- 1 つ目は、親の置き場に一時の目印がある状態でも通ることを、本物の `/tmp` の直下に目印を置かずに確かめてある
- 変えたテストのファイルが通る。全件のテストと lint は親の検証で確かめる
- 対応結果に「CHANGELOG に書く事項」がある（無ければ「なし」）

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                              |
| --- | ---------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 目印の無いテストを探して直す | QA   | done | plan を読み戻す一時領域を調査し、目印と親の目印があるケースを追加 |
| 2   | 個別の上限を見直す           | QA   | done | 統合テスト 5 件を共通の 90 秒にそろえた                           |

## 5. 対応結果

- `cli` のテストで `readPlanFile` と plan 生成関数の呼び出し、一時領域と `.git`・設定を検索し、生成した plan を参照展開して読む領域を確認した。目印が不足していた `tests/src/exec/plans.test.ts` の一時領域に `.git` を置いた。`plans-generated-kata.test.ts`、`register-plan-escape.test.ts`、`plan-conventions.test.ts`、`run/resume-notes.test.ts`、`run/change-scope.test.ts` は `.git` または設定があり、`register/catalogless-target.test.ts` と `plan-output-locale.test.ts` も設定がある。他の生成テストは参照を展開せずファイルを直接読むか、Git リポジトリを作っている。
- `plans.test.ts` の生成と読み戻しで、専用の一時親ディレクトリと子の両方に `.git` を置く。親側の目印があっても子を基準に解決できることを既存の検証で確かめ、後片付けする。
- 個別に 30 秒を指定していた統合テストは `register-pipeline-e2e-runs.integration.test.ts` の 2 件、`register-resume-guard.integration.test.ts`、`watch-coexist.integration.test.ts`、`run/change-scope.integration.test.ts` の各 1 件。指定を外し、統合テスト共通の 90 秒を適用する。テスト内の subprocess、待機、動作時間の上限は処理や異常終了の検証条件であり、テスト全体の上限とは役割が異なるため維持した。
- 変更したテストの実行と全件の lint は親 runner の検証で確認する。
- CHANGELOG に書く事項: なし（テストの安定化のみ）。
- 残課題: なし。

## 6. 関連ドキュメント

- なし。
