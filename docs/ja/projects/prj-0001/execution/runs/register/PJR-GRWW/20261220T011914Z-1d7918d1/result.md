---
specdojo:
  id: prj-0001:xer-pjr-grww-20261220t011914z-1d7918d1
  type: exec-result
  task_id: PJR-GRWW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GRWW/20261220T011914Z-1d7918d1/plan.md
  started_at: "2026-12-20T01:20:54.327Z"
  completed_at: "2026-12-20T01:27:37.731Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli で build --only index を流して deliverables-reference.md を作り直した。check:kata-column・lint:md・lint:fm・validate:schema:rulebook-enums は通過した。rulebook 本文は変更していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-rulebook.md`: 変更

## 3. 申し送り

- 生成物 cli:docs/ja/specdojo/references/deliverables-reference.md を build --only index で更新した。
- cli に dist/ が無いため、開発版の npm run dev -- build --only index で生成した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GRWW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GRWW` | `cli`      | `feature/prj-0001/kata-undecided-recipe-template` | `exec/prj-0001-PJR-GRWW` | merged    | not applicable | `ac7551d0ca891a5c6b19a0d25764f4e7e94defc9` | 2026-12-20T01:27:59.297Z |
| `prj-0001:PJR-GRWW` | `vscode`   | `develop`                                         | `exec/prj-0001-PJR-GRWW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T01:27:59.297Z |

<!-- markdownlint-enable MD013 -->
