---
specdojo:
  id: prj-0001:pjr-fssb-test-docs-cbt-stage4-results
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T13:08:51Z"
  due_on: null
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-DZ5Q
    - PJR-ANCB
  commit_type: feat
  commit_scope: test-docs
---

# PJR-FSSB test-docs の CBT 向けの派生レポートの段 4（結果と版）を実装する

## 1. 概要

test-docs stamp で実行の記録を作り、同じ版・環境の実行結果だけを照合の結果に結ぶ

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した
- Playwright 1.66.0 の実物の出力を、オーケストレーターが 2026-12-16 に録って integration branch の tests/fixtures/test-docs-cbt/playwright-1.66.0/ に入れた。--list の出力に test.only の印が残らないこと、--forbid-only なら errors に出ること、名前の絞り込みが config.argv にだけ残ることを確かめた
- 人が行うテストの記録は、有無だけを示し、合格に数えない（2026-12-16、indie の決定）

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
