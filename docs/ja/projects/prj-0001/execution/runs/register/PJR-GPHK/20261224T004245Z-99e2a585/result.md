---
specdojo:
  id: prj-0001:xer-pjr-gphk-20261224t004245z-99e2a585
  type: exec-result
  task_id: PJR-GPHK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GPHK/20261224T004245Z-99e2a585/plan.md
  started_at: "2026-12-24T00:42:55.100Z"
  completed_at: "2026-12-24T01:24:57.564Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証 cli:test-unit で落ちた 2 件を直した。git-bash.ts の git の起動は gitEnvironment() を使う。command-shape の記録は、任意のオプション --prompt-file の追加だけを反映して作り直した（安定コマンドの互換テストは作り直す前から通過）。英語版 6 件の `source_hash` を計算し直し、ずれていた exec-config-guide だけを更新した。Windows の実機では確かめていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/job-sequence-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/job-sequence-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:packages/update/src/system.js`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:src/exec/trial-core.ts`: 変更
- `cli:src/exec/watch-diagnosis.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/orchestrator/inbox-triage.ts`: 変更
- `cli:src/orchestrator/launch.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/platform-spawn.ts`: 変更
- `cli:src/shared/provider-scaffold.ts`: 変更
- `cli:templates/antigravity/README.md`: 変更
- `cli:templates/codex/README.md`: 変更
- `cli:templates/copilot/exec-defaults-snippet.yaml`: 変更
- `cli:templates/init-exec-defaults.yaml`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/orchestrator/launch.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更
- `cli:packages/update/src/platform-spawn.d.ts`: 追加
- `cli:packages/update/src/platform-spawn.js`: 追加
- `cli:src/shared/git-bash.ts`: 追加
- `cli:tests/packages/update/platform-spawn.test.ts`: 追加
- `cli:tests/src/shared/git-bash.test.ts`: 追加

## 3. 申し送り

- Windows の実機での確認が残っている。手順は個票の対応結果の「実機で確かめる手順」にある。パスの変換を止める環境変数は agent が開く Git Bash にも引き継がれるため、`/c/...` や `/tmp/...` を Windows の実行ファイルに渡す操作が失敗しうる。
- `cli:.github/workflows/onboarding.yml` に足す確かめ方の案を、個票の対応結果に書いた。保護された設定のため変えておらず、案は動かしていない。
- `cli:tests/src/shared/command-shape.snapshot.json` を更新した。差は `orchestrator launch` に任意のオプション `--prompt-file &lt;path&gt;` を足したことだけで、既存のオプションと引数は変えていない。
- 監査に無い問題を 4 件見つけたが、直していない。(1) `platformSpawn` が拡張子の無い `claude` などを shim とみなし、`.exe` の環境で余分な `^` が残りうる。(2) `orchestrator attach` の PTY の起動が Windows の `.cmd` を通していない。(3) Windows で時間切れのときに agent の子孫のプロセスが残りうる。(4) Windows で git が無いとき、`doctor` が `sudo apt install git` を案内する。
- Windows のコマンド行の上限（32,767 文字）のため、プロンプトを引数で渡す copilot と antigravity は長い plan で起動に失敗しうる。ガイドに書いたが、直していない。
- 直す前のコードに新しいテストを流して落ちることは確かめていない。直す前に起きることは、コードの読みによる。
- `cli:packages/update` の版は上げていない。保護された `package.json` のため、リリースのときに決める。CHANGELOG に書く事項は個票の対応結果にある。
- project の worktree に、使わなかった比較用の `tmp/gphk-compare.mjs` が残っている。削除が許可されず消せなかった。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GPHK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GPHK` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-GPHK` | merged    | not applicable | `63c385b56a79bbd6a7c6496ed89f1f8a65d6bbab` | 2026-12-24T01:25:40.637Z |
| `prj-0001:PJR-GPHK` | `vscode`   | `develop`              | `exec/prj-0001-PJR-GPHK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T01:25:40.637Z |

<!-- markdownlint-enable MD013 -->
