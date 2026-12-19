---
specdojo:
  id: prj-0000:xer-pjr-nmva-20261219t011205z-e2c84799
  type: exec-result
  task_id: PJR-NMVA
  mode: edit
  status: blocked
  project_id: prj-0000
  origin: register
  plan_ref: runs/register/PJR-NMVA/20261219T011205Z-e2c84799/plan.md
  started_at: "2026-12-19T01:12:05.853Z"
  completed_at: "2026-12-19T01:16:41.480Z"
  agent: neon-executor
  block_reason: "parent validation failed: cli:lint-md-changed, cli:lint-fm-changed, cli:validate-schema"
---

# Edit Result

## 1. 実施内容

- prj-0000 に統括の sch-milestones（0.19.0 のリリースのみ）、計画の案（毎朝）と付与（毎時）の routine 2 件（どちらも `enabled: false`）、それぞれの job 2 件を置いた。
- エピック PJR-WJ2R の個票を起票し、PJR-NMVA の個票の作業内容・対応結果を更新した。これらは runner 管理の変更として扱われる。
- `npx specdojo exec validate --project prj-0000` と `npx specdojo coordinator collect --project prj-0000` は成功した。prettier の整形と、個票 2 件への markdownlint もエラーなしだった。
- runner の検証では、`lint-md-changed`・`lint-fm-changed`・`validate-schema` の cli リポジトリ分が、task 用 worktree が無いため failed になっている。project 側の `lint:md:changed` と `lint:fm:changed` は passed。この失敗は成果物の内容ではなく、runner の設定に起因する。
- prj-0001、prj-0002、`.specdojo/` は変更していない。plan-draft job の `claude -p` 起動は実行していない。

## 2. 変更ファイル

- `docs/ja/projects/prj-0000/jobs/job-coordinator-grant.yaml`: 付与の job を新規追加した。題が今日の日付の `decided` の計画を、prj-0000 の個票の frontmatter と H1 から探す。
- `docs/ja/projects/prj-0000/jobs/job-coordinator-plan-draft.yaml`: 計画の案を作る job を新規追加した。`orchestrator launch --provider claude -- -p ...` で統括を起動する定義で、実機での起動は未実施。
- `docs/ja/projects/prj-0000/routines/rtn-coordinator-grant.yaml`: 付与の routine を新規追加した（毎時、`enabled: false`）。
- `docs/ja/projects/prj-0000/routines/rtn-coordinator-plan-draft.yaml`: 計画の案の routine を新規追加した（毎朝、`enabled: false`）。
- `docs/ja/projects/prj-0000/schedule/sch-milestones.yaml`: 統括のマイルストンを新規追加した（0.19.0 のリリースのみ、`status: draft`）。

## 3. 申し送り

- runner の検証で cli リポジトリ分の `lint-md-changed`・`lint-fm-changed`・`validate-schema` が「task 用 worktree が無い」ため failed になっている。`projects.&lt;project-id&gt;.repos` に cli を宣言するか、`pipeline.parent_validations` の割り当てを見直す必要がある。
- `.specdojo/claude/settings.coordinator.json` と統括の skill は保護された設定のため置いていない。原本は cli の `templates/coordinator/`。人が配置するまで `rtn-coordinator-plan-draft` を有効にしない。
- `job-coordinator-plan-draft` の `orchestrator launch --provider claude -- -p ...` の実機での動きと、worktree・review に通すかは未確認。PJR-C3GF で確かめる。
- routine を有効にするかは PJR-C3GF で決める。
- `job-coordinator-grant` は題が今日の日付の `decided` の計画を、prj-0000 の個票の frontmatter と H1 から探す。命名や書式が変わったら探し方も直す。
- prj-0000 の `sch-milestones.yaml` は `status: draft` のまま。`ready` への昇格は人が行う。
- 適用外の検証: `npm run validate:schema:file`（package.json に validate:schema:file script が無い。）

## 4. 進め方

個票と設計の正本（cli の coordinator-orchestrator-guide）を前提に、prj-0000 へ統括のエピック、マイルストン、routine と job を置いた。routine はどちらも `enabled: false` にした。保護された設定（`.specdojo/`）には触れず、`exec validate` と `coordinator collect` で確かめた。
