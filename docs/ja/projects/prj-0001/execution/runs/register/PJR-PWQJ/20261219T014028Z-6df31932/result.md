---
specdojo:
  id: prj-0001:xer-pjr-pwqj-20261219t014028z-6df31932
  type: exec-result
  task_id: PJR-PWQJ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PWQJ/20261219T014028Z-6df31932/plan.md
  started_at: "2026-12-19T01:41:50.331Z"
  completed_at: "2026-12-19T02:15:21.705Z"
  agent: sol-executor
  block_reason: "integrate failed: cli: cli: commit failed: test: FAIL  /unit/ tests/src/shared/provider-scaffold.test.ts > buildProviderScaffoldPlan > maps OpenCode agents to .opencode/agents and opencode.json to rep…"
---

# Edit Result

## 1. 実施内容

- npx 委譲に使う型を修正し、--files-only の askChoice を復元しました。対話の回帰テストと個票の対応結果を更新しました。整形・Markdown・差分検査は通過。型検査とテストの再実行は親 runner が担当します。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:src/commands/update.ts`: 変更
- `cli:src/update/command.ts`: 変更
- `cli:src/update/package-manager.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:src/update/system.ts`: 変更
- `cli:tests/src/notice/notice.test.ts`: 変更
- `cli:tests/src/update/run.test.ts`: 変更
- `cli:tests/src/update/command.test.ts`: 追加

## 3. 申し送り

- 責務の境界: 通常の update は npx --yes @specdojo/update@latest へ引数を渡す。本体には --files-only の比較・対話・適用・記録と移行のお知らせの表示を残す。導入専用の InstallCommand と PackageManager の制約は維持し、コマンド実行・表示の引数型だけを一般化した。
- 親 runner で cli:typecheck と cli:test-unit を再検証する。askChoice を復元し、既定での省略、無効な入力の再質問、残りすべて適用と記録の回帰テストを追加した。
- CHANGELOG は未編集。0.19.0 のリリースノートと CHANGELOG 冒頭に掲載する文案: 「0.18.x から上げるときは npx @specdojo/update を流してください。先に npx @specdojo/update --dry-run で計画を確かめられます。古い版の specdojo update は道具を呼ばないため、古い設定を読む移行を済ませてから新しい版を入れるには、この呼び方が必要です。0.19.0 以降は npx specdojo update で同じ道具を呼べます。」
- カタログ検査は終了コード 0。設定上の cli 参照先で文書が見つからず、`based_on` を確認できない警告が出た。リポジトリ設定は変更していない。
- 適用外の検証: `npm run validate:schema:file`（executor の成果物に変更した .yaml・.yml ファイルがない。）
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
