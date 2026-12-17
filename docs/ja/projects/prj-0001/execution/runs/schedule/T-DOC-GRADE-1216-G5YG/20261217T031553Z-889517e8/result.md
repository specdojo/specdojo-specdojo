---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-g5yg-20261217t031553z-889517e8
  type: exec-result
  task_id: T-DOC-GRADE-1216-G5YG
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-G5YG/20261217T031553Z-889517e8/plan.md
  started_at: "2026-12-17T03:16:05.429Z"
  completed_at: "2026-12-17T03:22:14.432Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/use-case-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/use-case-guide.md` に、採点の指摘 F001〜F016 に対応する修正を入れました。F015 の Unity の成果物一覧は、型を特定できた項目だけに対応しています。
- 旧 2.7・3.7・4.7 の「用途別ひな型について」は、「各ケースに共通する準備」へ統合しました。
- executor の整形確認（`prettier --check`）は通りました。親 runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` も通りました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/use-case-guide.md`: 指摘 F001〜F016 に対応する修正を入れました（F015 の Unity の成果物一覧は一部の項目のみ）。3 ケースにあった「用途別ひな型について」の章を「各ケースに共通する準備」へ統合し、「文書の計画とプロダクトの実装をつなぐ」に成果物リファレンスへの参照を追加しました。

## 3. 申し送り

- F015: Unity の成果物一覧の項目 2〜5（ステート遷移、パラメータ、入力、テストの仕様）は、対応する型を一つに特定できないため型の ID を付けていない。成果物リファレンスへの参照は「文書の計画とプロダクトの実装をつなぐ」に追加した。
- 見出し「用途別ひな型について」（旧 2.7・3.7・4.7）を削除した。`cli/docs` と `cli/README.md` を検索した範囲で参照元はなかった。
- rulebook・recipe・sample は plan で `_MISSING_` のため適用していない。指摘の確認には成果物リファレンス、登録簿運用ガイド、設定リファレンス、CLI コマンドリファレンス、Quick Start ガイドを参照した。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:17:24.838Z に再開

## 4. 進め方と型の適用

対象の rulebook・recipe・sample は plan で `_MISSING_` のため、適用していません。指摘の確認には、成果物リファレンス、登録簿運用ガイド、設定リファレンス、CLI コマンドリファレンス、Quick Start ガイドを参照しました。 重複していた「用途別ひな型について」は共通の準備の章にまとめ、旧 2.7・3.7・4.7 の見出しを削除しました。`cli/docs` と `cli/README.md` を検索した範囲では、参照元はありませんでした。 F015 は一部が残っています。Unity の成果物一覧の項目 2〜5（ステート遷移、パラメータ、入力、テストの仕様）は、対応する型を一つに特定できないため、型の ID を付けていません。
