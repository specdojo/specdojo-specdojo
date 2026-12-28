---
specdojo:
  id: prj-0001:pjr-2yg1-tests-isolate-from-real-project
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T16:45:14Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T18:03:28Z"
  conclusion: テストが、起動した側の環境変数とグローバルの Git 設定を引き継がないようにし、本物のプロジェクトへ書かないことを確かめる検査を足した。0.23.0 に入る。
  derived_from:
    - PJR-YH30
    - PJR-2R1E
---

# PJR-2YG1 統合テストが、実行した人の本物のプロジェクトの .git に触れないようにする

## 1. 概要

PJR-YH30 の実行中に、本物の .git/specdojo/register-changes/prj-0001.json を更新しようとした警告が 2 回出た。どのテストが触れるかを調べ、使い捨ての場所だけを使うようにする

## 2. 入力

- PJR-YH30 の「残ること」と、PJR-2R1E の「残課題」（テストが利用者のグローバルの Git の設定を読む）
- この環境は `GIT_CONFIG_GLOBAL` が本物の設定を指す。試しでは必ず一時のファイルへ向ける

## 3. 完了条件

- 本物のプロジェクトの `.git/specdojo/` に触れるテストと、触れる理由が分かっている
- テストの共通の準備で、使い捨ての場所と一時のグローバルの設定だけを使うようにしてある。環境変数（`SPECDOJO_PROJECT` などの引き継ぎ）も確かめてある
- 触れようとしたら落ちることを確かめる検査がある
- 製品の不具合が原因なら、製品を直してある
- 対応結果に「CHANGELOG に書く事項」がある（無ければ「なし」）。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                   |
| --- | ------------------------------ | ---- | ---- | -------------------------------------- |
| 1   | 触れているテストと理由を調べる | QA   | done | コードから 18 ファイルを特定した       |
| 2   | 隔離を直し、検査を足す         | QA   | done | 準備を外すと検査が落ちることも確かめた |

## 5. 対応結果

### 5.1. 触れる理由

`orchestrator attach` は、利用者のプロジェクトの既読のカーソル（`.git/specdojo/register-changes/<project-id>.json`）の場所を `SPECDOJO_REGISTER_CHANGES_CURSOR` で渡す。オーケストレーターから起動したテストがこれを引き継ぐと、使い捨てのリポジトリでの `register ... --commit` が、自分の記帳を既読にするとき（`ackCommittedRegisterEvents`）に利用者のカーソルへ書く。書けないときだけ警告が出るため、書ける環境では警告なしに書き込まれる。製品は渡された場所に書く設計どおりに動いており、製品の直しは要らない。

### 5.2. 触れるテスト

この経路を通るテストは、`cli:tests/src/` の次の 18 ファイルである。

- `register/`: `batch`・`changes`・`commit`・`cross-project`・`external-project`・`multi-developer`・`register-branch`・`review-response`・`same-project-id-across-repos`・`sync-branches`・`sync-lock-batch`・`sync-worktree-root`（いずれも `.integration.test.ts`）
- `coordinator/`: `collect`・`grant`・`move`・`plan`（同上）
- `exec/register-sync-commit-count.integration.test.ts`
- `init/init-first-run.integration.test.ts`

PJR-YH30 が繰り返し流した 6 本のうち、この経路を通るのは `sync-lock-batch` と `sync-worktree-root` の 2 本で、どちらも標準エラー出力を抑えずに記帳する箇所がある。

_ASSUMPTION_: 2 回の警告はこの 2 本から出た。PJR-YH30 の記録には警告の全文とテストの名前が無く、1 対 1 の対応は確かめられない。ほかの統合テストも流しているため、出どころが別でも、上の 18 ファイルのどれかであり、同じ直しで防げる。

### 5.3. 直し

- `cli:tests/setup/git-environment.ts`: `SPECDOJO_` で始まる変数を、残すものだけを挙げてほかはすべて除く形にした。以前は除くものを挙げていたため、カーソルのほかに `SPECDOJO_GIT_LOCK_TOKENS`・`SPECDOJO_EXEC_RUN_LOCK_TOKEN`・`SPECDOJO_ORCHESTRATOR_CONFIG_ROOT`・`SPECDOJO_OWNER`・`SPECDOJO_ACTOR`・`SPECDOJO_ROUTINE_EXEC` なども漏れえた。残すのは、テストの動かし方の指定 3 つと、Windows の Git Bash の場所（`SPECDOJO_GIT_BASH`）だけである。
- 同じファイルで、Git のグローバルの設定を空の一時ファイルへ向け、システムの設定を読まないようにした。PJR-2R1E の残課題もこれで解ける。一時ファイルは、Vitest の中では `afterAll`、Vitest の外（`--import`）では `exit` で片付ける。Vitest は worker を SIGTERM で止めるため、`exit` だけでは残る。
- `cli:tests/src/exec/plans-generated-kata.test.ts`: テストの置き場に `.git` を置いた。目印が無く、一時ディレクトリの親にほかのプロセスが目印を置いた間だけ参照の基準がずれていた（PJR-YH30 が `register-plan-escape` で直したのと同じ形）。

### 5.4. 検査

`cli:tests/repo/real-project-isolation.integration.test.ts` を足した。使い捨ての「本物役」のリポジトリのカーソルとグローバルの設定の場所を渡して子の Vitest を起動し、記帳と `git config --global` を行う。

- 共通の準備を通すと、本物役のファイルは変わらない。
- 共通の準備を外すと、同じ操作がカーソルとグローバルの設定の両方に書く（検査が空振りしていないことの対照）。
- unit・integration・docs・agent の Vitest の設定が、共通の準備を読んでいる。
- `SPECDOJO_` で始まる変数は、後から増えたものも含めて引き継がない。共通の準備が作る一時の設定も残らない。

4 件とも通った。共通の準備からカーソルの除去だけを一時的に外すと、1 番目と 4 番目が落ちた（元に戻してある）。片付けを `exit` だけにすると、4 番目が落ちた。前の回の親の検証で落ちた `test-environment.integration.test.ts` と `plans-generated-kata.test.ts` も、期待を変えずに通った。全件のテストと lint は親の検証で確かめる。

残ること: `plans.test.ts` など、目印の無い一時ディレクトリで plan を作って読み戻すテストがほかにもあり、同じ揺れが起きうる。この項目の範囲（`.git` への書き込みの隔離）の外のため、直していない。

### 5.5. CHANGELOG に書く事項

なし（テストの隔離のみ）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2r1e-global-git-config-early-check|PJR-2R1E]]: グローバル Git 設定の隔離に関する残課題
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]: 登録簿の変化の通知とカーソルの設計
