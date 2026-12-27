---
specdojo:
  id: prj-0001:xer-pjr-n12p-20261227t064216z-846313cf
  type: exec-result
  task_id: PJR-N12P
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N12P/20261227T064216Z-846313cf/plan.md
  started_at: "2026-12-27T06:42:25.394Z"
  completed_at: "2026-12-27T07:08:05.003Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 0.22.0 の監査を完了した。公開を止める問題は見つからなかった。公開の前に直す指摘が 2 件（F1・F2）、後でよい指摘が 4 件（F3〜F6）、変更履歴の直しが 3 件ある。再開の指示に従い、オーケストレーターが残りの差分を読んで問題が無いと確かめたことを個票の「読んだ範囲」に書き、作業内容の表と残課題を合わせた。コードと変更履歴は直していない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- F1（公開の前に直す、再現済み）: `linearIntegrationCommit` は `Integrated-Exec-Commit:` を部分一致で探し、`formatCommitSummary` はこの行を除かない。別の項目の先端の SHA が最終メッセージか待ちの理由に入ると、未統合の branch が統合済みとみなされて消える。直し方の案: 最後の段落の最後の行だけを完全一致で読む、`Register-Event:` を持つ commit を候補にしない、本文の整形でこの行を除く、`Refs:` と branch の項目の一致を確かめる。
- F2（公開の前に直す、再現済み）: `runPreMergeCommitHook` は作業ツリーを統合前のままにするため、staged のファイルを作業ツリーから読む hook が新しいファイルで失敗する。直し方の案: 実行できる `pre-merge-commit` hook があるときは従来の merge commit の形にする。直さない場合は、変更履歴と `exec-worktree-guide` の説明を直す。
- 変更履歴の直し（公開の前）: F2 の hook の説明、0.22.0 で統合した run の再開と `exec worktree prune` は 0.22.0 で行う注意、`commit.gpgSign` を使う環境で統合の commit に署名が付かない注意（F6 を直さない場合）。読む順の改善の案は個票に書いた。
- 後でよい指摘: F3 退避の直後に落ちて `--resume-from executor` で再開すると対応結果の片方が消える（再現済み）、F4 折り返しで `Refs:` と `Register-Event:` の行ができる（再現済み）、F5 hook の実行中に統合先が進むと統合が止まる（再現済み、流し直せば通る）、F6 統合の commit に署名が付かない（読んだだけ）。
- 起票は agent ではできないため、F1・F2・変更履歴の直しの項目を、PJR-D0KX の公開の前に起票する。F3〜F6 は 0.22.0 の後の項目でよい。
- 読んだ範囲: executor は `git diff 44c67173..HEAD` を流せなかったため、ソースと公開版 0.21.0 との比較で読んだ。残りのファイルは、オーケストレーターが 2026-12-27 に `git diff 44c67173..develop` の一覧を 2 つの監査の読んだファイルと突き合わせ、差分を読んで問題が無いことを確かめた（再開の指示による。executor は調べ直していない）。
- 個票の作業内容の No.2「直してテストを足す」は、完了条件「コードと文書は直さない」のため、理由を書いて `open` のままにした。
- 再現のテストが `cli` の worktree の `tmp/n12p/` に残っている。F1〜F5 の直しに使った後で消す。`cli` の `dist/`、一時ディレクトリの `n12p-` で始まるリポジトリ、project の worktree の `tmp/n12p-edit.py`（未実行の編集用スクリプト。削除が許可されなかった）も残っている。いずれも commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-N12P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-N12P` | `cli`      | `develop`          | `exec/prj-0001-PJR-N12P` | unchanged | not applicable | not applicable (no changes) | 2026-12-27T07:08:42.601Z |
| `prj-0001:PJR-N12P` | `vscode`   | `develop`          | `exec/prj-0001-PJR-N12P` | unchanged | not applicable | not applicable (no changes) | 2026-12-27T07:08:42.601Z |

<!-- markdownlint-enable MD013 -->
