---
specdojo:
  id: prj-0001:xer-pjr-ap49-20261220t143137z-3ff6e73d
  type: exec-result
  task_id: PJR-AP49
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AP49/20261220T143137Z-3ff6e73d/plan.md
  started_at: "2026-12-20T14:31:48.848Z"
  completed_at: "2026-12-20T14:39:15.744Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 既定の停止対象を旧 server・既知の拡張ホスト等に限定し、ターミナルと拡張 CLI を保護しました。--include-terminals、実プロセス統合テスト、配布確認、説明文書・個票の更新を完了しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:templates/devcontainer/kill-stale-vscode.sh`: 変更
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: 変更
- `cli:tests/src/devcontainer/kill-stale-vscode.integration.test.ts`: 追加

## 3. 申し送り

- 変更ファイル: cli:templates/devcontainer/kill-stale-vscode.sh、cli:tests/src/devcontainer/kill-stale-vscode.integration.test.ts、cli:tests/src/devcontainer/scaffold.integration.test.ts、cli:docs/ja/specdojo/references/command-reference-setup.md、cli:docs/ja/specdojo/guides/remote-host-development-guide.md、project の個票 pjr-ap49-kill-stale-vscode-terminal-safety.md。scaffold.ts はテンプレートをそのまま配布するため変更不要。
- CHANGELOG 区分 Fixed の文案を個票に記録済み。ターミナル・拡張 CLI は既定で保護し、停止は手動の --include-terminals 指定時だけとする。
- 追加した Linux 統合テストを含むテスト・型・共通 lint は親 runner が実行する。カタログ検証は終了コード 0。対象外の製品文書の参照先未検出・sample 未宣言の警告あり。
- 適用外の検証: `npm run validate:history-links`（project の package.json に当該 script が存在しない。）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルの変更がない。）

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
| `prj-0001:PJR-AP49` | `cli`      | `feature/prj-0001/kill-stale-vscode-terminal-safety` | `exec/prj-0001-PJR-AP49` | merged    | not applicable | `1d5ba4645f948295d5d71f45b591c02fce467389` | 2026-12-20T14:47:46.125Z |
| `prj-0001:PJR-AP49` | `vscode`   | `develop`                                            | `exec/prj-0001-PJR-AP49` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T14:47:46.125Z |

<!-- markdownlint-enable MD013 -->
