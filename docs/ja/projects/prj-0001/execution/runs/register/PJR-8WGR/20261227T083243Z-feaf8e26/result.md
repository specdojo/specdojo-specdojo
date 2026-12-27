---
specdojo:
  id: prj-0001:xer-pjr-8wgr-20261227t083243z-feaf8e26
  type: exec-result
  task_id: PJR-8WGR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8WGR/20261227T083243Z-feaf8e26/plan.md
  started_at: "2026-12-27T08:32:54.227Z"
  completed_at: "2026-12-27T08:42:50.090Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Dev Container の worktree の置き場の決め方を `devcontainerWorktreeBase` の 1 か所にまとめ、project が無いときは後で作る project と同じ `../&lt;repo&gt;-worktrees` を使うようにした。順番を通すテスト、日英のガイド、個票の対応結果も更新した。テスト・型・lint は executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 修正）: project を作る前に `init --devcontainer` や `devcontainer scaffold` を流すと、exec の worktree の volume の置き場が、後で作る project の `worktree_base` と食い違う問題を直しました（PJR-8WGR）。project が無いときは `../&lt;リポジトリ名&gt;-worktrees` を使います。以前の版で project より先に Dev Container を作ったリポジトリでは、`.devcontainer/` の 2 つのファイルに差分の注意が出ます。置き場にある worktree を統合・撤去してから `npx specdojo update --files-only` で取り込み、コンテナを作り直してください。
- 0.21.0 以前に project より先に Dev Container を作ったリポジトリは、差分の取り込みとコンテナの作り直しが要る。project がまだ無いリポジトリでも、直した版では `distributed-files` の注意が新しく出る。手を加えていなければ `npx specdojo update --files-only --apply-unmodified` で取り込める。作り直しの前に、ホストの `../&lt;repo&gt;-worktrees` とコンテナの `../worktrees` にある worktree を統合・撤去する。
- `.devcontainer/` のファイルを「残す」と記録したリポジトリでは、project が無い場合に見直しの注意が 1 度出る。project を作ったときの見直しの注意は、前の版と同じ動きのまま残る。
- 設定ファイルを JSON として読めないときの置き場も、`../worktrees` から `../&lt;repo&gt;-worktrees` に変わった。project が無い場合と同じ扱いにそろえたため。
- 足したテストは executor では流していない。コンテナの作成と、一時のリポジトリでの手動の再現も、executor の権限で実行できず未確認。`update --files-only` のコマンドそのものは流さず、テストは同じ比較の関数を直接呼ぶ。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に `validate:history-links` script が無い（Missing script）。個票には Markdown リンクを使っていない）
- 人の確認が必要: `一時のリポジトリで init --devcontainer から project の作成、orchestrator brief までを流し、Dev Container を作成する`（executor の権限では一時ディレクトリの作成とコンテナの起動ができない。公開前に npm pack した版で、注意が出ないことと volume の mount 先を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8WGR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-8WGR` | `cli`      | `feature/init-worktree-base` | `exec/prj-0001-PJR-8WGR` | merged    | not applicable | `4f2f199e1eb60946a132e5297c4fd4ce98535b32` | 2026-12-27T08:43:28.209Z |
| `prj-0001:PJR-8WGR` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-8WGR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T08:43:28.209Z |

<!-- markdownlint-enable MD013 -->
