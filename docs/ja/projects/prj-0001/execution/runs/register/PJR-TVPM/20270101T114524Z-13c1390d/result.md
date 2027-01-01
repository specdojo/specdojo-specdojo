---
specdojo:
  id: prj-0001:xer-pjr-tvpm-20270101t114524z-13c1390d
  type: exec-result
  task_id: PJR-TVPM
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TVPM/20270101T114524Z-13c1390d/plan.md
  started_at: "2027-01-01T11:45:31.747Z"
  completed_at: "2027-01-01T12:06:22.649Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 途中で止めた run の変更範囲の予約について、持ち主のプロセスが終わり、worktree・作業ブランチ・実行中や停止中の状態のどれも無ければ、次の run が予約を外して進むようにした。
- worktree かブランチが残る場合は、未統合の実際の変更ファイルだけで重なりを判定するようにした。変更を調べられない場合は、これまでどおり推定した範囲の全体で待つ。
- `exec slots` に、予約ごとの範囲・残っているもの・待っている項目・次の操作の表示を追加した。schedule から無くなったタスクなど向けに、予約だけを外す `exec slots --release-scope &lt;項目&gt;` を追加した。worktree とブランチは消さず、実行中の項目と再開できる項目の予約は外さない。agent の環境ではこの操作を拒む。
- テストと日英の文書を直した。
- 親 runner の検証のうち `npm run test:unit` は失敗した。`tests/src/exec/run/register-scope.test.ts` の 2 件が失敗している（10373 件成功、5 件スキップ）。そのほかの実行された親検証（`lint:ts`、`typecheck`、`test:integration`、`test:docs`、`validate:schema` など）は成功し、`lint:ts` は警告のみでエラーは無い。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 止まった run の変更範囲の予約の扱いの変更に合わせて、英語版の exec 運用ガイドを直した。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: `exec slots` の予約表示と `--release-scope` の追加に合わせて、英語版の exec コマンドリファレンスを直した。
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`: 変更範囲の予約の扱いの変更に合わせて、タスク実行のシステム機能の文書を直した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 止まった run の変更範囲の予約の扱いの変更に合わせて、日本語版の exec 運用ガイドを直した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: `exec slots` の予約表示と `--release-scope` の追加に合わせて、日本語版の exec コマンドリファレンスを直した。
- `cli:src/exec/run/change-scope-state.ts`: 予約を調べるときに止まった run に残っているものを確かめ、何も無ければ予約を外し、worktree かブランチが残れば実際の変更ファイルに絞る対応で変更した。
- `cli:src/exec/run/change-scope.ts`: 止まった run の予約の解除と絞り込みに合わせて、変更範囲の処理を変更した。
- `cli:src/exec/run/lifecycle-commands.ts`: `exec slots` の予約表示と `--release-scope` の追加に関わる変更を行った。
- `cli:src/exec/run/register-mode.ts`: 変更範囲の予約の扱いの変更に合わせて、register モードの実行処理を変更した。
- `cli:src/exec/run/schedule-mode.ts`: 変更範囲の予約の扱いの変更に合わせて、schedule モードの実行処理を変更した。
- `cli:src/shared/agent-role.ts`: agent の環境で `--release-scope` を拒む対応で変更した。
- `cli:tests/src/commands/agent-role-guard.test.ts`: agent の環境での `--release-scope` の拒否に関わるテストを更新した。
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更範囲の予約の扱いの変更に合わせてテストを更新した。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンド構成の変更（`exec slots` のオプション追加）に合わせてスナップショットを更新した。
- `cli:src/exec/run/change-scope-report.ts`: 新規ファイル。`exec slots` に示す変更範囲の予約の情報に関わる実装を追加した。
- `cli:tests/src/exec/run/change-scope-state.integration.test.ts`: 新規ファイル。変更範囲の予約の状態に関する統合テストを追加した。

## 3. 申し送り

- 親検証の `npm run test:unit` が失敗しているため、`tests/src/exec/run/register-scope.test.ts` の `register scope reservation lifecycle` の 2 件を確認して直し、再検証する必要がある。失敗の内容は次のとおり。`readOnly` が true の場合は、`PJR-HELD` の予約の記録が残る期待に対して、記録が無かった。`readOnly` が false の場合は、`runSingleRegisterItemWorktree` が呼ばれない期待に対して、1 回呼ばれた。このテストファイルは今回の変更ファイルに含まれていない。詳細は親検証のログ `parent-validation-attempt-1-cli_test-unit.log` にある。
- CHANGELOG に書く事項: 途中で止めた `exec run` の変更範囲の予約が残っても、何も残っていなければ次の run が外して進む。止まった項目の予約は実際に変更したファイルに絞り、個票に名前が出るだけのファイルでは後の項目を待たせない。`exec slots` が予約と待っている項目を示し、`exec slots --release-scope &lt;項目&gt;` で schedule から無くなったタスクなどの予約を外せる。
- 実行中の項目の予約は、今までどおり推定した範囲の全体である。個票の入力の 2 つ目の例のうち、実行中の項目が個票に名前の出るだけのファイルで待たせる場合は、この項目の完了条件の外のため変えていない。
- プロセス番号が別のプロセスに使い回されると、持ち主が終わったと言い切れないため自動では外さない。`exec slots` がその旨を示し、`--release-scope` で外せる。
- `index stale-translations --strict` は `docs/en/specdojo/guides/exec-worktree-guide.md` の 1 件を古いと示す。この項目で触れていないファイルで、変更の前からのずれである。今回直した 2 文書の英訳は最新になっている。

## 4. 進め方

予約を調べる時点で、止まった run に残っているもの（プロセス、worktree、作業ブランチ、実行中や停止中の状態）を確かめ、解除するか実際の変更ファイルに絞るかを決める方式にした。プロセス番号が使い回された場合は持ち主の終了を言い切れないため、自動では外さない。誤って外すと同じファイルを並行して変えるおそれがあるので、人がコマンドで外す形にした。
