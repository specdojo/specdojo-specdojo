---
specdojo:
  id: prj-0001:xer-pjr-5vss-20261227t053509z-28868121
  type: exec-result
  task_id: PJR-5VSS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5VSS/20261227T053509Z-28868121/plan.md
  started_at: "2026-12-27T05:35:19.176Z"
  completed_at: "2026-12-27T05:52:05.501Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の直しを終えた。題名と本文の言語を、リポジトリの直近の commit の題名から runner が決めて executor への指示に明示し、既存の commit の題名にある用語は内部の用語の検査で通すようにした。登録簿の ID を断る動きは変えていない。日本語の履歴・英語の履歴・履歴なし・`commit_body_instructions` ありの指示の内容をテストで固定し、日英の文書と個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/product-commit-subject.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/run/agent-pipeline.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:tests/src/exec/product-commit-subject.test.ts`: 変更
- `cli:tests/src/exec/register-commit-subject.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 変更
- `cli:src/exec/product-commit-language.ts`: 追加
- `cli:tests/src/exec/product-commit-language.integration.test.ts`: 追加

## 3. 申し送り

- 統合の後に、日本語の履歴を持つ使い捨てのリポジトリで実際の agent を流し、題名と本文が日本語になることをオーケストレーターが確かめる。
- 個票の「CHANGELOG に書く事項」を 0.22.0 の変更履歴へ転記する。
- 英字だけの題名は英語とみなすため、アクセント記号の少ない日英以外の言語のリポジトリは英語と判定されることがある。その場合は `commit_body_instructions` に言語を書く（設定リファレンスに記載済み）。
- 作業用の `tmp/p5vss.py` は、削除のコマンドが許可されず project の worktree に残った。git の管理外で commit の対象にならない。worktree の片付けで消える。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script がない）
- 人の確認が必要: `実際の agent で題名と本文の言語を確かめる`（統合の後に、日本語の履歴のリポジトリで実際の agent を流して確かめる。利用枠を使うため sandbox では行わない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-5VSS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-5VSS` | `cli`      | `feature/commit-subject-1227` | `exec/prj-0001-PJR-5VSS` | merged    | not applicable | `c1cce205a69285c321eb3e1c7e036f9e8476aa14` | 2026-12-27T05:52:44.571Z |
| `prj-0001:PJR-5VSS` | `vscode`   | `develop`                     | `exec/prj-0001-PJR-5VSS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T05:52:44.571Z |

<!-- markdownlint-enable MD013 -->
