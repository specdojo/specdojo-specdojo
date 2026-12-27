---
specdojo:
  id: prj-0001:xer-pjr-tcdm-20261227t185209z-31f3224d
  type: exec-result
  task_id: PJR-TCDM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TCDM/20261227T185209Z-31f3224d/plan.md
  started_at: "2026-12-27T18:52:33.854Z"
  completed_at: "2026-12-27T19:43:33.059Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた 4 か所を直した。テストの補助 `withoutGitConfigOverrides()` を足し、守りの外の git の対照を、`gitEnvironment()` から `core.fsmonitor` の上書きだけを外した環境で確かめる形にした。人の環境の `specdojo git` でも fsmonitor のコマンドが動かないことを、テスト・個票の対応結果・exec 設定ガイドの日英に書いた。関係するテスト 4 ファイル（56 件）だけを流して通した。全件は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/shared/git-environment.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/helpers/git-environment.ts`: 変更
- `cli:tests/src/exec/agent-git-pointer.integration.test.ts`: 変更
- `cli:tests/src/git/agent-read-scope.integration.test.ts`: 変更
- `cli:src/shared/env-file.ts`: 追加
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 追加

## 3. 申し送り

- 人の環境の `specdojo git` を含め、`specdojo` が起動する git では、利用者が自分で設定した `core.fsmonitor` も切れる。`specdojo` を通さない素の `git` には効かない。
- `CHANGELOG.md` は変えていない。区分と文案は個票の対応結果の「CHANGELOG に書く事項」にある（Security に 2 件。`.env` の一部の名前が取り込まれなくなったことは Changed にも書くことを勧める）。
- `_ASSUMPTION_:` 利用者が `.env` に `GIT_` で始まる名前や `PATH`・`HOME` などを置いていることは少ないとみなした。実物の `.env` は読んでおらず、確かめていない。置いている場合は件数だけの警告が出るので、`specdojo` を起動する側の環境変数へ移す。
- 残課題: 共有の Git の設定のうち、コマンドを指すほかのキー（`diff.external`、`filter.&lt;name&gt;.clean`、`core.hooksPath`、`core.sshCommand` など）は切っていない。保護対象も同時に変えた場合は、`local-config` の比較より先に記録の `git diff HEAD` が流れる。`--no-ext-diff`・`--no-textconv` を付ける、比較の順を変える、の検討を別の項目で勧める。
- 残課題: `.env` から拒む名前の一覧は、すべてを尽くしてはいない。Python・Ruby などの起動時の変数、provider の接続先を変える変数、コマンドを指す `SPECDOJO_` の変数の有無は調べていない。
- 英語版の exec 設定ガイドの `translated_from.source_hash` は、本項目の前から日本語版と合っていなかったため直していない。翻訳の確かめの時に合わせる。
- 保護された設定と配布する許可の設定の変更は要らない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TCDM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TCDM` | `cli`      | `feature/next-0230` | `feature/guard-worktree-env-and-git-config` | merged    | not applicable | `37ed30f05339ea44ad1859406f92ccf303681681` | 2026-12-27T19:44:01.160Z |
| `prj-0001:PJR-TCDM` | `vscode`   | `develop`           | `feature/guard-worktree-env-and-git-config` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T19:44:01.160Z |

<!-- markdownlint-enable MD013 -->
