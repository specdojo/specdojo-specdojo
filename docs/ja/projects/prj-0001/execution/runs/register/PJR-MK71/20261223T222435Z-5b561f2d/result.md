---
specdojo:
  id: prj-0001:xer-pjr-mk71-20261223t222435z-5b561f2d
  type: exec-result
  task_id: PJR-MK71
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MK71/20261223T222435Z-5b561f2d/plan.md
  started_at: "2026-12-23T22:24:48.192Z"
  completed_at: "2026-12-24T00:21:34.302Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 監査の指摘 F01・F02・F04・F06・F09・F11・F12 をすべて再現してから直し、対話の `init` に言語の質問を足した。対象を絞ったテスト・型検査・lint は通過。全件のテストと `docs:build` は親の検証とオーケストレーターに任せる。

## 2. 変更ファイル

- `cli:./`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/references/`: 3 件（変更 3 件）
- `cli:docs/ja/product/010-business-specs/030-business-model/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/references/`: 3 件（変更 3 件）
- `cli:src/commands/`: 1 件（変更 1 件）
- `cli:src/devcontainer/`: 3 件（変更 3 件）
- `cli:src/devcontainer/messages/`: 2 件（変更 2 件）
- `cli:src/init/`: 2 件（変更 2 件）
- `cli:src/init/messages/`: 2 件（変更 2 件）
- `cli:src/orchestrator/`: 2 件（変更 2 件）
- `cli:src/shared/`: 9 件（変更 8 件、追加 1 件）
- `cli:src/shared/messages/`: 3 件（変更 3 件）
- `cli:templates/antigravity/`: 2 件（変更 2 件）
- `cli:templates/copilot/`: 2 件（変更 2 件）
- `cli:templates/devcontainer/`: 1 件（変更 1 件）
- `cli:templates/devcontainer/remote-host/`: 2 件（変更 2 件）
- `cli:templates/host/`: 1 件（変更 1 件）
- `cli:templates/lefthook/tools/`: 3 件（変更 3 件）
- `cli:tests/src/init/`: 4 件（変更 3 件、追加 1 件）
- `cli:tests/src/orchestrator/`: 1 件（変更 1 件）
- `cli:tests/src/shared/`: 1 件（変更 1 件）

## 3. 申し送り

- 全件のテストと `docs:build` は executor では流していない。親の検証とオーケストレーターで確かめる。
- 再現の結果: `cli:tests/src/init/init-first-run.integration.test.ts` の 24 件は、直す前は 22 件が失敗し、直した後はすべて通る。再現できなかった指摘はない。
- CHANGELOG に書く事項: (1) 対話の `init` が最初に言語を聞き、`kata_locale` と `output_locale` に使う。(2) `init` の画面が `output_locale` に従い、`--yes` と既定の設定では英語から日本語になる。`devcontainer scaffold` と `devcontainer host-script` も同じ。(3) `projects` が空でも `orchestrator launch` と `orchestrator attach` が起動する。(4) `init --project` が空の `projects` に project を足し、`config init --project` は途中から続けられる。(5) 既存の設定がある `init` は設定の project と配置に従い、設定に無い project と読めない設定は書く前に止める。(6) `.gitattributes` の `*` の行を既存の行より前に足す。すでに末尾へ足されたファイルは自動では直さない。(7) 配るスクリプトと provider の設定例の注釈が英語になり、`update` では配布ファイルの更新として出る。
- オーケストレーター本文の正本 `cli:.agents/specdojo-orchestrator.agent.md` とその写しに「対話の `init` は provider とニックネームの 2 問だけを聞き」が残り、古くなった。写しに保護された設定を含むため変えていない。正本を直して同期が要る。
- 英語の Quick Start は PJR-AW40 の範囲なので変えていない。`index stale-translations` で stale と出るのは意図どおり。
- 直していない問題: `config scaffold` と `--project` を付けない `config init` の画面、オプション値の誤りの文は `output_locale` によらず英語のまま。
- 直していない問題（監査に無い）: `config scaffold --provider` の次の手順が示す `templates/&lt;provider&gt;/README.md` は利用者のリポジトリに無い。`projects` が空の設定で対話の `init` を流し直すと、答えたニックネームは保存されない。
- F12 のうち、agent と skill への指示文は日本語を正本とする仕様のため対象外とした。
- 雛形の注釈を英語にしたが、このリポジトリ側の写し（`project:tools/specdojo-*.mjs`、`.devcontainer/kill-stale-vscode.sh`、`.specdojo/host/devcontainer-tmux.sh`、`cli:.devcontainer/kill-stale-vscode.sh`）は変えていない。
- 一時ファイル `project:tmp/mk71/repro.ts`（git 管理外）は、削除のコマンドが許可されず残っている。削除が要る。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MK71` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-MK71` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-MK71` | merged    | not applicable | `a798374732aacbe32e2d486377156dae63a8c57e` | 2026-12-24T00:22:04.710Z |
| `prj-0001:PJR-MK71` | `vscode`   | `develop`              | `exec/prj-0001-PJR-MK71` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T00:22:04.710Z |

<!-- markdownlint-enable MD013 -->
