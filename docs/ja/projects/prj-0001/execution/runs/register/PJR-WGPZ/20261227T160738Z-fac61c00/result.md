---
specdojo:
  id: prj-0001:xer-pjr-wgpz-20261227t160738z-fac61c00
  type: exec-result
  task_id: PJR-WGPZ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WGPZ/20261227T160738Z-fac61c00/plan.md
  started_at: "2026-12-27T16:17:46.903Z"
  completed_at: "2026-12-27T16:39:15.289Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- 版をそろえる理由と手順、および統合の後の途中の commit の扱いを、ガイドの日本語版と英語版に追記した。あわせて `CHANGELOG.md` の 0.22.0 の日付を 2026-12-27 に直した。
- 親の検証の `npm run test:docs`（cli）は失敗した（exit 1）。失敗箇所は `tests/docs/specdojo/english-docs-japanese.test.ts` の 161 行目で、出力の抜粋には「移行の注意」という日本語を含む英文が現れている。
- ほかに実行された親の検証（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は成功した。
- 途中の commit を tag で残す方法は、オーケストレーターが 2026-12-28 に使い捨てのリポジトリで確かめた結果を、個票の対応結果に記録した。executor は再実行していない。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 0.22.0 の日付を、実際の公開日の 2026-12-27 に直した。
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 日本語版にそろえて、途中の commit の扱いを追記した。exec branch を消した後に途中の commit が Git の掃除で消えうること、残るもの、tag かブランチで残す方法を書いた。
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 日本語版にそろえて、版をそろえる理由と手順を追記し、版ごとの影響は `CHANGELOG.md` の移行の注意へ案内した。
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 実行結果を 1 件の commit で統合した場合、exec branch を消した後に途中の commit が `git gc` で消えうることを追記した。残るものと、tag かブランチで残す方法も書いた。
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 古い版は新しい版が作った記録や commit の形を読めないことがあるため、版をそろえる理由と手順を追記した。版ごとの影響は `CHANGELOG.md` の「移行の注意」へ案内した。

## 3. 申し送り

- cli の `npm run test:docs` が失敗しているため、解消が必要である。`parent-validation-attempt-1-cli_test-docs.log` を確認し、英語版の文書に残った日本語の指摘に対応してから再検証する。
- 途中の commit を残す方法のうち、ブランチを付ける方法は、今回の確認では試していない。
- 前回の確認用スクリプトが task の project worktree の `tmp/wgpz/` に残っている（削除に承認が必要で消せなかった。commit の対象外）。不要なので削除してよい。
- 畳んでから `--no-ff` で merge する形（Schedule タスクなど）の、畳む前の commit の扱いは、今回のガイドの追記の対象にしていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

個票の入力と再開の指示を前提に、ガイドの日本語版と英語版へ同じ内容を追記し、`CHANGELOG.md` の日付を直した。途中の commit の残り方は、オーケストレーターが確かめた結果を使った。
