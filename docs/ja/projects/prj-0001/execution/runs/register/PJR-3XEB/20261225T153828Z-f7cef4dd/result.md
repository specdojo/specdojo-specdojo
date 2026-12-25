---
specdojo:
  id: prj-0001:xer-pjr-3xeb-20261225t153828z-f7cef4dd
  type: exec-result
  task_id: PJR-3XEB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3XEB/20261225T153828Z-f7cef4dd/plan.md
  started_at: "2026-12-25T15:38:46.182Z"
  completed_at: "2026-12-25T16:04:44.600Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- cli の src で場所を比べる所を洗い出し、Windows の短い名前と長い名前が混ざって誤る 23 か所（個票の表の No 2〜23）を共通の関数（cli:src/shared/comparable-path.ts）へ置き換え、Windows 以外でも誤りを再現するテストを足した。足したテストは sandbox で実行できず（vitest・tsc・eslint の起動が承認待ちで止まる）、1 度も流していないため、親の検証の結果が最初の実行になる。個票の対応結果に、調べた 38 行の表・判断が要るもの・CHANGELOG の文案・残課題を書いた。

## 2. 変更ファイル

- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/run/register-restart.ts`: 変更
- `cli:src/exec/run/superseded-records.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/exec/worktree.ts`: 変更
- `cli:src/grade/superseded-records.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/register/branch-push.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:src/shared/local-state.ts`: 変更
- `cli:src/shared/package-paths.ts`: 変更
- `cli:src/shared/record-paths.ts`: 変更
- `cli:src/shared/reference-directories.ts`: 変更
- `cli:src/shared/specdojo-config-commands.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/test-docs/cbt/collected.ts`: 変更
- `cli:src/test-docs/cbt/repository-state.ts`: 変更
- `cli:src/test-docs/cbt/stamp.ts`: 変更
- `cli:src/shared/comparable-path.ts`: 追加
- `cli:tests/helpers/short-path-names.ts`: 追加
- `cli:tests/src/exec/short-path-names.integration.test.ts`: 追加
- `cli:tests/src/shared/comparable-path.test.ts`: 追加
- `cli:tests/src/shared/short-path-names.test.ts`: 追加

## 3. 申し送り

- 足したテスト（cli:tests/src/shared/comparable-path.test.ts、cli:tests/src/shared/short-path-names.test.ts、cli:tests/src/exec/short-path-names.integration.test.ts）と変更後の型検査・lint は、executor の sandbox で実行できなかった。親の検証（cli:typecheck・cli:lint-ts・cli:test-unit・cli:test-integration）で落ちた場合は、その内容で直す。
- 専用のテストが無い所が 2 つある。`test-docs/cbt/stamp.ts` の `prefixOf` は同じ関数（`comparableDirectory`）を通る `collectedFilePath` のテストで兼ね、`exec/worktree.ts` の `recoverWorktreeAddAfterTransientFailure` は `ensureExecWorktree` の経路だけをテストした。
- Windows の実機での確かめは未確認。CI（Onboarding の windows-git-bash）で確かめる。
- 判断が要るもの 1: `shared/register-branch.ts` の `branchStoragePaths`・`syncWorktreeBase` は、同期用 worktree の置き場の名前を `--git-common-dir` の綴りのハッシュで決める。主の作業ツリーを短い名前で開くと名前が変わる。案 A は今のまま、案 B はハッシュの前に `expandShortPathNames` を通す。お勧めは案 B だが、置き場の名前が変わるため Windows の実機で確かめてから入れる。今回は入れていない。
- 判断が要るもの 2: `shared/template-resolution.ts` の `relativeInsideRoot` と `agent/agent.ts` の `realRoot` は、利用者が同じ場所を 2 通りに書いたときだけ混ざり、誤ると拒否する側に倒れる。お勧めは `comparableRealPath` への置き換えだが、外から呼べない関数でテストの準備が重いため、別の項目にする。
- 判断が要るもの 3: `shared/package-paths.ts` の `isBundledPackagePath` と `grade/targets.ts` の利用者入力の検査は、書かれた綴りだけで比べシンボリックリンクも解かない。お勧めは今のまま。
- 判断が要るもの 4: `trace/touched.ts` の `realRoot` は全部の OS で `realpathSync.native` を使う。今回の関数にそろえると macOS で大文字・小文字の扱いが変わりうるため、お勧めは今のまま。
- 判断が要るもの 5: ドライブ名の大文字・小文字（`c:` と `C:`）の違いは調べていない。短い名前とは別の誤りで、今回の範囲の外にある。
- CHANGELOG に書く事項: 区分は Fixed（`[Unreleased]`）。文案: Windows で、リポジトリや一時ディレクトリを短い名前（8.3 形式、`RUNNER~1` など）のパスで開いたときに、Git が返す長い名前のパスと別の場所とみなす誤りを直した。task worktree の取り違えを防ぐ検査（`exec worktree remove`・やり直しの前の片付け・`exec handoff apply`）、参照ディレクトリの重なりの検査、採点の記録の置き場、テストの収集（CBT）の場所、端末ごとの状態の置き場、一時ディレクトリの根での `init` の拒否が対象。
- テストのために export を 3 つ足した: `assertIntegrationCheckout`（`exec/handoff.ts`、元の検査を関数に切り出した）、`requireInsideWorktree`（`exec/worktree-command.ts`）、`isSamePath`（`register/branch-push.ts`）。
- 日本語の文書は直していないため、英訳の直しは無く、`index stale-translations` は流していない。`docs:build` は統合の後にオーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（個票を変えたが、プロジェクトリポジトリの package.json に `validate:history-links` script が無い。）
- 適用外の検証: `npm run validate:schema:file`（`*.yaml`・`*.yml` のファイルを変えていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3XEB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3XEB` | `cli`      | `feature/night-1226-code` | `exec/prj-0001-PJR-3XEB` | merged    | not applicable | `93341b33bccc2bb3119dcc332814afe57832ef4b` | 2026-12-25T16:05:32.036Z |
| `prj-0001:PJR-3XEB` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-3XEB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T16:05:32.036Z |

<!-- markdownlint-enable MD013 -->
