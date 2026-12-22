---
specdojo:
  id: prj-0001:xer-pjr-s4j0-20261221t235432z-85edee3c
  type: exec-result
  task_id: PJR-S4J0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-S4J0/20261221T235432Z-85edee3c/plan.md
  started_at: "2026-12-21T23:54:43.333Z"
  completed_at: "2026-12-22T00:08:24.455Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `output_locale` を `en` にすると、`orchestrator handoff`・`night`・`integration-tests`・`inbox-triage` と `devcontainer scaffold` の利用者向けの固定の文が英語になるようにした。日本語の出力は、変える前の実装で作った期待値と一致する。`cli:src/orchestrator` と `cli:src/devcontainer` を日本語の固定の文の検査の対象に入れた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/devcontainer/command.ts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/orchestrator/attach-limit.ts`: 変更
- `cli:src/orchestrator/attach-notify.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:src/orchestrator/handoff.ts`: 変更
- `cli:src/orchestrator/inbox-triage.ts`: 変更
- `cli:src/orchestrator/night.ts`: 変更
- `cli:src/orchestrator/nightly-integration-tests.ts`: 変更
- `cli:src/register/ticket-headings.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/devcontainer/messages/en.ts`: 追加
- `cli:src/devcontainer/messages/index.ts`: 追加
- `cli:src/devcontainer/messages/ja.ts`: 追加
- `cli:src/orchestrator/messages/en.ts`: 追加
- `cli:src/orchestrator/messages/index.ts`: 追加
- `cli:src/orchestrator/messages/ja.ts`: 追加
- `cli:tests/fixtures/devcontainer-locale/en.snap`: 追加
- `cli:tests/fixtures/devcontainer-locale/ja.snap`: 追加
- `cli:tests/fixtures/orchestrator-locale/en.snap`: 追加
- `cli:tests/fixtures/orchestrator-locale/ja.snap`: 追加
- `cli:tests/src/devcontainer/devcontainer-locale.test.ts`: 追加
- `cli:tests/src/orchestrator/orchestrator-locale.test.ts`: 追加

## 3. 申し送り

- 日本語のまま外した文（`i18n-exempt` のコメントで理由を記載）: `orchestrator attach` の `[specdojo]` の行（版の更新、register の変化と依頼）、利用上限のリセットの後の再開の合図、`orchestrator inbox-triage` が agent に渡す指示、`orchestrator night` が失敗の理由を読み取る語（`範囲`・`承認`、出力しない）。
- `orchestrator brief` の文は、もともとどの設定でも英語だったため変えていない。JSON の項目名と値の形も変わらない。
- `handoff` の個票の章の見出しと、手で書く章の案内は、英語の設定でも日本語で出る。個票を日本語の雛形だけから作るため。
- `cli:templates/devcontainer/` の雛形（`kill-stale-vscode.sh`、`remote-host/` の `specdojo-tmux.sh.sample` と `devcontainer-tmux.sh`）のコメントは日本語のまま。ファイルの言語の版が要るため、英語にするかは別の項目で決める。
- 仕分けの agent への指示は、理由（`note`）を日本語で書くよう求める。英語の設定でも、`register triage` が個票に書く理由は日本語になる。
- 見張りの朝報告（`orchestrator watch-scan`）の文は `cli:src/exec/` にあり、この項目の範囲の外。
- 設定の名前は PJR-E83H の結論が出るまで `output_locale` のまま使った。
- CHANGELOG に書く事項（区分: 追加）: 設定の `output_locale` を `en` にすると、`specdojo orchestrator handoff` が起票する引き継ぎ、`orchestrator night` と `orchestrator integration-tests` の朝報告、`orchestrator inbox-triage` の拒否の理由、`devcontainer scaffold` が書く `ssh-config.sample` のコメントも英語で書きます。設定していない場合の出力は変わりません（PJR-S4J0）。
- 作業用の 2 ファイル（`tmp/list-ja.mjs`・`tmp/s4j0-edit.py`）は、削除のコマンドが許可されず worktree の `tmp/` に残った。どちらも実行しておらず、commit の対象にはならない。worktree の片付けのときに消してよい。
- 適用外の検証: `npm test`（親の検証が流す）
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-S4J0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-S4J0` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-S4J0` | merged    | not applicable | `f1c2687c96a35f054130771a2101d4fab3700ab8` | 2026-12-22T00:09:08.123Z |
| `prj-0001:PJR-S4J0` | `vscode`   | `develop`              | `exec/prj-0001-PJR-S4J0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T00:09:08.123Z |

<!-- markdownlint-enable MD013 -->
