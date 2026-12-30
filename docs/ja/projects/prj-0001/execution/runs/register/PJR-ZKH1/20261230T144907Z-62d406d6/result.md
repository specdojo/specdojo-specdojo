---
specdojo:
  id: prj-0001:xer-pjr-zkh1-20261230t144907z-62d406d6
  type: exec-result
  task_id: PJR-ZKH1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZKH1/20261230T144907Z-62d406d6/plan.md
  started_at: "2026-12-30T14:49:15.380Z"
  completed_at: "2026-12-30T15:00:16.864Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- Claude Code を選んだ init と config scaffold が orch:opus:attach と orch:sonnet:attach を足すようにし、doctor、テスト、日英の文書、個票を更新した。型検査と自動テストは親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/shared/provider-scaffold.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/init/init.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（追加）: Claude Code を選んだ `init` と `config scaffold --provider claude` が、`orchestrator attach`（experimental）で起動する npm script `orch:opus:attach`・`orch:sonnet:attach` を足します。導入済みのリポジトリは、`config scaffold --provider claude` を流し直すと足りない script だけが追加されます。
- Claude Code 以外の provider の attach の script は、実機での確かめが PJR-DKMN に残っているため足していない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZKH1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZKH1` | `cli`      | `feature/0.23.3-attach` | `feature/init-attach-scripts` | merged    | not applicable | `84af14122d82c94ad53927d4b6678250e9d6070c` | 2026-12-30T15:00:55.249Z |
| `prj-0001:PJR-ZKH1` | `vscode`   | `develop`               | `feature/init-attach-scripts` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T15:00:55.249Z |

<!-- markdownlint-enable MD013 -->
