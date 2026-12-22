---
specdojo:
  id: prj-0001:xer-pjr-ap49-20261222t132015z-7fed4f08
  type: exec-result
  task_id: PJR-AP49
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AP49/20261222T132015Z-7fed4f08/plan.md
  started_at: "2026-12-22T13:20:23.286Z"
  completed_at: "2026-12-22T13:39:49.251Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 既存の安全対策・表示制限の除去を確認。親で統合テスト4件成功した記録を個票に反映し、静的検査も成功した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:templates/devcontainer/kill-stale-vscode.sh`: 変更
- `cli:tests/src/devcontainer/kill-stale-vscode.integration.test.ts`: 変更

## 3. 申し送り

- 2026-12-22 の再開指示によると、オーケストレーターが作業ツリーで対象の実プロセス統合テストを実行し、4件すべて成功。指示どおり sandbox では再実行せず、executor の validations には含めていない。個票にも記録済み。
- CHANGELOG 案（Fixed）: devcontainer 接続時の旧 VS Code Server 整理で、実行中の子を持つターミナルの server、ptyHost・agent CLI とその子孫を既定で保護。子が無い場合や tmux クライアントだけの場合は旧 server を整理し、親を失った言語サーバーなどは停止対象とする。保護対象を含む停止は手動の --include-terminals 指定時だけにする。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がない。）
- 適用外の検証: `npm run validate:schema:file`（変更対象に YAML ファイルがない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AP49` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AP49` | `cli`      | `feature/prj-0001/kill-stale-vscode-terminal-safety` | `exec/prj-0001-PJR-AP49` | merged    | not applicable | `5eda65e01bb5271e4fd4ffde3fb1dc4e9a93333a` | 2026-12-22T13:40:27.701Z |
| `prj-0001:PJR-AP49` | `vscode`   | `develop`                                            | `exec/prj-0001-PJR-AP49` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T13:40:27.701Z |

<!-- markdownlint-enable MD013 -->
