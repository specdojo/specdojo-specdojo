---
specdojo:
  id: prj-0001:xer-pjr-2r1e-20261228t131538z-9be3f9b8
  type: exec-result
  task_id: PJR-2R1E
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2R1E/20261228T131538Z-9be3f9b8/plan.md
  started_at: "2026-12-28T13:16:53.284Z"
  completed_at: "2026-12-28T16:35:54.105Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:test-integration (timed out after 601s (stage: test:integration)), cli:test-unit (timed out after 600s (stage: test:unit))"
---

# Edit Result

## 1. 実施内容

- グローバルの Git 設定を、agent の終了後、`.git` の指す先の確認の次に比べるようにした。変わっていれば `global-config` で止め、同じプロセスはその後どのリポジトリでも Git を流さない。VS Code の再接続で変わる `credential.helper` の値は、従来どおり変化と数えない。
- 共有の設定（local config と `info/attributes`）が変わったときに Git を拒む範囲を、見つけた作業ツリーだけから、同じ共有ディレクトリを使う全作業ツリーへ広げた。
- 拒むのは見つけたプロセスだけで、並行の run やほかのコマンドは止まらない。
- executor は変更したテスト 2 ファイル（66 件）の通過と、変更した 10 ファイルの Prettier の書式を確認した。
- 親検証では `cli` の `npm run test:integration`（601 秒）と `npm run test:unit`（600 秒）が時間切れで failed になった。どちらも関連テストに絞った実行である。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 英語版の exec 設定ガイドを、グローバルの設定と共有の設定の確認と、Git を拒む範囲の変更に合わせて更新した。
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 英語版の exec 運用ガイドを、`global-config` などで止まった後の扱いに合わせて更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 日本語版の exec 設定ガイドで、確認の順と Git を拒む範囲の説明を更新した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 日本語版の exec 運用ガイドで、`global-config` で止まった後の手順を更新した。
- `cli:src/exec/agent-git-state.ts`: グローバルの設定の比較を、保護対象の差分の記録やほかの Git の実行より前に行うようにした。変化があれば `global-config` で止める。
- `cli:src/exec/messages/en.ts`: 英語の止めた理由の文言を更新し、設定を確かめて戻すまで Git を流さないことを伝えるようにした。
- `cli:src/exec/messages/ja.ts`: 日本語の止めた理由の文言を更新し、設定を確かめて戻すまで Git を流さないことを伝えるようにした。
- `cli:src/shared/git-pointer.ts`: Git を拒む範囲を広げた。グローバルの設定が変われば全リポジトリで拒み、共有の設定が変われば同じ共有ディレクトリを使う全作業ツリーで拒む。
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 今回の変更に合わせてテストを更新した。`GIT_CONFIG_GLOBAL` は一時のファイルへ向け、利用者のグローバルの設定を読み書きしない。
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 今回の変更に合わせてテストを更新した。`GIT_CONFIG_GLOBAL` は一時のファイルへ向け、利用者のグローバルの設定を読み書きしない。

## 3. 申し送り

- 親検証の `test:integration` と `test:unit` は時間切れで終わっており、全件の通過は確認できていない。出力は run ディレクトリの `parent-validation-attempt-1-cli_test-integration.log` と `parent-validation-attempt-1-cli_test-unit.log` にある。
- 別のプロセス（並行の run・登録簿の記帳・人の操作）は止まらない。並行の run は、設定が自分の agent の走っている間に変わっていれば自分の agent の終わりに止まるが、agent を待たない処理（親検証・commit・統合）の途中と、設定が変わった後に起動した run では気づかない。止める仕組みは実装していない。案 A（印のファイルを全プロセスの Git の入口で読む）は誤検知 1 回で全 run と記帳が止まる。案 B（各 run が自分の commit と統合の直前に比べ直す。1 リポジトリあたり約 160 ms）を推奨する。採否は別の項目で決める。詳細は個票の対応結果。
- 比較にかかる時間（この task の project・cli・vscode の 3 worktree、5 回、ms、中央値/最小/最大）: 保護対象の設定の取得（直接の依存の中身を含む）342/338/899、Git の状態の取得 1270/932/1905、先に行う確かめ 489/267/505、保護対象の設定の比較 367/315/430、Git の状態の比較 1815/1433/2390、前後の合計 4348/3882/5114。今回増えたのは `git config --global` の 1 回（3 リポジトリで 45/26/49）。
- CHANGELOG に書く事項: (Fixed・セキュリティ) agent がグローバルの Git 設定に `core.attributesFile` と `filter.&lt;name&gt;.clean` などを書き、同じ試行で保護対象のファイルも変えると、止めた理由を記録する `git status`・`git diff` がそのコマンドを起動していた。グローバルの設定を agent の終わりの後、ほかの Git を流す前に比べ、変わっていれば `global-config` で止める。(Changed) グローバルの設定が変わったときは同じプロセスはどのリポジトリでも Git を流さず、保護対象の差分と Git を使う記録は残らない。共有の設定（`local-config`・`info`）が変わったときは、そのリポジトリの主の作業ツリーとほかの worktree でも Git を流さない。(注意) 止まるのは見つけたプロセスだけなので、設定を確かめて戻すまで、ほかの run と登録簿のコマンドも含めて Git を流さない。`CHANGELOG.md` 自体は変えていない。
- 未確認: Git を直接起動する箇所（`src/migrations/`・`src/git/git.ts` など）は拒む仕組みを通らない。止めた後の記録のうち evidence と result の差分が拒む範囲を見ることは確かめたが、直接起動の箇所すべてが止めた後の経路から届かないことまでは追っていない。
- 残課題: 変更した 2 ファイル以外の結合テストは、今も利用者のグローバルの設定を読む（書きはしない）。テスト共通の準備（`tests/setup/git-environment.ts`）で `GIT_CONFIG_GLOBAL` を一時のファイルへ向ける案は範囲の外として残した。
- project の `tmp/pjr-2r1e/` に計測用の使い捨てファイル（`trial.ts`・`timing.integration.test.ts`・`vitest.integration.config.ts`・`timing.txt`・`gitconfig`・`probe.txt`）が残っている。executor の権限では削除できなかった。`tmp/` は commit の対象外。
- 前回の試行の `trial.ts` は `npx tsx` が権限で拒まれて流せなかった。計測は `npm run test:integration --prefix &lt;cli&gt; -- --root &lt;project&gt;/tmp/pjr-2r1e` の形で流した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い（npm error Missing script）。個票には Markdown リンクを書かず wikilink だけを使った）

## 4. 進め方

グローバルの設定が指すコマンドを起動しない `git config --global --includes --list` だけで、agent の終了直後に設定の変化を確かめる順にした。全プロセスを止める印のファイルは、人が設定を変えただけで全体が止まる害が大きいため入れず、ガイドと止めた理由の文言で対処の手順を示した。
