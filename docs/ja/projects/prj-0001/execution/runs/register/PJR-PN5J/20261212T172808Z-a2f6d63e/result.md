---
specdojo:
  id: prj-0001:xer-pjr-pn5j-20261212t172808z-a2f6d63e
  type: exec-result
  task_id: PJR-PN5J
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PN5J/20261212T172808Z-a2f6d63e/plan.md
  started_at: "2026-12-12T17:28:15.664Z"
  completed_at: "2026-12-12T17:32:15.430Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の 13 件の rulebook を標準の形（推奨 Frontmatter 項目の表、本文要件の章名、禁止事項の表）に書き換え、個票の対応結果を更新した。prettier は承認が得られず未実行。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-change-request-log-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-communication-plan-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-issue-log-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-members-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-organization-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-plan-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-quality-management-plan-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-raci-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-risk-register-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pr-rulebook.md`: 変更

## 3. 申し送り

- prettier での表の桁そろえは承認が得られず未実行。親の lint:md で桁ずれが出た場合は、`npx prettier --write` で整形する。
- `validate:schema` はオーケストレーターが流して確かめる（個票の完了条件どおり）。
- 理由を起こせなかった禁止事項の行（`pjr` の 4 行、`pr` の 2 行）は理由を `-` にした。行と事情は個票の対応結果に列挙した。
- `docs/ja/specdojo/standards/sample-authoring-standard.md` の 114 行目が `本文構成（標準テンプレ）` を名前で参照している。変えずに個票へ列挙した。
- `pjr` の推奨 Frontmatter 項目の表から `id` と `status` の行を除き、冒頭の文へ移した。
- CHANGELOG に書く事項: 区分 Changed、プロジェクト管理の rulebook 13 件の章の名前・推奨 Frontmatter 項目の表・禁止事項の表を rulebook 記述標準にそろえた（内容は変えていない）。
- 適用外の検証（runner の判定）: `npx prettier --write (13 rulebooks)`（変更に Prettier 対象ファイル（`*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`） がない）
- 人の確認が必要: `npm run validate:schema`（オーケストレーターが流して確かめる。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PN5J` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PN5J` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-PN5J` | merged    | not applicable | `028e62217b6f34ae5057273702812a58f48b0f21` | 2026-12-12T17:32:47.382Z |
| `prj-0001:PJR-PN5J` | `vscode`   | `develop`          | `exec/prj-0001-PJR-PN5J` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:32:47.382Z |

<!-- markdownlint-enable MD013 -->
