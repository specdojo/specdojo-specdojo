---
specdojo:
  id: prj-0001:xer-pjr-wnf1-20261229t013940z-8085ac96
  type: exec-result
  task_id: PJR-WNF1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WNF1/20261229T013940Z-8085ac96/plan.md
  started_at: "2026-12-29T01:40:05.192Z"
  completed_at: "2026-12-29T02:15:08.053Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 各 run が commit と統合の直前に、`.git`・global の設定・共有の設定・`.git/info/attributes` を、最初の agent の起動の前に読んだ値と比べ直すようにした。変わっていれば commit も統合もせず、`agent-git-state-write` で止まり、Git を流さない。止める変化と止めない変化を決め、統合テスト 7 件とガイド（日英、翻訳元のハッシュを含む）に入れた。増える時間は 1 リポジトリ 1 回で約 25 ms、3 リポジトリの run 1 件で約 290 ms。個票に対応結果と「CHANGELOG に書く事項」を書いた。型の検査・lint・全件のテストは流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/protection-handoff.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/schedule-integrate.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:tests/src/exec/git-config-recheck.integration.test.ts`: 追加

## 3. 申し送り

- 比べる相手は「run のプロセスが、その作業ツリーで最初の agent を起動する前に読んだ値」とした。`cli:docs/ja/product/040-system-design/sysd-execution-security.md` の「仕様・要件との照合と案」の案は「その run が最後に取った状態」だが、それでは親検証の間の変化を reporter の読み取りが取り込み、`G-13` の目的を満たせない。案は決定ではないと同書にあるため `nfr-sec-005` に合う方を採った。案に戻すかは判断が要る。
- 仕様と要件の文書に、今回の実装で古くなる記述があるが変えていない: `sf-execution-guard.md` の `V-10`・`Q-01`、`sysd-execution-security.md` の `G-13` の行（未実装である）と「残る弱点」、`nfr-security-safety.md` の `nfr-sec-005`（今は満たせていない）と例外 `nfr-sec-ex-002`。例外を閉じる判断は owner（`PO`）のもの。
- CHANGELOG に書く事項（`CHANGELOG.md` は変えていない）。Added（セキュリティ）: 各 run が commit と統合の直前に Git の設定を最初の agent の起動の前と比べ直し、変化があれば `agent-git-state-write` で止まる。移行の注意: run の間に global の設定や共有の設定（`user.name`・`user.email`・branch の upstream を除く）を自分で変えると、その run は commit または統合の前で止まる。設定を戻さずに、標準エラーに出たコマンドで再開する。Fixed: in-place の登録簿の run が `register wait` を記録できなかったときの案内を、worktree の再開から in-place の流し直しへ直した。
- 増える時間（3 つの worktree で 7 回、ms、中央値 / 最小 / 最大）: 比べ直し 1 回・1 リポジトリ 25 / 22 / 28、1 回・3 リポジトリ 70 / 63 / 79、3 リポジトリの登録簿の run 1 件の合計（12 回分）286 / 252 / 299、agent を起動せずに再開した run の最初の読み取り 240 / 219 / 251。
- 残る抜け: hook・branch・tag・stash は比べ直さない。`user.name`・`user.email` と branch の upstream は止めないため、並行する run の agent が共有の設定に書くと、この run の commit がその名前で作られる。job の commit、`exec trial`、grade、手で流す `exec worktree commit`・`exec worktree merge`、`exec queue`・routine・watch、登録簿の記帳は比べない。
- 止まったときに result の申し送りへ残す処理は、記録の関数（`recordGitConfigRecheckBlock`）までをテストで確かめた。登録簿・schedule・in-place の run の流れからの呼び出しは、通しでは流していない。
- 関係する統合テスト 8 ファイルを新しいテストと併せて流し、193 件中 191 件が通った。落ちた 2 件（`agent-env-and-shared-config.integration.test.ts` の project の選び方のテスト）は、`cli` の外から `--root` で流したために `src/specdojo.ts` を見つけられなかったもので、今回の変更が原因ではない。親の検証の結果を正とする。
- 直す前のコードへ戻しての確かめはしていない。仕込んだ filter が守りの外の `git status` で動くことを、同じテストの対照にした。
- 作業用のファイルを消すコマンドが権限で止まり、`cli` の `tmp/wnf1/`（計測用の vitest の設定とテスト、結果）と project の `tmp/wnf1-measure.mts` が残っている。どちらも commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WNF1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WNF1` | `cli`      | `feature/next-0230` | `feature/recheck-git-config-before-commit` | merged    | not applicable | `ddc201b2fb21195672d414d0c955bd3a6105f727` | 2026-12-29T02:15:37.480Z |
| `prj-0001:PJR-WNF1` | `vscode`   | `develop`           | `feature/recheck-git-config-before-commit` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T02:15:37.480Z |

<!-- markdownlint-enable MD013 -->
