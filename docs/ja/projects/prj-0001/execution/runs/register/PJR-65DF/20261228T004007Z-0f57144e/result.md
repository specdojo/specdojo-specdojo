---
specdojo:
  id: prj-0001:xer-pjr-65df-20261228t004007z-0f57144e
  type: exec-result
  task_id: PJR-65DF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-65DF/20261228T004007Z-0f57144e/plan.md
  started_at: "2026-12-28T00:40:19.527Z"
  completed_at: "2026-12-28T01:18:37.810Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 調べるだけの登録項目を `register add --read-only` と `register update --read-only` / `--no-read-only` で宣言できるようにした。宣言は個票の `read_only: true` に残り、schema にある。宣言した項目は個票のパスを変更の範囲と読まずに並べて流せ、製品の変更が無くても止まらない。対応結果が未記入の場合と、agent が個票と run の記録のほかのファイルを変えた場合は統合の前に止まり、後者は変えたファイルを示す。日英の文書とヘルプ、英語版の翻訳元のハッシュ、テスト、個票の作業内容・対応結果・関連ドキュメントを更新した。使い捨てのリポジトリで動かした結果と CHANGELOG の文案は個票に書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-register-entry.yaml`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/register-item-frontmatter.schema.yaml`: 変更
- `cli:src/exec/register.ts`: 変更
- `cli:src/exec/run/agent-pipeline.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-state.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:src/register/approach.ts`: 変更
- `cli:src/register/autopilot-update.ts`: 変更
- `cli:src/register/batch.ts`: 変更
- `cli:src/register/command-types.ts`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/event-merge.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/item.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/register/ticket-headings.ts`: 変更
- `cli:src/register/update-command.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/fixtures/register-locale/en-screens.snap`: 変更
- `cli:tests/fixtures/register-locale/ja-screens.snap`: 変更
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更
- `cli:tests/src/exec/run/register-scope.test.ts`: 変更
- `cli:tests/src/register/external-project.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/exec/run/read-only-item.ts`: 追加
- `cli:src/register/ticket-response-check.ts`: 追加
- `cli:tests/src/exec/register-read-only.integration.test.ts`: 追加
- `cli:tests/src/register/read-only.test.ts`: 追加

## 3. 申し送り

- git 管理外の作業用ファイル `tmp/e1.py` が、削除の許可が下りず worktree に残っている。不要なので消してよい。
- `commit_type` など、ほかの任意の欄も、統合先で消した後に止まった run を再開すると古い値が戻る場合がある。コードを読んだだけで、動かしては確かめていない。個票の残課題に書いた。
- 0.23.0 を入れた後、運用メモの『個票からパスの記法を外す』回避を `--read-only` に書き換えるとよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-65DF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-65DF` | `cli`      | `feature/next-0230` | `feature/register-read-only-items` | merged    | not applicable | `68cff76f7de8253a5088d78b71d3f9480c0fddf9` | 2026-12-28T01:19:11.354Z |
| `prj-0001:PJR-65DF` | `vscode`   | `develop`           | `feature/register-read-only-items` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T01:19:11.354Z |

<!-- markdownlint-enable MD013 -->
