---
specdojo:
  id: prj-0001:xer-pjr-c17r-20261227t145719z-c29e7112
  type: exec-result
  task_id: PJR-C17R
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C17R/20261227T145719Z-c29e7112/plan.md
  started_at: "2026-12-27T14:57:36.972Z"
  completed_at: "2026-12-27T15:10:08.062Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- agent の環境の `specdojo git` が、`--` の後ろも含めてすべての引数を調べ、`--output` と pager の起動の指定（省略形・つなげた短いオプションを含む）を `-C` の有無によらず拒むようにした。実際の Git を起動するテストで、ファイルが作られずスクリプトも起動しないことを確かめた。調査で見つけた `blame -- &lt;file&gt; --output=&lt;file&gt;` と `grep -5O&lt;command&gt;` の抜け道も塞いだ。変更ファイル: `cli:src/git/git.ts`、`cli:tests/src/git/git.test.ts`、`cli:tests/src/git/agent-read-scope.integration.test.ts`、`cli:tests/src/git/agent-output-survey.integration.test.ts`（新規）、`cli:docs/ja/specdojo/references/command-reference-orchestrator.md`、`cli:docs/en/specdojo/references/command-reference-orchestrator.md`、個票。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:tests/src/git/agent-read-scope.integration.test.ts`: 変更
- `cli:tests/src/git/git.test.ts`: 変更
- `cli:tests/src/git/agent-output-survey.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: 修正）: executor・reporter の環境の `specdojo git` で、`--` をオプションの値にした書き方（`grep -e -- --open-files-in-pager=&lt;command&gt;`、`diff --no-index -S -- --output=&lt;file&gt;` など）、`blame -- &lt;file&gt; --output=&lt;file&gt;`、数字とつなげた `grep -5O&lt;command&gt;` が、ファイルへの出力と外部のコマンドの起動の禁止をすり抜けていたのを直しました。これらの指定は `--` の後ろでも拒みます。`-` で始まるパスは `./` を付けて書いてください。人とオーケストレーターの環境の動きは変わりません（PJR-C17R）。
- 調査の結果: Git 2.53.0 で、`-S`・`-G`・`-O`・`-I`・`-L`・`-e`・`-f`・`--author` など多くのオプションが `--` を値に取り、`grep`・`diff --no-index`・`range-diff`・`shortlog`・`blame`・`annotate`・`log -L`・`show -L` で後ろの指定が効いた。コマンドごとの一覧は個票の対応結果にある。直した後の判定は、効いた書き方をすべて拒んだ。
- 動きの違い: `diff HEAD -- --output=x` のように、パスやパターンが禁止のオプションと同じ形のときも拒む（`./--output=x` と書けば読める）。`grep -eTODO` は `-e` の値なので、新しく通すようにした。
- Git の設定に書かれた外部のコマンド（外部 diff・textconv・pager など）の起動は、今までどおり止めない。保護された設定の変更は要らない。
- 調査用の `tmp/c17r/probe.mjs` が project の worktree に残っている。削除に承認が要るため消せなかった。`tmp/` は commit の対象外で、スクリプトは一度も動かしていない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C17R` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C17R` | `cli`      | `hotfix/0.22.1`    | `feature/agent-git-option-separator-bypass` | merged    | not applicable | `1db875b67d5347ae6ee83a5dfdb28c1fe4a1f989` | 2026-12-27T15:10:40.794Z |
| `prj-0001:PJR-C17R` | `vscode`   | `develop`          | `feature/agent-git-option-separator-bypass` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T15:10:40.794Z |

<!-- markdownlint-enable MD013 -->
