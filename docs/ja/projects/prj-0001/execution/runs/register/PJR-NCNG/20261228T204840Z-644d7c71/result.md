---
specdojo:
  id: prj-0001:xer-pjr-ncng-20261228t204840z-644d7c71
  type: exec-result
  task_id: PJR-NCNG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NCNG/20261228T204840Z-644d7c71/plan.md
  started_at: "2026-12-28T20:48:53.810Z"
  completed_at: "2026-12-28T21:05:24.446Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- PJR-NCNG: 508f3394..5ce9263b の差分を読み、指摘 1・2・3・5・6 の直しと変更履歴を確かめて個票に書いた。読んだ範囲では公開を止める指摘は無く、次の版でよい指摘が 4 件（A〜D）と記録が 1 件（E）。再現の試しは、作業ツリーの外（/tmp）への書き込みが権限で拒まれたため 1 つも流せておらず、判定はすべてコードとテストを読んだ結果である。cli と vscode に変更は無い。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 再現の試しは未実行。使い捨ての場所（/tmp）への書き込みがこの実行の権限で拒まれ、個票の入力が試しを作業ツリーの外に限っているため、作業ツリーの中でも試していない。個票の判定はすべて差分・周りのコード・テストを読んだ結果である。
- 次の行動: 公開の前に、作業ツリーの外に書ける環境で、止まった後に書かれたコマンドが動かないことと、`.git` と設定を同時に変えた場合を 1 度流す。足されたテスト（`agent-config-block-record`・`register-config-block-record`・`git-pointer-refusals`・`agent-env-and-shared-config`）が同じ場面を扱うため、親の検証の `cli:test-integration` と `cli:test-unit` が通れば代わりになる。
- 指摘 A（次の版でよい。該当する Windows の利用者がいるなら 0.22.4 に入れる）: `cli:src/exec/agent-git-state.ts` の `globalConfigFiles` は、Windows で `HOME` が無いとき `os.homedir()`（`USERPROFILE`）を使う。Git for Windows は `HOMEDRIVE` と `HOMEPATH` の指すフォルダがあればそちらを先に使うため、ホームが別のドライブにあるとグローバルの設定の変化を見逃す。0.22.3 は `git config --global --list` で Git 自身にファイルを選ばせていたので、この環境に限ると見逃すようになる。Git for Windows の動きは知識によるもので、実機では未確認。
- 指摘 B（次の版でよい）: `cli:src/register/event-merge.ts` の `rebuildRegisterTicketFromEvents` は、統合先の個票にその欄が無いと何もしない。統合先で知らない欄（0.23.0 の `read_only`）を消した記帳があり、個票が競合すると、作業側の個票の古い値が残る。記帳は残るので戻せる。0.23.0 の移行の注意に書くとよい。
- 指摘 C（次の版でよい）: `cli:src/exec/run/refused-git.ts` の `resumeCommand` は、in-place の登録簿の run でも `exec run --register &lt;id&gt; --worktree --resume` を続け方として出す。`register-config-block-record.integration.test.ts` も in-place でこの文を期待している。流した結果は未確認。変更履歴の「標準エラーに出たコマンドを流してください」はこの分だけ合わない。
- 指摘 D（次の版でよい）: `sync` が無効な worktree の run が止まると、`cli:src/exec/run/register-state.ts` の `registerWaitSummary` は commit と `syncExecBranchAfterWait` を飛ばし、人に commit と再開を任せる。人が commit した後の `--resume` が通るかは、テストの範囲に無く、確かめられていない。
- 記録 E: `agent-config-block-record` と `register-config-block-record` の統合テストは Windows で飛ばされる。拒む状態を子へ渡す動きの Windows での確かめは `git-pointer-refusals.test.ts` だけになる。
- 読んでいない範囲: 英語のガイドと日本語の運用ガイドの差分、登録簿の run 以外のテストの中身。
- 指摘 A〜D を起票するかは未決。個票の対応結果に同じ内容を書いてある。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script が無い）
- 適用外の検証: `npm run test:unit --prefix &lt;repo:cli&gt;`（cli に変更が無い。個票の入力も、cli のテスト・型検査・lint は適用外と報告するよう定めている）
- 適用外の検証: `npm run typecheck --prefix &lt;repo:cli&gt;`（cli に変更が無い）
- 適用外の検証: `npm run lint:ts --prefix &lt;repo:cli&gt;`（cli に変更が無い）
- 人の確認が必要: `作業ツリーの外の使い捨てのリポジトリで、指摘 1・2・3 の再現を流す`（/tmp への書き込みが agent の権限で拒まれ、流せなかった。作業ツリーの外に書ける環境で、止まった後に書かれた filter が動かないことと、`.git` と設定を同時に変えた場合を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NCNG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                          | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-NCNG` | `cli`      | `hotfix/0.22.4`    | `feature/release-0224-second-review` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T21:05:50.832Z |
| `prj-0001:PJR-NCNG` | `vscode`   | `develop`          | `feature/release-0224-second-review` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T21:05:50.832Z |

<!-- markdownlint-enable MD013 -->
