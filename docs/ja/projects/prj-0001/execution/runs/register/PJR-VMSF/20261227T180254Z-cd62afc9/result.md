---
specdojo:
  id: prj-0001:xer-pjr-vmsf-20261227t180254z-cd62afc9
  type: exec-result
  task_id: PJR-VMSF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VMSF/20261227T180254Z-cd62afc9/plan.md
  started_at: "2026-12-27T18:03:26.578Z"
  completed_at: "2026-12-27T18:22:47.890Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- agent の環境の specdojo git が、作業ツリーの外のファイルを読める指定を Git の起動前に拒むようにした。実物の Git で調べて監査に無い抜け道も塞ぎ、テストと日英のコマンドリファレンスと個票を更新した。変更ファイル: cli:src/git/git.ts、cli:src/git/agent-read-scope.ts、cli:tests/src/git/git.test.ts、cli:tests/src/git/agent-read-scope.integration.test.ts、cli:tests/src/git/agent-file-survey.integration.test.ts（新規）、cli:docs/ja/specdojo/references/command-reference-orchestrator.md、cli:docs/en/specdojo/references/command-reference-orchestrator.md、個票。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/git/agent-read-scope.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:tests/src/git/agent-read-scope.integration.test.ts`: 変更
- `cli:tests/src/git/git.test.ts`: 変更
- `cli:tests/src/git/agent-file-survey.integration.test.ts`: 追加

## 3. 申し送り

- ファイルを取るオプションは、作業ツリーの中を指していても一律に拒む。中から外を指すシンボリックリンクで外の中身が読めたため。`blame --ignore-revs-file=.git-blame-ignore-revs` なども通らなくなる。代わりの読み方はコマンドリファレンスに書いた。
- 監査に無かった抜け道も塞いだ: `--no-index` の無い `diff &lt;外のパス&gt; &lt;パス&gt;`、`blame` の `--ignore-revs-file` と `-S`、`ls-files --exclude-per-directory`、`rev-parse --resolve-git-dir`、`/` を含む `help` の名前。調査の結果は個票の対応結果にある。
- 残課題: 素の `git` にはこの判定が効かない（PJR-W3MW の S-02 の範囲）。`-C` を付けない呼び出しで、打った場所のリポジトリが宣言したものかは、今までどおり調べない。
- `grep -e -foo` のように、値やパスが拒むオプションと同じ形のときも拒む。パターンは `[-]foo`、パスは `./-foo` と書けば読める。
- 調査に使った `cli:tmp/vmsf/` が task の worktree に残っている。agent の環境では削除に承認が要るため消せなかった。`tmp/` は commit の対象外。
- 保護された設定の変更は要らない。CHANGELOG の区分（修正）と文案は、個票の「CHANGELOG に書く事項」にある。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VMSF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VMSF` | `cli`      | `feature/next-0230` | `feature/agent-git-read-outside-files` | merged    | not applicable | `5aa1f9e038258260566e97d78ba6f021457a6540` | 2026-12-27T18:23:22.306Z |
| `prj-0001:PJR-VMSF` | `vscode`   | `develop`           | `feature/agent-git-read-outside-files` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T18:23:22.306Z |

<!-- markdownlint-enable MD013 -->
