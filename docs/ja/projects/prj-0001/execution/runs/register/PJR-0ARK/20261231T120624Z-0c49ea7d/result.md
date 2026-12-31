---
specdojo:
  id: prj-0001:xer-pjr-0ark-20261231t120624z-0c49ea7d
  type: exec-result
  task_id: PJR-0ARK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0ARK/20261231T120624Z-0c49ea7d/plan.md
  started_at: "2026-12-31T12:06:33.653Z"
  completed_at: "2026-12-31T12:15:50.263Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 履歴リンク検査を変更ファイルに限定する手順と案内を日英で整え、対象指定と適用判定の単体テストを追加した。個票に対応結果と CHANGELOG 文案を記録した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`: 変更
- `cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md`: 変更
- `cli:src/exec/reporter-validation-applicability.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:tests/packages/docs-lint/history-links-targets.test.ts`: 変更
- `cli:tests/src/exec/project-base-path-applicability.test.ts`: 変更
- `cli:tests/src/exec/run/run.test.ts`: 変更

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0ARK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0ARK` | `cli`      | `hotfix/0.23.4`    | `feature/history-links-unrelated-failure` | merged    | not applicable | `bed9c15f00aaf89d0e75239be22d481f96a07b2a` | 2026-12-31T12:16:19.710Z |
| `prj-0001:PJR-0ARK` | `vscode`   | `develop`          | `feature/history-links-unrelated-failure` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T12:16:19.710Z |

<!-- markdownlint-enable MD013 -->
