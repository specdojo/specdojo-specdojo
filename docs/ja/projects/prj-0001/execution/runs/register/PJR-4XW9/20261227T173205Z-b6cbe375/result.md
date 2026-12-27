---
specdojo:
  id: prj-0001:xer-pjr-4xw9-20261227t173205z-b6cbe375
  type: exec-result
  task_id: PJR-4XW9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4XW9/20261227T173205Z-b6cbe375/plan.md
  started_at: "2026-12-27T17:32:19.559Z"
  completed_at: "2026-12-27T18:02:04.243Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- agent の終了の後、git を流す前に `.git` とその指す先（`gitdir`・`commondir`・`config.worktree`）をファイルだけで読んで起動の前と比べ、違えば `agent-git-state-write`（`fields=git-dir`）で止めるようにした。止めた作業ツリーでは同じプロセスの git を拒み、再開など後のコマンドは `findExecWorktree` の検証で `worktree-git-pointer:` として止まる。プロダクトの作業ツリーにも効く。足したテスト 8 件は通った（S-08 の再現を含む）。claude の `.git` への書き込みと `.env`（S-09）の調べた結果、CHANGELOG に書く事項は個票の対応結果に書いた。全件のテスト・typecheck・lint は流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:src/exec/evidence.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/result-reporter-body.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/trial-core.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/exec/worktree.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:src/shared/git-pointer.ts`: 追加
- `cli:tests/src/exec/agent-git-pointer.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: 区分は Security（無ければ Fixed）。文案: agent が作業ツリーの `.git` を別の置き場へ向け直すと、その後に runner が流す Git が置き場の設定（`core.fsmonitor` など）のコマンドを実行する問題を直した。agent の終了の後、Git を流す前に `.git` とその指す先を起動の前と比べ、違えば `agent-git-state-write`（`fields=git-dir`）で止める。止めた後の記録と、再開・commit・merge・cleanup でも、その作業ツリーで Git を流さない（`worktree-git-pointer:`）。プロダクトの作業ツリーにも効く。
- 保護された設定の変更は、本項目の直しには要らない。
- claude の配布の設定（`.specdojo/claude/settings.edit.json`）の確かめ: Write の道具で `.git` という名前のファイルを作ると `sensitive file` として拒まれた（provider 自身の動きで、設定の `deny` に `.git` の行は無い）。一方、許可済みの `git log -1 --format=format:&lt;文字&gt; --output=&lt;dir&gt;/.git` では書けた。claude の executor は `--output` の経路で作業ツリーの `.git` を書き換えられるため、runner の側の確かめが要る。`--output` の経路そのもの（PJR-W3MW の S-02・S-03）は本項目では塞いでいない。他の provider は試していない。
- `.env`（S-09）はコードを読んで調べた。実行では確かめていない。`loadEnv`・`loadConfig` が渡された置き場の `.env` を、名前の制限なく `specdojo` のプロセスの環境変数へ足す（既にある変数は上書きしない）。task の作業ツリーを置き場に起動する `specdojo`（commit の hook の `register build`・`catalog validate`、親の検証の npm script、runner が作業ツリーを置き場に `loadConfig` を呼ぶ箇所）とその子プロセスに効く。`gitEnvironment()` は `GIT_CONFIG_COUNT` などを除かないため、`.env` から `core.fsmonitor` を渡せる。守る必要がある。該当する呼び出しを全件は洗っていない。
- `.env` の直し方の案（別の項目での対応を勧める）: (1) 起動前後の比較に作業ツリー直下の `.env`・`.env.*` の指紋を足し、変われば `agent-config-write` で止める。`PROTECTED_EXACT_PATHS` と provider の設定の `deny` に `.env` を足すため、保護された設定（`.specdojo/claude/settings.*.json` など配布の雛形）の変更を伴う。記録には中身を出さない。(2) `loadEnv` が取り込む名前を絞る（`NODE_OPTIONS`、`GIT_` と `npm_config_` で始まる名前、`PATH`、`LD_PRELOAD` を除くか、`SPECDOJO_` で始まる名前だけにする）。(3) runner が task の作業ツリーを置き場に設定を読むときは `.env` を読まない。
- `_ASSUMPTION_:` `config.worktree` は完了条件の文言に無いが、比較に入れた。`git config --local` に出ず、作業ツリーごとの設定として `core.fsmonitor` を書ける同じ種類の穴のためである。中身は記録に出さない。不要なら `cli:src/shared/git-pointer.ts` の `worktreeConfig` を外す。
- 残課題: in-place の実行は、止めた run の中では git を流さないが、別のプロセスで再開するときの確かめは無い（主の作業ツリーの `.git` の正しい形を記録なしでは決められない）。
- 残課題: git を拒む仕組みは `gitResult`・`gitResultAsync`・`gitProbe` と、証跡・保護対象の検査の直接の起動に入れた。移行の道具や `validate-records` などの直接の起動は通らない。止めた後の経路でそれらが作業ツリーを場所に流れないことは、全件は追っていない。
- 似た穴（推測、未確認。起票を勧める）: agent が共有の `.git/config` に `core.fsmonitor` を書き、同時に保護対象のファイルも変えると、local config の比較より先に、保護対象の検査の記録が `git status` と `git diff HEAD` を流す。直し方の案は、local config の比較を先にするか、記録の git に `-c core.fsmonitor=false` などを付けること。
- `worktree-git-pointer:` で止まった作業ツリーは `exec worktree cleanup` でも片付かない。ディレクトリを消して主の作業ツリーで `git worktree prune` を流す（運用ガイドに書いた）。
- 確かめ用のファイルが project の作業ツリーに残っている（`tmp/pjr-4xw9-probe/` の `.git` と `note.txt`）。`rm` が拒まれて消せなかった。`tmp/` は commit の対象外で、`.git` の中身は Git の指す先として無効な文字である。
- 英語版ガイド 2 件の `translated_from.source_hash` を、直した後の日本語版の sha256 に合わせた。直す前に英語版が最新だったことは、手元では確かめていない（cli の作業ツリーで git を流せなかったため）。
- 足した再開時の検証（`findExecWorktree`）が既存の統合テストに影響しないことは、親の検証（`cli:test-integration`・`cli:test-unit`・`cli:typecheck`）で確かめる。手元では足したテストのファイルだけを流した。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4XW9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4XW9` | `cli`      | `feature/next-0230` | `feature/guard-worktree-git-pointer` | merged    | not applicable | `d31a90d998a5e05f6cba78e53620af1be80511e3` | 2026-12-27T18:02:44.836Z |
| `prj-0001:PJR-4XW9` | `vscode`   | `develop`           | `feature/guard-worktree-git-pointer` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T18:02:44.836Z |

<!-- markdownlint-enable MD013 -->
