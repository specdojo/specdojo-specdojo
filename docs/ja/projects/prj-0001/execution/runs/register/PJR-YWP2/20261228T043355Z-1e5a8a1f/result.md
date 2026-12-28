---
specdojo:
  id: prj-0001:xer-pjr-ywp2-20261228t043355z-1e5a8a1f
  type: exec-result
  task_id: PJR-YWP2
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YWP2/20261228T043355Z-1e5a8a1f/plan.md
  started_at: "2026-12-28T04:34:12.314Z"
  completed_at: "2026-12-28T05:51:28.849Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `specdojo git integrate &lt;branch&gt;` を追加した。統合ブランチの作業ツリーで、題名を固定した `--no-ff` の merge を行う。事前確認、失敗時の復元、任意の本文、取り込んだ後の組み立て（`--build`）に対応する。push はしない。
- executor の検証では、新規の統合テスト 28 件とコマンドの形のスナップショット更新（6 件）が成功した。
- 親の検証では `cli` の `test:unit` が失敗した。出力の抜粋では、`tests/src/commands/agent-role-guard.test.ts` の 219 行目で、許可するコマンドの一覧とコマンドの一覧の差が空であることを確かめる期待が落ちており、差分に `git` が示されている。原因と対応は evidence に記録がない。
- 同じ親の検証で、`cli` の `typecheck`、`lint:ts`（エラー 0 件、警告 61 件）、`test:integration`、`test:docs`、`validate:schema`、`lint:md:changed`、`lint:mermaid`、`lint:d2` は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: コマンドリファレンス（英語版）に、`git integrate` の使い方と終了コードを足した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: コマンドリファレンス（日本語版）に、`git integrate` の使い方と終了コードを足した。
- `cli:src/commands/git.ts`: `specdojo git integrate &lt;branch&gt;` サブコマンドを足すための変更。`--repo &lt;name&gt;` でプロダクトリポジトリを選び、`--build` で取り込んだ後に組み立て直せる。
- `cli:src/git/git.ts`: `git integrate` の追加に伴う変更。変更内容の詳細は evidence にない。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンドの形のスナップショットを更新した。
- `cli:src/git/integrate.ts`: 新規。取り込みの処理を実装した。ブランチ、未コミットの変更、途中の Git の操作、動いている run を確かめてから、題名を `Merge branch '&lt;branch&gt;' into &lt;target&gt;` に固定して `--no-ff` で merge する。衝突や hook の失敗では原因を示し、始める前の状態へ戻す。
- `cli:tests/src/git/integrate.integration.test.ts`: 新規。取り込みの統合テスト 28 件で、使い捨てのリポジトリで実際に動かす確認を兼ねる。

## 3. 申し送り

- 親の検証の `test:unit`（`cli`）が失敗している。`tests/src/commands/agent-role-guard.test.ts` の失敗を確かめて解消する必要がある。全出力は `docs/ja/projects/prj-0001/execution/runs/register/PJR-YWP2/20261228T043355Z-1e5a8a1f/parent-validation-attempt-1-cli_test-unit.log` にある。
- CHANGELOG に書く事項（区分: 追加、0.23.0）: 「`specdojo git integrate &lt;branch&gt;` を足しました。手元の作業ブランチを、決まった題名の merge commit で統合ブランチへ取り込みます。始める前に作業ツリーとブランチ、動いている run を確かめ、衝突や hook の失敗で止まったときは始める前の状態に戻します。`--repo &lt;name&gt;` でプロダクトリポジトリを選び、`--build` で取り込んだ後に組み立て直せます。push はしません（PJR-YWP2）。」
- 名前は案のとおり `git integrate` にした。統合先は設定の統合ブランチだけとし、`hotfix/&lt;版&gt;` などへの取り込みは今までどおり `specdojo git -- merge` で行う。`--build` は `repos[].setup.build` のある `--repo` だけで使える。
- 使い捨てのリポジトリで CLI を子プロセスとして起動した。hook の失敗では終了コード 1 で始める前の状態に戻り、hook を外した再実行では終了コード 0 で取り込めた。出力は個票の対応結果に書いた。
- ほかの run への影響は、agent の worktree で runner と同じ Git の状態の比較関数を使って確かめた。成功時も衝突時も差は出ず、`git fetch . &lt;元&gt;:&lt;先&gt;` では `branches` の差が出た。実際の agent を動かした run との並行は試していない。
- オーケストレーターの定義と skill `specdojo-exec-in-session` は `specdojo git -- merge` の手順のまま残した。保護された設定のため、`git integrate` への置き換えは人の判断で行う。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

取り込みは統合ブランチの作業ツリーで `git merge --no-ff` を行う方式にした。`git fetch` や `git branch -f` で作業ツリーの外からブランチを進める方法は、ほかの run の agent の状態の検査がブランチの変化を agent の操作とみなして run を止めるため、採らなかった。事前確認は runner と同じロックの下で行う。
