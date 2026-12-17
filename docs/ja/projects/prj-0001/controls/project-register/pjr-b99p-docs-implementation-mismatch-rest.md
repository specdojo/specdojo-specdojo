---
specdojo:
  id: prj-0001:pjr-b99p-docs-implementation-mismatch-rest
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T16:16:22Z"
  due_on: null
  derived_from:
    - PJR-VD9B
---

# PJR-B99P 実装と合わない説明の残り 2 件を直す

## 1. 概要

2 回目の手直しで見つかった対象外の誤り（exec stop の grade の止まり方、npm スクリプトの一覧）を実装に合わせる

## 2. 入力

- 見つけた経緯は PJR-4SRV と PJR-6A5C の result の申し送りと、PJR-CT65 の申し送り

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の「走っている自動実行を区切りで止める」で、`exec stop --grade` と予約の列の `grade run` の止まり方（評価中の文書を終えるか、評価中の agent を中断するか）の説明が、実装と `command-reference` の `exec stop` の説明に合っている。食い違う場合の正は実装とする。
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の「npm スクリプト」が、今の `config scaffold` が足すスクリプト（`cli:src/shared/provider-scaffold.ts`・`cli:src/init/init.ts`）と、SpecDojo 本体のリポジトリだけにあるスクリプト（`:work` 付きなど）を区別し、どちらも実物と合っている。
- 上の 2 か所のほかは変えない。見出しの名前・文書 ID・`status`・実装・`package.json`・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く（要らなければ理由を書く）。
- 文書の検査は親の検証で確かめる。
- `plan-result-lifecycle-guide` の `reopen` の後の説明は PJR-6A5C で直っていることを 2026-12-18 に確かめたため、対象にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
