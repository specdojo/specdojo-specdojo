---
specdojo:
  id: prj-0001:xer-pjr-1v39-20261221t214526z-e719b824
  type: exec-result
  task_id: PJR-1V39
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1V39/20261221T214526Z-e719b824/plan.md
  started_at: "2026-12-21T21:45:39.185Z"
  completed_at: "2026-12-21T21:58:52.550Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親が途中で止まった register の run を作り直したとき、置き換えた run の `plan.md`・`result.md`・`pipeline-state.json` を 1 回の commit でそろえて記録するように直した。`plan.md` が無い場合は警告を出して続行し、`result.md` だけを commit しない。直す前の動作で失敗するテストを足し、個票と運用ガイドを更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-restart.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/run/superseded-records.ts`: 追加
- `cli:tests/src/exec/register-superseded-records.integration.test.ts`: 追加
- `cli:tests/src/exec/run/superseded-records.test.ts`: 追加

## 3. 申し送り

- `_ASSUMPTION_:` 完了条件の `run.json` は、register の run で状態を持つ `pipeline-state.json` と読んだ。register の run に `run.json` は無い（grade の run だけが使う）。
- CHANGELOG に書く事項（修正）: 親が途中で止まった register の run を作り直すと、置き換えた run の `result.md` だけが commit され、`exec validate` と push の前の検査が失敗する問題を直した。`plan.md`・`result.md`・`pipeline-state.json` をそろえて commit する。`plan.md` が無い場合は警告を出して続ける。
- post-review をやり直すと、前の未完了の post-review の `result.md` が `superseded` に書き換わるが commit の対象に入らず、未 commit の変更が残りうる。今回の誤りとは別のため直していない。別の項目にするかの判断が要る。
- 作り直した run の親がまた途中で止まり、`--resume` で再開する場合は試していない。統合先に残る置き換えた run の記録が、統合の前の重なりの検査で止まる可能性がある。直す前から `result.md` で同じ条件になる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1V39` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1V39` | `cli`      | `feature/prj-0001/superseded-run-plan-not-committed` | `exec/prj-0001-PJR-1V39` | merged    | not applicable | `d2ba3b1f9842d2b35a53c0a90c1d1936c317a78f` | 2026-12-21T21:59:30.179Z |
| `prj-0001:PJR-1V39` | `vscode`   | `develop`                                            | `exec/prj-0001-PJR-1V39` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T21:59:30.179Z |

<!-- markdownlint-enable MD013 -->
