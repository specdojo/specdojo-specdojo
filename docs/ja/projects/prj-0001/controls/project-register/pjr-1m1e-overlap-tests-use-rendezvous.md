---
specdojo:
  id: prj-0001:pjr-1m1e-overlap-tests-use-rendezvous
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T15:20:20Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-QSZQ
---

# PJR-1M1E 別のプロセスの重なりを固定の待ちで確かめるテスト 3 件を、待ち合わせに変える

## 1. 概要

PJR-QSZQ の残り。resource-limits の 2 件と queue-command の 1 件が、混んだときに落ちうる

## 2. 入力

- 直し方の手本は PJR-QSZQ の `cli:tests/src/exec/register-read-only.integration.test.ts`
- 対象は `cli:tests/src/exec/resource-limits.integration.test.ts` の「does not apply the cap to an explicitly named executor」と「runs both executors at once when the cap is omitted」、`cli:tests/src/exec/queue-command.integration.test.ts` の「runs lane argv through real children」で始まるテスト

## 3. 完了条件

- 3 件とも、相手の開始を待つ形になり、待ちの上限に達したら並ばなかったことを示して落ちる
- 製品のコードを変えていない。確かめる内容を弱めていない
- 全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ |
| --- | ------------------ | ---- | ---- | ---- |
| 1   | 3 件のテストを直す | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
