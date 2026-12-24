---
specdojo:
  id: prj-0001:xer-pjr-sqkv-20261224t154037z-665deebd
  type: exec-result
  task_id: PJR-SQKV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQKV/20261224T154037Z-665deebd/plan.md
  started_at: "2026-12-24T15:40:52.444Z"
  completed_at: "2026-12-24T16:04:59.313Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- stage の控えを Git の共通ディレクトリの下に置き、統合の途中で落ちて控えが残っているときは、次の統合を始める前に止まって場所と戻し方を日英で示すようにした。再現テスト 4 件は直す前に落ち、直した後に通った。運用ガイド 2 件の日英と個票も更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:src/exec/grade-worktree.ts`: 変更
- `cli:src/exec/merge-staged-changes.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: 変更
- `cli:tests/src/exec/task-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-ops.integration.test.ts`: 変更
- `cli:tests/src/grade/run-worktree.integration.test.ts`: 変更
- `cli:tests/helpers/crashed-integration.ts`: 追加
- `cli:tests/src/exec/merge-staged-changes.integration.test.ts`: 追加

## 3. 申し送り

- `specdojo index stale-translations` は sandbox で許可されず、流していない。変えた 2 文書（`exec-worktree-guide`・`exec-operation-guide`）は、`source_hash` が今の日本語版の SHA-256 と一致することを確かめた。全体が 0 件であることは、オーケストレーターが確かめる。
- `docs:build` は、完了条件のとおり統合の後にオーケストレーターが確かめる。
- 以前の版が OS の一時ディレクトリに残した控え（`specdojo-merge-index-*`）は、見つける対象にしていない。
- git が merge の結果を index に書いてから `MERGE_HEAD` を作るまでの間に落ちると、途中の merge は残っていないと案内される。この場合は手順の `git diff --cached` に見覚えのない変更が出る。コードからの推定で、再現はしていない。
- 控えは Git に直接書かせる形に変えた。以前は UTF-8 として読み書きしており、ほかの文字コードの内容が壊れうるためである。
- 個票の関連ドキュメントのリンクが実在しない ID を指していたため、`prj-0001:pjr-jqya-audit-rest-after-0200` に直した。
- 作業用の `tmp/pjr-sqkv/edit.py`（未使用）は、削除が許可されず残っている。commit の対象には入らない。
- CHANGELOG に書く事項（修正）: 統合の途中で runner が落ちると、利用者が stage していた内容の控えの場所が分からなくなる問題。控えを Git の共通ディレクトリの下に置き、残っているときは次の統合を始める前に止まって、控えの場所と戻し方を示す。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SQKV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SQKV` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-SQKV` | merged    | not applicable | `0130216bc852b0b7f27e963cbce5014837293d81` | 2026-12-24T16:05:39.401Z |
| `prj-0001:PJR-SQKV` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-SQKV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T16:05:39.401Z |

<!-- markdownlint-enable MD013 -->
