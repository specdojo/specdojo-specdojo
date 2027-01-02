---
specdojo:
  id: prj-0001:pjr-eym2-orchestrator-messaging-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2027-01-02T02:31:54Z"
  derived_from:
    - PJR-7T8H
---

# PJR-EYM2 CLI を問わない、オーケストレーター間の伝言の仕組みを設計する

## 1. 概要

統括と個別のオーケストレーターが、Claude Code・Codex・Copilot・Antigravity・OpenCode のどれでも、指示・質問・回答を送り合える仕組みを設計する。実装はしない

## 2. 入力

- 決定と調査: PJR-7T8H の「決定内容」と「LLM を問わない運び方の見直し」
- 今の土台: coordinator-orchestrator-guide の「register の変化の通知」、`cli:src/orchestrator/attach*.ts`、知らせの条件は PJR-S7N9、統括に許す操作は PJR-M9H2
- 画面の見分けと利用条件の確認は PJR-S8J3 で並行して進める。Copilot と Antigravity は、見分けられる場合と見分けられない場合の両方で成り立つ設計にする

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
