---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-mr6e-20261217t032609z-964514ba
  type: exec-result
  task_id: T-DOC-GRADE-1216-MR6E
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-MR6E/20261217T032609Z-964514ba/plan.md
  started_at: "2026-12-17T03:26:22.450Z"
  completed_at: "2026-12-17T03:32:24.246Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/project-move-guide.md
---

# Edit Result

## 1. 実施内容

- executor は、grade の指摘 F001〜F013 をすべて `cli:docs/ja/specdojo/guides/project-move-guide.md` で修正したと報告しています。
- 指摘は実装（`cli:src/shared/register-branch.ts`）、コマンドリファレンス、exec設定ガイド、ブランチワークフローガイド、設定リファレンス、docs-site の README に照らして確認されました。移行手順そのものは実行していません。
- executor の Prettier と markdownlint の確認は成功しました。runner の検証も、実行されたもの（変更分の Markdown・frontmatter の検査、Mermaid、D2、文書テスト、schema 検証）はすべて成功し、それ以外は変更内容に該当せず非適用でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/project-move-guide.md`: 専用ブランチに routine の報告ブランチを追加し、provider の設定と統合先ブランチを準備する手順、第三のリポジトリの `external_projects` を更新する手順、`--dry-run` による点検を追加しました。バックアップタグの作成は専用ブランチの取り込み後へ移し、重複した記述と章番号による参照を直し、呼称をそろえました。

## 3. 申し送り

- 見出し「元から新しい管理先を宣言する」「新しい管理先から元を宣言する」「手順5: 元のリポジトリの文書サイトから外す」は、plan の指示で見出し名を変えないため旧い呼称のまま。本文の呼称にそろえる場合は見出しの改名が必要で、参照元の確認が要る。
- 指摘の裏付けとして、plan の宣言参照の外にある `cli:src/shared/register-branch.ts`、コマンドリファレンス、exec設定ガイド、`cli:packages/docs-site/README.md` を読み取り専用で確認した。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npm run validate:catalog`（`docs/ja/projects/` 配下を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:28:51.557Z に再開

## 4. 進め方と型の適用

対象の rulebook / recipe / sample はいずれも `_MISSING_` のため参照していません。guide 記述標準と既存の章構成を基準に、grade の指摘を修正しました。指摘は実装と関連する正本に照らして確認しています。そのうち `cli:src/shared/register-branch.ts`、コマンドリファレンス、exec設定ガイド、`cli:packages/docs-site/README.md` は plan の宣言参照の外にあり、読み取り専用で確認したものです。見出し名は plan の指示に従って変えていません。
