---
specdojo:
  id: prj-0001:xer-pjr-tvpm-20270101t114524z-13c1390d
  type: exec-result
  task_id: PJR-TVPM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TVPM/20270101T114524Z-13c1390d/plan.md
  started_at: "2027-01-01T11:45:31.747Z"
  completed_at: "2027-01-01T12:19:43.016Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の単体テストで落ちた `register-scope.test.ts` の 2 件について、架空の ID を規則に合う `PJR-HE1D` に直した。確かめる内容と実装は変えていない。個票の対応結果にもこの修正を書いた。テストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/run/change-scope-state.ts`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/schedule-mode.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更
- `cli:tests/src/exec/run/register-scope.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/exec/run/change-scope-report.ts`: 追加
- `cli:tests/src/exec/run/change-scope-state.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: 途中で止めた `exec run` の変更範囲の予約が残っても、何も残っていなければ次の run が外して進む。止まった項目の予約は実際に変更したファイルに絞り、個票に名前が出るだけのファイルでは後の項目を待たせない。`exec slots` が予約と待っている項目を示し、`exec slots --release-scope &lt;項目&gt;` で schedule から無くなったタスクなどの予約を外せる。
- 実行中の項目の予約は、今までどおり推定した範囲の全体である。個票の入力の 2 つ目の例のうち、実行中の項目が個票に名前の出るだけのファイルで待たせる場合は、この項目の完了条件の外のため変えていない。
- プロセス番号が別のプロセスに使い回されると、持ち主が終わったと言い切れないため自動では外さない。`exec slots` がその旨を示し、`--release-scope` で外せる。
- 前回の試行での確認: `index stale-translations --strict` は `docs/en/specdojo/guides/exec-worktree-guide.md` の 1 件を古いと示した。この項目で触れていないファイルで、変更の前からのずれである。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TVPM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TVPM` | `cli`      | `feature/exec-recovery-fixes` | `feature/stale-change-scope-reservation` | merged    | not applicable | `ebc74dd90c76f5808f5c2967544514ce562705ea` | 2027-01-01T12:20:14.761Z |
| `prj-0001:PJR-TVPM` | `vscode`   | `develop`                     | `feature/stale-change-scope-reservation` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T12:20:14.761Z |

<!-- markdownlint-enable MD013 -->
