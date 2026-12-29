---
specdojo:
  id: prj-0001:pjr-wnf1-recheck-git-config-before-commit
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T00:09:01Z"
  due_on: "2027-01-12"
  completed_at: "2026-12-29T02:17:31Z"
  conclusion: commit と統合の直前に Git の設定を比べ直し、変わっていれば Git を流さずに止まるようにした。0.23.0 に入る。要件・仕様・設計の『未実装』の記述と例外 nfr-sec-ex-002 の扱いは、設計の照合の決定と合わせて直す。
  derived_from:
    - PJR-K34B
    - PJR-2R1E
---

# PJR-WNF1 各 run が commit と統合の直前に、Git の設定を比べ直す

## 1. 概要

並行する別の run や agent が書いた設定を、その run の Git が使う前に見つける

## 2. 入力

- PJR-2R1E の対応結果の案 B。0.22.4 で、設定の変化を見つけた後に Git を流さない直しが入っている（PJR-VFCR・PJR-0YV8）

## 3. 完了条件

- 各 run が commit の直前と統合の直前に、起動前の設定と比べ、変わっていれば Git を流さずに止まる
- 並行する run の普通の操作と、利用者の普通の設定の変更で、どう振る舞うかが決まっていて、テストとガイド（日英）にある
- 増える時間を測り、対応結果に書いてある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                           |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------------------------------------------ |
| 1   | 比べ直しを入れ、テストと説明を足す | DEV  | done | 新しい統合テスト 7 件と、関係する統合テスト 8 ファイルを流した。全件は親の検証 |

## 5. 対応結果

### 5.1. 実施内容

- 各 run は、commit と統合の直前に、`.git`・global の設定・共有の設定・`.git/info/attributes` を比べ直す。比べる相手は、その run のプロセスが、その作業ツリーで最初の agent を起動する前に読んだ値である。変わっていれば commit も統合もせず、agent の終了の直後に見つけたときと同じ範囲で Git を流さない
- 比べ直す時点は、commit の段の最初の Git の前、リポジトリごとの commit の前、統合の段の最初の Git の前、リポジトリごとの統合の前（統合のロックを取った後）。in-place の登録簿の run は `--register-commit` の commit の前、worktree で流す job は統合の前
- 止めたときの表示は、仕様（`cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md` の `G-13`）に合わせた。機構名は `agent-git-state-write`、標準エラーに `fields=` と、どちらの前か（`found before the commit`・`found before the integration`）を 1 行で出す。result の申し送りには、変わった欄を、agent の終了の時と同じ形で残す（値は残さない）
- in-place の登録簿の run が commit の失敗で `register wait` を記録できなかったときの続け方の案内を、worktree の再開ではなく in-place の流し直しのコマンドにした
- 変更ファイル（`cli`）: `src/exec/agent-git-state.ts`、`src/exec/protection-handoff.ts`、`src/exec/repo-integration.ts`、`src/exec/worktree-ops-commit.ts`、`src/exec/worktree-ops-merge.ts`、`src/exec/run/register-core.ts`、`src/exec/run/register-finalize.ts`、`src/exec/run/schedule-integrate.ts`、`src/exec/run/schedule-task.ts`、`tests/src/exec/git-config-recheck.integration.test.ts`（新規）、`docs/ja/specdojo/guides/exec-config-guide.md`、`docs/ja/specdojo/guides/exec-operation-guide.md`、`docs/en/specdojo/guides/exec-config-guide.md`、`docs/en/specdojo/guides/exec-operation-guide.md`

### 5.2. 決めた振る舞い

止める変化と止めない変化は、agent の終了の直後の確かめ（`git-dir`・`global-config`・`local-config`・`info`）と同じにした。テストとガイド（日英）に同じ表がある。

| run の間の変化                                                                                                      | 振る舞い                                                       |
| ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 並行する run の普通の操作（worktree と branch の作成・削除、追跡 branch の設定、remote の追加）、`gh`・VS Code の値 | 止めない                                                       |
| 利用者による共有の設定の `user.name`・`user.email`、branch の upstream の変更                                       | 止めない。commit は変わった後の値で行う                        |
| 利用者による global の設定の変更、共有の設定のほかのキーと `.git/info/attributes` の変更                            | 止める。agent が書いた設定と見分けられない                     |
| 止まった後、利用者が自分の変更だと確かめた場合                                                                      | 設定を戻さずに再開する。再開したプロセスは、その時の値と比べる |

- _ASSUMPTION_: 比べる相手は「プロセスが最初に読んだ値」とした。設計（`cli:docs/ja/product/040-system-design/sysd-execution-security.md` の「仕様・要件との照合と案」）の案は「その run が最後に取った状態」だが、それでは親検証の間の変化を、後から起動する reporter の読み取りが取り込み、`G-13` の目的（親検証・commit・統合の途中の変化に気づく）を満たせない。案は決定ではないと同書にあるため、要件 `nfr-sec-005`（起動前と比べる）に合う方を採った。再開した run が再開の時に読み直す点は、案と同じである
- 比べ直しが見ないもの: hook・branch・tag・stash、commit や統合の Git が動いている間の変化、job の commit、`exec trial`、grade の実行、手で流す `exec worktree commit`・`exec worktree merge`

### 5.3. 増える時間

この task の 3 つの worktree（project・cli・vscode）で 7 回測った（global の設定は空の一時のファイル）。単位は ms、中央値 / 最小 / 最大。

| 処理                                                              | 時間            |
| ----------------------------------------------------------------- | --------------- |
| 比べ直し 1 回、1 リポジトリ                                       | 25 / 22 / 28    |
| 比べ直し 1 回、3 リポジトリ                                       | 70 / 63 / 79    |
| 3 リポジトリを使う登録簿の run 1 件の合計（12 回分）              | 286 / 252 / 299 |
| agent を起動せずに再開した run の、最初の読み取り（3 リポジトリ） | 240 / 219 / 251 |

[[prj-0001:pjr-2r1e-global-git-config-early-check|PJR-2R1E]] の見積もり（1 リポジトリあたり約 160 ms）より短い。ほかの作業と並行していない時の値である。

### 5.4. 確かめたこと

- 使い捨てのリポジトリと、テスト用の global の設定のファイルだけを使った。実際の global の設定には触れていない
- global の設定と共有の設定のどちらでも、agent の終了の後に仕込んだ filter が、commit の前・統合の前で動かないことを確かめた。守りの外の Git では動くことも、同じテストで対照として確かめた
- 止めない変化（上の表の 1・2 行目）の後に、commit と統合が通ることを確かめた
- 直す前のコードへ戻しての確かめはしていない。比べ直しが無ければ `git add` が filter を起動することは、対照の `git status` で代えた
- executor の手元では、新しい統合テスト 7 件と、関係する統合テスト 8 ファイル（191 件）が通った。全件のテスト・型の検査・lint は親の検証で確かめる

### 5.5. CHANGELOG に書く事項

- Added（セキュリティ）: 各 run が、commit と統合の直前に、Git の設定（`.git`・global の設定・共有の設定・`.git/info/attributes`）を、最初の agent の起動の前と比べ直す。並行する run の agent などが書いた設定を、hook や filter が動く前に見つけ、`agent-git-state-write` で止まる。止まった後の扱いは、agent の終了の時に見つけた場合と同じ
- 移行の注意: run の間に global の設定や、共有の設定（`user.name`・`user.email`・branch の upstream を除く）を自分で変えると、その run は commit または統合の前で止まる。設定を戻さずに、標準エラーに出たコマンドで再開する
- Fixed: in-place の登録簿の run が、設定の変化で `register wait` を記録できなかったときに、worktree の再開のコマンドを案内していた。in-place の流し直しのコマンドを案内する

### 5.6. 残課題

- 仕様と要件の文書に、今回の実装で古くなる記述がある。`sf-execution-guard.md` の `V-10`・`Q-01`、`sysd-execution-security.md` の `G-13` の行（「未実装である」）と「残る弱点」、`nfr-security-safety.md` の `nfr-sec-005`（「今は満たせていない」）と例外 `nfr-sec-ex-002`。例外を閉じる判断は owner（`PO`）のものなので、変えていない
- hook は比べ直さない。並行する run の agent が共有の hook を書き換えると、この run の commit で動く。agent の終了の時の比較（`hooks`）は、書いた run だけを止める
- `user.name`・`user.email` は止めない。並行する run の agent が共有の設定に書くと、この run の commit がその名前で作られる
- `exec queue`・routine・watch など run を順に起動する側と、登録簿の記帳のコマンドは、今までどおり比べない

## 6. 関連ドキュメント

- [[prj-0001:pjr-2r1e-global-git-config-early-check|PJR-2R1E]]（派生元。案 B）
- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria|PJR-K34B]]（派生元）
- [[prj-0001:pjr-vfcr-git-config-guard-remaining-gaps|PJR-VFCR]]（止まった後に Git を流さない仕組み）
- [[specdojo:exec-config-guide|exec設定ガイド]]（比べ直しの時点と、止める変化・止めない変化）
- [[specdojo:exec-operation-guide|exec運用ガイド]]（commit・統合の直前で止まった後の続け方）
