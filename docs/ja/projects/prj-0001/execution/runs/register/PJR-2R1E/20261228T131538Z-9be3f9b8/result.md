---
specdojo:
  id: prj-0001:xer-pjr-2r1e-20261228t131538z-9be3f9b8
  type: exec-result
  task_id: PJR-2R1E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2R1E/20261228T131538Z-9be3f9b8/plan.md
  started_at: "2026-12-28T13:16:53.284Z"
  completed_at: "2026-12-28T16:58:39.239Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- グローバルの Git 設定を agent の終わりの直後に比べ、変わっていれば global-config で止めて同じプロセスではどのリポジトリでも Git を流さないようにした。共有の設定の変化では同じリポジトリの全作業ツリーで Git を拒む。テスト・日英のガイド・個票を更新し、変更したテスト 2 ファイル（66 件）が通ることを確かめた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/shared/git-pointer.ts`: 変更
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 変更
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 変更

## 3. 申し送り

- 別のプロセス（並行の run・登録簿の記帳・人の操作）は止まらない。並行の run は、設定が自分の agent の走っている間に変わっていれば自分の agent の終わりに止まるが、agent を待たない処理（親検証・commit・統合）の途中と、設定が変わった後に起動した run では気づかない。止める仕組みは実装していない。案 A（印のファイルを全プロセスの Git の入口で読む）は誤検知 1 回で全 run と記帳が止まる。案 B（各 run が自分の commit と統合の直前に比べ直す。1 リポジトリあたり約 160 ms）を推奨する。採否は別の項目で決める。詳細は個票の対応結果。
- 比較にかかる時間（この task の project・cli・vscode の 3 worktree、5 回、ms、中央値/最小/最大）: 保護対象の設定の取得（直接の依存の中身を含む）342/338/899、Git の状態の取得 1270/932/1905、先に行う確かめ 489/267/505、保護対象の設定の比較 367/315/430、Git の状態の比較 1815/1433/2390、前後の合計 4348/3882/5114。今回増えたのは `git config --global` の 1 回（3 リポジトリで 45/26/49）。
- CHANGELOG に書く事項: (Fixed・セキュリティ) agent がグローバルの Git 設定に `core.attributesFile` と `filter.&lt;name&gt;.clean` などを書き、同じ試行で保護対象のファイルも変えると、止めた理由を記録する `git status`・`git diff` がそのコマンドを起動していた。グローバルの設定を agent の終わりの後、ほかの Git を流す前に比べ、変わっていれば `global-config` で止める。(Changed) グローバルの設定が変わったときは同じプロセスはどのリポジトリでも Git を流さず、保護対象の差分と Git を使う記録は残らない。共有の設定（`local-config`・`info`）が変わったときは、そのリポジトリの主の作業ツリーとほかの worktree でも Git を流さない。(注意) 止まるのは見つけたプロセスだけなので、設定を確かめて戻すまで、ほかの run と登録簿のコマンドも含めて Git を流さない。`CHANGELOG.md` 自体は変えていない。
- 未確認: Git を直接起動する箇所（`src/migrations/`・`src/git/git.ts` など）は拒む仕組みを通らない。止めた後の記録のうち evidence と result の差分が拒む範囲を見ることは確かめたが、直接起動の箇所すべてが止めた後の経路から届かないことまでは追っていない。
- 残課題: 変更した 2 ファイル以外の結合テストは、今も利用者のグローバルの設定を読む（書きはしない）。テスト共通の準備（`tests/setup/git-environment.ts`）で `GIT_CONFIG_GLOBAL` を一時のファイルへ向ける案は範囲の外として残した。
- project の `tmp/pjr-2r1e/` に計測用の使い捨てファイル（`trial.ts`・`timing.integration.test.ts`・`vitest.integration.config.ts`・`timing.txt`・`gitconfig`・`probe.txt`）が残っている。executor の権限では削除できなかった。`tmp/` は commit の対象外。
- 前回の試行の `trial.ts` は `npx tsx` が権限で拒まれて流せなかった。計測は `npm run test:integration --prefix &lt;cli&gt; -- --root &lt;project&gt;/tmp/pjr-2r1e` の形で流した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い（npm error Missing script）。個票には Markdown リンクを書かず wikilink だけを使った）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2R1E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2R1E` | `cli`      | `hotfix/0.22.4`    | `feature/global-git-config-early-check` | merged    | not applicable | `001f2e01a828facf14f4f8dfa5cdec596bd1b97f` | 2026-12-28T16:59:24.740Z |
| `prj-0001:PJR-2R1E` | `vscode`   | `develop`          | `feature/global-git-config-early-check` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T16:59:24.740Z |

<!-- markdownlint-enable MD013 -->
