---
specdojo:
  id: prj-0001:xer-pjr-797d-20261227t040240z-5f59c70a
  type: exec-result
  task_id: PJR-797D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-797D/20261227T040240Z-5f59c70a/plan.md
  started_at: "2026-12-27T04:02:48.160Z"
  completed_at: "2026-12-27T05:29:20.208Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた 3 件を直した。題名の文を register の文の表（日英）へ移し、英語版の表から日本語の題名を除き、コマンドの形のスナップショットを意図した追加（register review の --response-file・--skip-if-review）として更新した。題名は「着手: 〇〇」「確認待ち: 〇〇」「完了: 〇〇」のように起きたことを先頭に置く形（英語は started: / ready for review: / closed: など）に変え、テスト・日英の文書・翻訳元のハッシュ・個票の対応結果を合わせた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/docs/doc-history.ts`: 変更
- `cli:src/exec/pipeline-state.ts`: 変更
- `cli:src/exec/post-integration.ts`: 変更
- `cli:src/exec/repo-trace.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-state.ts`: 変更
- `cli:src/exec/run/register-sync.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:src/register/command-types.ts`: 変更
- `cli:src/register/messages/en.ts`: 変更
- `cli:src/register/messages/ja.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/register/transition-commands.ts`: 変更
- `cli:tests/src/docs/doc-history.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-recovery.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/register/commit-message.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/register/commit-message.ts`: 追加
- `cli:src/register/ticket-response.ts`: 追加
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 追加
- `cli:tests/src/register/review-response.integration.test.ts`: 追加

## 3. 申し送り

- 題名の形は、日本語が 着手: / 確認待ち: / 待ち: / 完了: / 決定: / 却下: / 見送り: / 再開: / 実行して確認待ち: / 実行が停止: 、英語が started: / ready for review: / on hold: / closed: / decided: / rejected: / deferred: / reopened: / ran, ready for review: / run stopped: 。実行の失敗は、人が `register wait` で待ちにした commit と見分けるため、状態でなく「実行が停止」を題名にした。別の言い方がよければ `cli:src/register/messages/ja.ts`・`en.ts` の `commit.*` の鍵を直す。
- コマンドの形のスナップショットの差は、`register review` に足した `--response-file &lt;path&gt;` と `--skip-if-review` の 2 つだけ。help に出さない runner 向けの受け口で、stable の互換を壊す差は無い。
- CHANGELOG に書く事項と移行の注意は、個票の対応結果の「CHANGELOG に書く事項」「移行の注意」に書いた。変更履歴のファイルは変えていない。
- 作業用のファイル `tmp/pjr797d/edit1.py` が project の worktree に残っている。削除の操作が許可されなかった。`tmp/` は commit の対象外。
- in-place モードは、対応結果の転記と review を別の commit にしたままである。まとめる場合は別の項目で扱う。
- 翻訳元のハッシュは、直した後の日本語の文書の内容で更新した。`index stale-translations --strict` はこの再開では流しておらず、`tests/docs/specdojo/translations.test.ts` の通過で確かめた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-797D` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-797D` | `cli`      | `feature/commit-tidy-1227` | `exec/prj-0001-PJR-797D` | merged    | not applicable | `b0dae173d58810c5878e54ac8712d1baf85927fb` | 2026-12-27T05:30:04.019Z |
| `prj-0001:PJR-797D` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-797D` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T05:30:04.019Z |

<!-- markdownlint-enable MD013 -->
