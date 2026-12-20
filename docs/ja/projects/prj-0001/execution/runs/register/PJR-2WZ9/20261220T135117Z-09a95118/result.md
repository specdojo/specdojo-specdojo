---
specdojo:
  id: prj-0001:xer-pjr-2wz9-20261220t135117z-09a95118
  type: exec-result
  task_id: PJR-2WZ9
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2WZ9/20261220T135117Z-09a95118/plan.md
  started_at: "2026-12-20T13:51:28.201Z"
  completed_at: "2026-12-20T14:00:36.211Z"
  agent: terra-executor
  block_reason: "parent validation failed: cli:lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- オーケストレーター向け skill のリファレンスを追加し、運用ガイドとメニューから参照できるようにした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 運用ガイドに skill リファレンスへの導線を追加。
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: ドキュメントメニューに skill リファレンスを追加。
- `cli:docs/ja/specdojo/references/skill-reference.md`: オーケストレーター用 skill の名前、呼び出し条件、扱う範囲、置き場、配布 provider を示すリファレンスを新設。

## 3. 申し送り

- docs:build は親 runner 側で別途実行して結果を確認する。今回提示された親検証一覧には含まれていない。
- CHANGELOG に書く事項（Added）: オーケストレーターの skill の呼び出し条件と配布先を確認できるリファレンスを追加。
- 適用外の検証: `npm run validate:history-links`（project リポジトリに同名 script がない。）

## 4. 進め方

関連する既存ガイドやメニューにリファレンスへの導線を加え、個票に実績を記録した。整形と登録簿検証を実施。親 runner の検証では Markdown lint に合格した一方、CLI 側の frontmatter lint は必須の導入ブロックと英語名がないとして失敗した。
