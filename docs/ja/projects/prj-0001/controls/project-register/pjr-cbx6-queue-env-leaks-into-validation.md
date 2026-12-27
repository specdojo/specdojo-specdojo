---
specdojo:
  id: prj-0001:pjr-cbx6-queue-env-leaks-into-validation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T15:32:23Z"
  due_on: null
  derived_from:
    - PJR-78KN
  commit_type: fix
  commit_scope: exec
---

# PJR-CBX6 予約の列の環境変数が、親の検証のテストへ伝わらないようにする

## 1. 概要

exec queue の段として流すと、列の環境変数が親の検証へ伝わり、正しい変更でもテストが落ちて run が止まる。0.23.0 で直す。

## 2. 入力

- 2026-12-28、PJR-78KN を `exec queue run` の段として流すと、親の検証の `cli:test-unit` が 1 件落ちた（3,275 件は成功）。落ちたのは `cli:tests/src/exec/run/lock-command.test.ts` の「手動 skip は正常終了し…」で、終了コードが `undefined` のはずのところ 75 になった
- 原因: 列が段へ渡す環境変数（`cli:src/exec/stop-request.ts` の `EXEC_QUEUE_ID_ENV`）が、親の検証の子のプロセスまで伝わる。テストは routine の環境変数だけを消していて、列の環境変数を消していない
- 列を使わずに流すと、この環境変数は付かない

## 3. 完了条件

- 列の段として流した run でも、親の検証のコマンドに列の環境変数が伝わらない。伝える必要があるものが見つかったときは、残す理由を対応結果に書く。
- `lock-command.test.ts` は、起動した環境に列の環境変数があっても通る。
- 列の止める依頼や、列の段の終了コードの扱いは今までと変わらない。
- 上の 3 つをテストで確かめてある。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 親の検証へ渡す環境変数から、列のものを外す | DEV  | open | -    |
| 2   | テストを環境に左右されない形に直す         | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
