---
specdojo:
  id: prj-0001:pjr-dape-sysd-agy-launch-description
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T17:10:42Z"
  due_on: null
  derived_from:
    - PJR-B99P
---

# PJR-DAPE 設計書の agy の起動の説明を、今の実装に合わせる

## 1. 概要

agy を起動する経路はないという説明と、渡す本文の場所の説明が、実装と違う

## 2. 入力

- 見つけた経緯は PJR-B99P の result の申し送り

## 3. 完了条件

- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の「起動方法」の agy の段落が、今の実装（`orchestrator launch --provider antigravity`・`config scaffold --provider antigravity` がある）と、同じ文書の「保守」と合っている。
- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md` の `orch:agy`・`orch:agy-neon` が渡す指示本文の場所の説明が、`config scaffold` のスクリプト（`.specdojo/antigravity/orchestrator.md`）と、本体のプロジェクトリポジトリの `orch:agy`（`.agents/` の正本）を区別している。
- 食い違いの正は実装とする。上の 2 か所のほか、見出しの名前・文書 ID・`status`・実装・保護された設定・`CHANGELOG.md` は変えない。
- 文書の検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
