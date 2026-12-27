---
specdojo:
  id: prj-0001:xer-pjr-y2x5-20261227t064459z-3abb8ec0
  type: exec-result
  task_id: PJR-Y2X5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Y2X5/20261227T064459Z-3abb8ec0/plan.md
  started_at: "2026-12-27T06:45:08.843Z"
  completed_at: "2026-12-27T07:06:40.180Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 監査の結果を個票の対応結果にまとめた。公開を止める指摘は無く、公開の前に直す指摘が 2 件（A-1・A-2、一時のリポジトリで再現済み）、後でよい指摘が 6 件、変更履歴の指摘が 7 件。再開の指示に従い、差分の一覧との突き合わせはオーケストレーターが行ったことを「調べ方と範囲」に書き、作業内容の表を合わせた。コードと文書は直していない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 読んだ範囲: executor は `git diff 44c67173..HEAD` を読めていない（cli の worktree を指す Git が許可されなかった）。今のコード・雛形・文書を読み、0.21.0 の配布物と比べ、一時のリポジトリで再現した。差分の一覧との突き合わせはオーケストレーターが行い（2026-12-27、再開の指示）、この監査と PJR-N12P の監査のどちらにも無いファイル（`evidence.ts`・`pipeline-state.ts`・`agent-pipeline.ts`・`ref-snapshot.ts`・`register.ts`・`specdojo-config.ts`・`publish.mjs`・workflow など）の差分を読んで問題が無いと確かめたとの申し送りを受けた。executor はこの確認を自分では行っていない。
- 公開の前に直す A-1: executor が `final_message` に `Integrated-Exec-Commit: &lt;別の項目の exec ブランチの先端の SHA&gt;` を書くと、統合していない exec ブランチを `linearIntegrationCommit`・`isExecBranchContainedIn` が統合済みと判定する（一時のリポジトリで再現）。場所は `cli:src/register/commit-message.ts` の `formatCommitSummary`、`cli:src/exec/repo-trace.ts` の `registerProjectMergeMessage`、`cli:src/exec/worktree-ops-merge.ts` の `linearIntegrationCommit`。再開が merge を飛ばす・`git branch -D` で消すという影響はコードを読んだだけ。案: runner が書く行を要約から落とし、部分一致の `--grep` をやめて最後の段落の trailer の完全一致で確かめ、テストを足す。公開を止めるかの判断は人に委ねる。
- 公開の前に直す A-2: `formatProductCommitBody` と `formatCommitSummary` は行を落としてから 100 文字で折り返すため、空白を含まない 96 文字の後に `Refs: prj-0001:PJR-ZZZZ` や `Register-Event: close` を続けると、折り返しの後にその行ができる（再現済み）。別の項目の `(run N)`・`register log`・`index history` の対応がずれ、統合の commit が記帳とみなされる。案: 折り返した後にも同じ除外をかけ、テストを足す。
- A-1・A-2 の直しは、PJR-D0KX の公開の前に行う項目として起票が要る。後でよい A-3〜A-8 と変更履歴の指摘 7 件は個票の対応結果にあり、直すかは人が決める。
- cli の worktree の `tmp/pjr-y2x5/`（再現用の `vitest.config.ts`・`audit.repro.test.ts`・`log.repro.test.ts`）が残っている。`rm` が許可されず消せなかった。cli の `.gitignore` の `/tmp/` に当たり、commit・型検査・lint・テストの対象には入らない。worktree の片付けの前に消してほしい。
- 再現用の vitest は 25 件。`audit.repro.test.ts` の 21 件のうち 20 件は通しの実行で通り、残る 1 件（`(run N)` と `fixup` の組み合わせ）は期待値を直した後にその 1 件だけを流して通った。`log.repro.test.ts` の 4 件は通った。期待値を直した後の全件の通しの流し直しはしていない。
- 作業内容の表の行 2（直してテストを足す）は、完了条件が「コードと文書は直さない」のため `open` のままにし、理由をメモに書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い（実行すると Missing script で終わる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Y2X5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-Y2X5` | `cli`      | `develop`          | `exec/prj-0001-PJR-Y2X5` | unchanged | not applicable | not applicable (no changes) | 2026-12-27T07:07:21.600Z |
| `prj-0001:PJR-Y2X5` | `vscode`   | `develop`          | `exec/prj-0001-PJR-Y2X5` | unchanged | not applicable | not applicable (no changes) | 2026-12-27T07:07:21.600Z |

<!-- markdownlint-enable MD013 -->
