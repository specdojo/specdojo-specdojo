---
specdojo:
  id: prj-0001:xer-pjr-b2pe-20261227t135650z-53be6117
  type: exec-result
  task_id: PJR-B2PE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B2PE/20261227T135650Z-53be6117/plan.md
  started_at: "2026-12-27T13:57:00.358Z"
  completed_at: "2026-12-27T14:11:49.080Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- agent の環境の `specdojo git -- -C &lt;path&gt;` を、プロジェクトリポジトリと対象 project の `repos` に宣言したリポジトリの全作業ツリーに限り、読み取りだけ通すようにした。場所は Git を起動せずに実体のパスと共通の Git ディレクトリで判定する。実際の Git と worktree を使うテスト、agent への案内、コマンドリファレンス（日英）、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/src/exec/task-repos.test.ts`: 変更
- `cli:tests/src/git/git.test.ts`: 変更
- `cli:src/git/agent-read-scope.ts`: 追加
- `cli:tests/src/git/agent-read-scope.integration.test.ts`: 追加

## 3. 申し送り

- 判断が要る点: `-C` の無い呼び出しでは、`git diff -S -- --output=&lt;file&gt;` のように `--` をオプションの値にすると、ファイルへの出力の拒否をすり抜ける。`-C` 付きでは拒むようにしたが、`-C` の無い読み取りの動きを変えない条件のため残した。直すかどうかを決める。
- `--worktree` を付けない実行には、プロダクトの場所を伝える案内の文がもともと無い。`-C` は使えるが、読み方は案内されない。
- 対象 project は、runner がすべての agent に渡す `SPECDOJO_EXECUTION_PATH` から決めた。作業の場所に左右されず、`--worktree` を付けない実行でも渡るため。実行中の project と違う `--project` は拒む。
- `git grep` の `--open-files-in-pager` は省略形（`--open=&lt;command&gt;` など）でも起動できたため、`-C` の有無によらず拒むようにした。
- 保護された設定の変更は要らない。配布の `settings.edit.json` は `npx specdojo` を許している。
- CHANGELOG に書く事項（区分: 変更）の文案は、個票の対応結果に書いた。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）
- 人の確認が必要: `runner が起動した実際の agent から 'npx specdojo git -- -C &lt;path&gt; log' を実行する`（sandbox の承認が要るため未確認。変更後の版を agent が使う環境で、プロダクトの履歴を読めることを確かめる。CLI を子プロセスで起動する統合テストは成功している）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B2PE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B2PE` | `cli`      | `feature/agent-git-read-scope` | `feature/agent-product-worktree-git-read` | merged    | not applicable | `02f5cff6bb0a1edfc6683b0e2d7a9f0846ddb983` | 2026-12-27T14:12:16.184Z |
| `prj-0001:PJR-B2PE` | `vscode`   | `develop`                      | `feature/agent-product-worktree-git-read` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T14:12:16.184Z |

<!-- markdownlint-enable MD013 -->
