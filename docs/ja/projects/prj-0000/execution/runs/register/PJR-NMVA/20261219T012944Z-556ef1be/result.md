---
specdojo:
  id: prj-0000:xer-pjr-nmva-20261219t012944z-556ef1be
  type: exec-result
  task_id: PJR-NMVA
  mode: edit
  status: complete
  project_id: prj-0000
  origin: register
  plan_ref: runs/register/PJR-NMVA/20261219T012944Z-556ef1be/plan.md
  started_at: "2026-12-19T01:29:46.098Z"
  completed_at: "2026-12-19T01:33:04.327Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 統括の epic（PJR-BTAM）、sch-milestones、計画の案と付与の routine（enabled: false）と各 job を prj-0000 に置き、検証が通った。

## 2. 変更ファイル

- `docs/ja/projects/prj-0000/jobs/job-coordinator-grant.yaml`: 追加、+26 / -0 行
- `docs/ja/projects/prj-0000/jobs/job-coordinator-plan-draft.yaml`: 追加、+20 / -0 行
- `docs/ja/projects/prj-0000/routines/rtn-coordinator-grant.yaml`: 追加、+16 / -0 行
- `docs/ja/projects/prj-0000/routines/rtn-coordinator-plan-draft.yaml`: 追加、+16 / -0 行
- `docs/ja/projects/prj-0000/schedule/sch-milestones.yaml`: 追加、+22 / -0 行

## 3. 申し送り

- 計画の案の job（`job-coordinator-plan-draft`）は統括専用の agent が未定義のため、`sonnet-executor` の edit 型で書いた。専用の agent を定義するかは判断が要る。edit 型で agent が起票までする動きは実機で確認していない。
- 付与の job（`job-coordinator-grant`）は、今日（Asia/Tokyo）の日付の decided な計画を `controls/project-register/pjr-*.md` から探して `coordinator grant --plan` に渡す。grant は Git の refs から計画を読むため、計画の commit が必要。
- routine の有効化は PJR-C3GF で決める。0.20.0 以降のマイルストンの期限は `_UNDECIDED_` のまま。
- 適用外の検証: `npm run validate:schema:file`（project リポジトリの package.json に validate:schema:file script があることを確認していない。schema 検査は親の cli:validate-schema に任せる。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0000:PJR-NMVA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0000:PJR-NMVA` | `cli`      | `develop`          | `exec/prj-0000-PJR-NMVA` | unchanged | not applicable | not applicable (no changes) | 2026-12-19T01:33:23.075Z |

<!-- markdownlint-enable MD013 -->
