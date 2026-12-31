---
specdojo:
  id: prj-0001:xer-pjr-m9px-20261231t011110z-b09b12d5
  type: exec-result
  task_id: PJR-M9PX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M9PX/20261231T011110Z-b09b12d5/plan.md
  started_at: "2026-12-31T01:11:18.399Z"
  completed_at: "2026-12-31T01:36:25.147Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 親の検証の cli:test-unit で落ちた 1 件を直した。cli:tests/src/devcontainer/scaffold.integration.test.ts の git init の起動が gitEnvironment() を使うようにした。ほかの実装・テスト・文書は、今回の再開では変えていない。失敗していた git-environment-isolation.test.ts は 1 ファイルだけ手元で流し、7 件が通った（親の検証の script を使ったので、全体の結果は runner の実行を正とする）。直した統合テストのファイル自体は実行していない。Mac の VS Code での実機確認は行っていない。indie が確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:templates/devcontainer/devcontainer.json`: 変更
- `cli:templates/devcontainer/post-create.sh`: 変更
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更

## 3. 申し送り

- Mac の VS Code で、「Attach to Running Container」でつないだときに終了コード 127 の表示が出ないことと、フォルダを開いてつなぐ方法で 3 つのコマンドが動くことを indie が確かめる（executor は確かめていない）。
- このリポジトリ自身の `.devcontainer/devcontainer.json` と `post-create.sh` は、相対パスと `git rev-parse` のままである。保護された設定で配布の雛形の外のため変更していない。直す場合の案: `containerEnv` に `SPECDOJO_DEVCONTAINER_DIR` を足し、3 つのコマンドを `bash "$SPECDOJO_DEVCONTAINER_DIR/&lt;script&gt;"` の形にして、`WORKSPACE_DIR` を `.devcontainer/` の親にする。
- 完了条件に挙がる `src/init/lockfile-sync.ts` は `devcontainer.json` を読まないため、変更していない。
- 生成済みの環境は、`devcontainer.json` を直した後にコンテナのリビルドが要る。リリースの変更履歴に書くとよい。
- 人の確認が必要: `Mac の VS Code で Attach to Running Container とフォルダを開く方法を確かめる`（Mac のホストと VS Code が要る。indie が確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-M9PX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                 | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-M9PX` | `cli`      | `feature/devcontainer-attach-path` | `feature/devcontainer-attach-relative-path` | merged    | not applicable | `bc61af746bb01e565f8c1b3ec34c6c0ef415f3e8` | 2026-12-31T01:36:53.562Z |
| `prj-0001:PJR-M9PX` | `vscode`   | `develop`                          | `feature/devcontainer-attach-relative-path` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T01:36:53.562Z |

<!-- markdownlint-enable MD013 -->
