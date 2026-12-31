---
specdojo:
  id: prj-0001:xer-pjr-m9px-20261231t011110z-b09b12d5
  type: exec-result
  task_id: PJR-M9PX
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M9PX/20261231T011110Z-b09b12d5/plan.md
  started_at: "2026-12-31T01:11:18.399Z"
  completed_at: "2026-12-31T01:28:19.689Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 承認された案 C を採用し、配布の devcontainer 雛形が `containerEnv` の `SPECDOJO_DEVCONTAINER_DIR` でスクリプトの置き場を渡し、`postCreateCommand`、`postStartCommand`、`postAttachCommand` がその変数を使う形に変更した。これにより、実行中のコンテナへアタッチしたときに別のフォルダから実行されても相対パスのスクリプトが見つからなくなる問題に対処した。
- `post-create.sh` も実行されたフォルダではなくスクリプト自身の置き場からリポジトリを決めるよう変更し、固定の絶対パスを使わない形とした。
- 生成物のテストと、日英の常時稼働ホスト運用ガイドを更新した。ガイドには生成済みの環境での直し方とコンテナのリビルドが必要であることを書いた。
- 親検証の `test:unit` では 1 件失敗した。詳細は `handoff` に記載する。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: `cli:docs/en/specdojo/guides/remote-host-development-guide.md` は、英語ガイドに生成済みの環境での直し方とコンテナのリビルドが必要であることを追加した。
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: `cli:docs/ja/specdojo/guides/remote-host-development-guide.md` は、日本語ガイドに生成済みの環境での直し方とコンテナのリビルドが必要であることを追加した。
- `cli:src/devcontainer/scaffold.ts`: `cli:src/devcontainer/scaffold.ts` は、雛形の生成時に `containerEnv` の `SPECDOJO_DEVCONTAINER_DIR` を設定し、3 つのコマンドがその変数を使う形を生成するよう変更した。
- `cli:templates/devcontainer/devcontainer.json`: `cli:templates/devcontainer/devcontainer.json` は、`containerEnv` に `SPECDOJO_DEVCONTAINER_DIR` を追加し、`postCreateCommand`、`postStartCommand`、`postAttachCommand` を `bash "$SPECDOJO_DEVCONTAINER_DIR/&lt;script&gt;"` の形に変更した。
- `cli:templates/devcontainer/post-create.sh`: `cli:templates/devcontainer/post-create.sh` は、実行されたフォルダではなくスクリプト自身の置き場を基準にリポジトリを決めるよう変更した。
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: `cli:tests/src/devcontainer/scaffold.integration.test.ts` は、生成された devcontainer 雛形と `post-create.sh` の新しい動作を確かめる統合テストを更新した。
- `cli:tests/src/devcontainer/scaffold.test.ts`: `cli:tests/src/devcontainer/scaffold.test.ts` は、`containerEnv` の `SPECDOJO_DEVCONTAINER_DIR` と 3 つのコマンドの新しい書き方を確かめる単体テストを更新した。
- `cli:tests/src/update/generated-drift.test.ts`: `cli:tests/src/update/generated-drift.test.ts` は、生成済みファイルのドリフト判定のテストを、新しい雛形の書き方に合わせて更新した。

## 3. 申し送り

- 親検証の `test:unit` で 1 件失敗した。`tests/src/shared/git-environment-isolation.test.ts` が、`tests/src/devcontainer/scaffold.integration.test.ts` の 591 行目の git 起動が `gitEnvironment()` を使っていないことを検出している。
- Mac の VS Code で、「Attach to Running Container」でつないだときに終了コード 127 の表示が出ないことと、フォルダを開いてつなぐ方法で 3 つのコマンドが動くことを indie が確かめる（executor は確かめていない）。
- このリポジトリ自身の `.devcontainer/devcontainer.json` と `post-create.sh` は、相対パスと `git rev-parse` のままである。保護された設定で配布の雛形の外のため変更していない。直す場合の案: `containerEnv` に `SPECDOJO_DEVCONTAINER_DIR` を足し、3 つのコマンドを `bash "$SPECDOJO_DEVCONTAINER_DIR/&lt;script&gt;"` の形にして、`WORKSPACE_DIR` を `.devcontainer/` の親にする。
- 完了条件に挙がる `src/init/lockfile-sync.ts` は `devcontainer.json` を読まないため、変更していない。
- 生成済みの環境は、`devcontainer.json` を直した後にコンテナのリビルドが要る。リリースの変更履歴に書くとよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）
- 人の確認が必要: `Mac の VS Code で Attach to Running Container とフォルダを開く方法を確かめる`（Mac のホストと VS Code が要る。indie が確かめる）

## 4. 進め方

承認された案 C を採用し、固定の絶対パスを使わずに `containerEnv` の `SPECDOJO_DEVCONTAINER_DIR` でスクリプトの置き場を渡す方式にした。配布の雛形の 3 つのコマンドと `post-create.sh` のリポジトリ判定をこの方式に合わせ、関連テストと日英ガイドも更新した。
