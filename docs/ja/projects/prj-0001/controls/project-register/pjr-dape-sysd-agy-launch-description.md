---
specdojo:
  id: prj-0001:pjr-dape-sysd-agy-launch-description
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T17:10:42Z"
  due_on: null
  completed_at: "2026-12-17T20:30:26Z"
  conclusion: 設計書 2 件の agy の起動の説明を実装に合わせ、cli の develop へ取り込んだ（af51363）。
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

| No  | 作業                                                                                        | 担当 | 状態 | メモ                                       |
| --- | ------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | `sysd-orchestrator-agent-settings` の「起動方法」の agy の段落を、実装と「保守」に合わせる  | DEV  | done | 起動・scaffold・権限の生成を実装で確かめた |
| 2   | `sysd-antigravity-agent-settings` の `orch:agy`・`orch:agy-neon` が渡す指示本文の場所を直す | DEV  | done | 両方のスクリプトの実物と照らした           |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 「起動方法」の agy の段落を直した。入口は `orchestrator launch --provider antigravity`、設定の配置は `config scaffold --provider antigravity` とし、追加ルートの権限を起動時に生成することは「保守」を参照する形にした。`.agents/rules/` の文は変えていない。根拠は `cli:src/orchestrator/launch.ts`・`cli:src/exec/antigravity-session.ts`・`cli:src/shared/provider-scaffold.ts`。
- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`: 「指示と設定ファイル」の対話型オーケストレーターの段落を直した。`config scaffold` のスクリプトは `.specdojo/antigravity/orchestrator.md` を、本体のプロジェクトリポジトリの `orch:agy` は `.agents/specdojo-orchestrator.agent.md` を渡すと書き分けた。本体に `orch:agy-neon` がないことも書いた。根拠は `cli:src/shared/provider-scaffold.ts` と、プロジェクトリポジトリの `package.json`。

### 5.2. 残課題

なし。文書の検査は親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b99p-docs-implementation-mismatch-rest]]: 誤りを見つけた項目
- [[sysd-orchestrator-agent-settings]]・[[sysd-antigravity-agent-settings]]: 直した文書
