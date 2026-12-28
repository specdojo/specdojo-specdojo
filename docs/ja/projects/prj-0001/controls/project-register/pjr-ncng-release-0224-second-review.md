---
specdojo:
  id: prj-0001:pjr-ncng-release-0224-second-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2026-12-28T20:47:29Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T21:06:57Z"
  conclusion: 0.22.4 の直しの再確認で、公開を止める指摘は無かった。次の版でよい指摘 4 件は 0.23.0 で直す。
  derived_from:
    - PJR-H6XH
    - PJR-VFCR
    - PJR-KQAA
---

# PJR-NCNG 0.22.4 の守りの抜けの直しを、もう一度別の目で確かめる

## 1. 概要

PJR-VFCR と PJR-KQAA の差分だけを読み、直しの漏れと、誤って止まる・記録を失う筋道が無いかを調べる。直さず、結果だけを書く

## 2. 入力

- 対象は `cli` のパッチ 0.22.4 の作業ブランチで、commit 508f3394 から 5ce9263b までの差分。前の確かめ（PJR-H6XH）の指摘 1・2・3・5・6 の直し
- 調べるだけの項目。`cli` のファイルは変えない。試しは作業ツリーの外の使い捨ての場所で行い、本物のグローバルの Git 設定に触れない
- `cli` のテスト・型検査・lint は、変更が無いため適用外と報告する
- 特に見る点: 止まった後に Git を流す経路の漏れ、環境変数で引き継いだ状態が残って正常な run まで止まること、設定の読み取りの失敗、Windows の経路

## 3. 完了条件

- 5 つの指摘それぞれについて、直しが狙いどおりか、誤って止まる・見逃す・値を失う筋道が無いかを、場所と再現の筋道つきで書いてある
- 変更履歴の文が、実際の動きと合っているかを確かめてある
- 指摘ごとに、公開を止めるか・次の版でよいかと、その理由がある。指摘が無ければ、確かめた範囲を書いてある
- `cli` に変更が無い

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                                        |
| --- | ------------------------------ | ---- | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 差分を読んで確かめ、結果を書く | QA   | done | 差分 46 ファイルを読んで確かめた。公開を止める指摘は無く、次の版でよい指摘が 4 件。再現の試しは流せていない |

## 5. 対応結果

### 5.1. 結論

**コードと新しいテストを読んだ範囲では、公開を止める指摘は無い。** ただし、再現の試しは 1 つも流せていない。使い捨ての場所（`/tmp`）への書き込みが、この実行の権限で拒まれたためである。個票の入力は試しの場所を作業ツリーの外に限っているので、作業ツリーの中では試していない。以下の判定はすべて、差分・周りのコード・テストの中身を読んだ結果で、動かして確かめたものではない。

| No  | 対象      | 指摘                                                                                     | 判断                 | 確かめ方           |
| --- | --------- | ---------------------------------------------------------------------------------------- | -------------------- | ------------------ |
| A   | 指摘 3    | Windows で `HOME` が無く、ホームのドライブが別にあると、グローバルの設定の変化を見逃す   | 次の版でよい         | コードを読んだ     |
| B   | 指摘 5    | 統合先で知らない欄を消した記帳は、個票に入らず、古い値が残る                             | 次の版でよい         | コードを読んだ     |
| C   | 指摘 1    | in-place の登録簿の run でも、続け方に `--worktree --resume` を出す                      | 次の版でよい         | テストの式を読んだ |
| D   | 指摘 1    | `sync` が無効な worktree の run で、人が記録を commit した後の再開が、テストの範囲に無い | 次の版でよい         | テストの式を読んだ |
| E   | 指摘 1〜3 | 新しい統合テスト 2 本は Windows で飛ばされる                                             | 指摘ではない（記録） | テストの式を読んだ |

### 5.2. 指摘 1: 止まった後の子のプロセスの Git

直しは狙いどおりと読める。

- `src/shared/git-pointer.ts` は、拒む状態を `SPECDOJO_REFUSED_GIT` に書き、子は起動の時に読む。子を起動する箇所（`mode-shared.ts` の `spawnSelf`、`queue-command.ts`、`job.ts`）は `process.env` か `gitEnvironment()` の写しを渡すため、値は子へ届く。
- `src` で Git を直接起動する 38 箇所を全部見た。run と、run が起動する子（`exec block`・`exec complete`・`exec release`・`register` の遷移・`index build`・`exec refresh`）から届く箇所には、拒む確かめが入っている。`agent-protected-config.ts` の `git ls-files` は、手前の `gitIgnoredPaths` が拒まれて届かない。
- 確かめの無い箇所は `docs/doc-history.ts`・`trace/stale.ts`・`trace/touched.ts`・`notice/notice.ts`・`git/guarded-push.ts`・`orchestrator/attach-fetch.ts`・`migrations/` で、どれも人が別に流すコマンドである。run の子からは届かない。`shared/git-bash.ts` の `git --exec-path` はリポジトリの設定を読まない。
- 誤って止まる筋道: 値は run のプロセスと子にしか無く、親やシェルへは戻らない。`detached` で起動する子に、止まった後で起動されて Git を流すものは無い。設定を戻した後の新しい run が、古い値で止まる筋道は見つからなかった。
- 値が壊れているときは、どこでも Git を拒む。人が `SPECDOJO_REFUSED_GIT` に何かを設定していると全部止まるが、理由に変数の名前が出る。ガイドも手で設定しないと書いている。

指摘 C:

- 場所: `src/exec/run/refused-git.ts` の `resumeCommand`。`register wait` には、run の形によらず `exec run --register <id> --worktree --resume` を返す。
- 筋道: `sync` が有効な project で `exec run --register <id> --in-place` を流し、agent がグローバルの設定を変える。`register-config-block-record.integration.test.ts` は、in-place でもこの文が出ることを期待している。再開する worktree は無い。
- 次の版でよい理由: 記録は失わず、1 行目の `register wait` は正しい。2 行目を流した結果は確かめていない。

指摘 D:

- 場所: `src/exec/run/register-state.ts` の `registerWaitSummary`。Git を拒んでいると、遷移を root のファイルに書いた後、commit と `syncExecBranchAfterWait` を飛ばし、「`git status` で確かめて commit し、再開する」と出す。
- 筋道: `sync` が無効な project で worktree の run が止まる。人が root で記録を commit し、`--resume` を流す。ふだんは runner が決まったパスだけを commit し、exec の枝へ同期する。人の commit はその形にならない。
- テストは、個票が `waiting` で commit されていないことまでを見て終わる。再開が通るかは確かめられていない。
- 次の版でよい理由: 記録はファイルに残り、失われない。再開で止まっても、手で直せる。

### 5.3. 指摘 2: `.git` と設定を同時に変えたとき

直しは狙いどおりと読める。

- `agentGitPointerChanged` は、`.git` が変わっていても、グローバルと共有の設定を続けて比べ、見つけた欄を全部出す。`.git` かグローバルの設定が変わった後は、`gitResultInSnapshotRepository` が、agent の前に記録した Git ディレクトリを `GIT_DIR` で指し、グローバルの設定を読まずに流す。渡すコマンドは `config --list`・`for-each-ref`・`rev-parse` だけで、設定のコマンドを起動しない。
- 誤って止まる筋道: agent の前は作業ツリーから、後は記録した Git ディレクトリから読むため、同じ設定で出力が変わると誤って止まる。読むファイルと `includeIf` の条件（`gitdir`・`onbranch`）は同じになる。`.git` だけを変えた場面は、`agent-env-and-shared-config.integration.test.ts` に「reports only .git when no config changed with it」の名前である（中身は読んでいない）。
- agent がリポジトリごと消したときは、`git-dir` だけを出して設定を比べない。設定が残っていないためで、意図どおりである。

### 5.4. 指摘 3: `~/.gitconfig` があるときの XDG 側

Windows 以外では狙いどおりと読める。`globalConfigFiles` は、`GIT_CONFIG_GLOBAL`（空なら読まない）、`$XDG_CONFIG_HOME/git/config`、`~/.gitconfig` を、Git と同じ決め方で選ぶ。無いファイルは空と同じに扱うため、前後とも無いときに止まらない。

指摘 A:

- 場所: `src/exec/agent-git-state.ts` の `globalConfigFiles`。Windows で `HOME` が無いとき、`os.homedir()`（`USERPROFILE`）を使う。Git for Windows は、`HOMEDRIVE` と `HOMEPATH` の指すフォルダがあれば、そちらを先に使う。
- 筋道: ホームが別のドライブにある Windows（組織のネットワークのホームなど）で、`HOME` を設定しないシェルから run を流す。agent が `H:\.gitconfig` に filter を書いても、比べるのは `C:\Users\<name>\.gitconfig` で、前後とも無いため変化が出ない。
- 0.22.3 は `git config --global --list` を使い、Git 自身がファイルを選んでいた。この環境に限ると、0.22.3 で見つけていた変化を見逃すようになる。
- 次の版でよい理由: Windows で、`HOME` が無く、ホームのドライブが `USERPROFILE` と違うときだけ起きる。Git for Windows の動きは知識によるもので、実機では確かめていない。その環境の利用者がいるなら、0.22.4 に入れるほうがよい。
- 直しの方向: `HOME` が無いときは、Git と同じ順で決めるか、ファイルの場所を Git に聞く。

### 5.5. 指摘 5: 個票の競合と知らない欄

狙いどおりと読める。`rebuildRegisterTicketFromEvents` は、統合先だけの記帳が最後に変えた知らない欄を、統合先の個票（`:2:`）にある値で入れる。作業側の記帳のほうが後なら、作業側の値を残す。0.23.0 の作業ブランチでは、欄の名前 `read_only` が記帳と個票で同じなので、名前で引ける。

指摘 B:

- 場所: `src/register/event-merge.ts`。統合先の個票にその欄が無いと、何もしない。
- 筋道: 0.23.0 で `read_only` を付けた項目を、作業の枝が持っている。統合先で `read_only` を外す（個票から欄が消え、記帳は `to: "-"`）。0.22.4 で統合して個票が競合すると、作業側の個票の `read_only: true` が残る。
- 次の版でよい理由: 0.23.0 の欄を使い、0.22.4 で統合し、個票が競合し、欄を消していたときだけ起きる。記帳は残るので戻せる。0.23.0 の移行の注意に書くとよい。

### 5.6. 指摘 6: 枝の名前と同じパス

狙いどおりと読める。`isOnlyGitRefName` は、project と宣言したリポジトリのどれかに同じ名前のパスがあれば、枝を見る前にパスとして残す。Git を拒んでいる間は `listGitRefNames` が枝を返さないため、名前はパスとして残り、範囲は広い側に倒れる。誤って範囲から落ちる筋道は見つからなかった。

### 5.7. 変更履歴と実際の動き

| 変更履歴の文                                                                   | 判定         | 理由                                                                                      |
| ------------------------------------------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------- |
| Git を止めるのは「変化を見つけた run と、その run が起動する子のプロセスだけ」 | 合う         | 親には戻らない。`exec queue`・routine・watch が続くことは、ガイドに書いてある             |
| `sync` が有効なときは記録されず、`doing`・`in-progress` のまま残る             | 合う         | 登録簿の run のテストの期待と同じ                                                         |
| 「標準エラーに出たコマンドを流してください」                                   | 一部合わない | 指摘 C。`sync` が無効なときの「ファイルに書いたが commit していない」は、ガイドにだけある |
| 止まった後は「次の agent・検証・新しいタスクも始めません」                     | 合う         | `runWithRetry`・`invokeParentValidation`・`refusesNewWork` で止める                       |
| job を worktree で流すときは「親も確かめ、変化があれば出力を commit しません」 | 合う         | `job.ts` が子の終わりの後に比べ、commit の前に止まる                                      |
| `.git` が同時に変わったときと、XDG 側の変化も「見つけます」                    | ほぼ合う     | 指摘 A の環境だけ外れる                                                                   |
| 知らない欄は「追記や統合をしても値は残します」                                 | 合う         | 記帳についての文として正しい。個票は指摘 B の場合に古い値が残る                           |
| 枝の名前は「どちらにも同じ名前のファイルやフォルダが無いときに限って除きます」 | 合う         | 指摘 6 の直しのとおり                                                                     |

### 5.8. 確かめた範囲と残り

- 読んだもの: 508f3394 から 5ce9263b までの `src` と `CHANGELOG.md` の差分の全部、Git を直接起動する全箇所、子を起動する箇所、日本語の設定ガイドの該当の節。テストは、足された場面の名前と、登録簿の run のテストの中身を読んだ。
- 読んでいないもの: 英語のガイドと日本語の運用ガイドの差分、登録簿の run 以外のテストの中身。
- 流していないもの: 再現の試しと、`cli` のテスト・型検査・lint。`cli` に変更は無い。本物のグローバルの Git の設定には触れていない。
- 指摘 E: `agent-config-block-record` と `register-config-block-record` の統合テストは、Windows で飛ばされる。拒む状態を子へ渡す動きの Windows での確かめは、`git-pointer-refusals.test.ts` だけになる。
- 次の行動: 公開の前に、作業ツリーの外に書ける環境で、止まった後に書かれたコマンドが動かないことと、`.git` と設定を同時に変えた場合を 1 度流す。足されたテストが同じ場面を見ているため、親の検証が通れば代わりになる。指摘 A〜D を起票するかを決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-h6xh-release-0224-independent-review]]: 前の確かめ。指摘 1・2・3・5・6 の出どころ
- [[prj-0001:pjr-vfcr-git-config-guard-remaining-gaps]]: 指摘 1〜3 の直し。指摘 A・C・D・E の対象
- [[prj-0001:pjr-kqaa-unknown-field-merge-and-ref-path-gaps]]: 指摘 5・6 の直し。指摘 B の対象
- [[prj-0001:pjr-93nt-release-0224]]: 0.22.4 の公開。この結果を受けて公開の可否を決める
