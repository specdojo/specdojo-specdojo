---
specdojo:
  id: prj-0001:pjr-n12p-audit-0220-changes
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
  registered_at: "2026-12-27T06:29:00Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T07:10:18Z"
  conclusion: 統合と取り込みの変更に、公開を止める問題は無かった。公開の前に直す指摘 2 件と後でよい指摘 4 件を PJR-SQKP で直す
---

# PJR-N12P 0.22.0 の公開の前に、12/27 のコードの変更を監査する

## 1. 概要

0.22.0 の公開の前に、まだ監査していない 2026-12-27 のコードの変更を、書いた agent と別の agent が読み、公開を止める問題が無いかを確かめる。

## 2. 入力

- PJR-D0KX の完了条件の 1 つ。それより前の変更は PJR-CMAN で監査済み

## 3. 完了条件

- 対象は、cli の `develop` にある 2026-12-27 の変更（PJR-EN3C・PJR-VDET・PJR-9212・PJR-VKB5・PJR-TWKF・PJR-797D・PJR-CRMQ・PJR-5VSS・PJR-68P7）。`git diff 44c67173..HEAD` を読む。個票と result の説明でなく、コードと実際の動きを根拠にする。
- 次を重点に調べる。(1) 1 件の commit での統合（`src/exec/worktree-ops-merge.ts`）で、変更が失われる・統合先を壊す・途中で落ちた後に再開できない場合。並行する統合、hook の拒否、記帳の競合、統合先が進んだ場合を含む。(2) 統合済みの判定（`Integrated-Exec-Commit:`）の誤りで、未統合の worktree や branch を消す場合。commit の本文に同じ行を agent が書けるかを含む。(3) 取り込みの見送りで、古い個票で実行する場合。(4) executor が書く題名と本文が、`Refs:` などの行の偽装や、commit の書式の破壊に使える場合。(5) `push-range` と許可の設定で、確認なしに送信できる場合。(6) 0.21.0 で始めた run を 0.22.0 で再開する場合。
- 指摘ごとに、重さ（公開を止める・公開の前に直す・後でよい）、場所、起きる条件、再現の手順か根拠、直し方の案を書く。再現は一時のリポジトリだけで行い、できなかったものは「読んだだけ」と書く。指摘が無い観点も、何を見たかを書く。
- 変更履歴の `[Unreleased]` の節を、0.21.0 から上げる利用者の目で読み、実際の動きと合わない説明・抜けている移行の注意・読む順の悪さを挙げる。
- コードと文書は直さない。結果は対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                                                  |
| --- | ------------------------------------ | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 今のコードと、公開版 0.21.0 との差分を読んだ。`git diff 44c67173..develop` の残りのファイルは、オーケストレーターが読んだ（対応結果の「読んだ範囲」） |
| 2   | 直してテストを足す                   | DEV  | done | 完了条件どおり、この項目では直していない。直しは PJR-SQKP で行う                                                                                      |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 一時のリポジトリで 6 つの場合を再現し、対応結果にまとめた                                                                                             |

## 5. 対応結果

### 5.1. 結論

公開を止める問題は見つからなかった。公開の前に直す指摘が 2 件、後でよい指摘が 4 件ある。変更履歴には、公開の前に直す説明が 3 件ある。

| No  | 重さ           | 指摘                                                                           | 根拠       |
| --- | -------------- | ------------------------------------------------------------------------------ | ---------- |
| F1  | 公開の前に直す | agent の文にある `Integrated-Exec-Commit:` で、未統合の branch が消える        | 再現した   |
| F2  | 公開の前に直す | `pre-merge-commit` hook が、統合する前の作業ツリーを見る                       | 再現した   |
| F3  | 後でよい       | 退避の直後に落ちて executor から再開すると、対応結果の片方が消える             | 再現した   |
| F4  | 後でよい       | 長い行の折り返しで、除いたはずの `Refs:` と `Register-Event:` の行ができる     | 再現した   |
| F5  | 後でよい       | hook の実行中に統合先が進むと、統合が止まって `waiting` になる（失う物は無い） | 再現した   |
| F6  | 後でよい       | `commit.gpgSign` を使う環境でも、統合の commit に署名が付かない                | 読んだだけ |

F1 を「公開を止める」にしなかった理由: 起きるには、ほかの項目の未統合の先端の SHA を、agent がこの行の形で書く必要がある。消えた commit は、偽の行に残る SHA から、Git が掃除するまでは `git branch <name> <sha>` で戻せる。ただし、直しは小さく、失うのは未統合の成果なので、公開の前に直すことを勧める。

### 5.2. 読んだ範囲

- executor は、agent の権限では `cli` の worktree で Git を実行できないため、`git diff 44c67173..HEAD` を流していない。
- オーケストレーターは 2026-12-27 に、`git diff 44c67173..develop` の一覧を 2 つの監査の「読んだファイル」と突き合わせた。どちらにも無いファイル（`evidence.ts`・`pipeline-state.ts`・`agent-pipeline.ts`・`ref-snapshot.ts`・`register.ts`・`specdojo-config.ts`・`publish.mjs`・workflow など）の差分を自分で読み、問題が無いことを確かめた。この確認は再開の指示で伝えられたもので、executor は調べ直していない。
- executor は、今の `cli` のソースを直接読んだ。さらに `cli` を build し、公開版 0.21.0 の `dist` と `templates` に対する差分を `git diff --no-index` で出した。0.21.0 からの差分は 44c67173 からの変更を含むため、変わったファイルの一覧を `src` と `templates` の読み漏らしの確認に使った。44c67173 より前の変更（PJR-CMAN で監査済み）との境目は、コメントの項目 ID で推定した。項目 ID の無いコードの変更は、この方法では見分けられない可能性があり、上の突き合わせで補った。
- 全文か、該当の関数を通して読んだもの: 統合（`worktree-ops-merge.ts`・`worktree-ops-lifecycle.ts`・`post-integration.ts`・`run/register-finalize.ts`・`run/register-state.ts`・`run/register-sync.ts`・`run/register-resume.ts`）、取り込み（`shared/register-merge.ts`・`run/sync-intake.ts`・`run/register-worktree.ts`）、commit の文（`register/commit-message.ts`・`repo-trace.ts`・`product-commit-subject.ts`・`product-commit-language.ts`・`register-product-message.ts`）、送信（`git/guarded-push.ts` と 4 つの権限の雛形）、`register/log.ts`・`external-project.ts`・`transition-commands.ts`・`ticket-response.ts`・`docs/doc-history.ts`。
- 文書は、executor が `exec-worktree-guide` の「自動実行の merge」、`git-branching-standard` の「マイナーとパッチのリリースのブランチ」、skill `specdojo-commit-message` を日本語版だけ読んだ。ほかの文書、英語版との一致、`tests` と `tools` の変更は、executor は通しでは見ていない。

### 5.3. 指摘

#### 5.3.1. F1 agent の文で未統合の branch が消える

- 重さ: 公開の前に直す。
- 場所: `src/exec/worktree-ops-merge.ts` の `linearIntegrationCommit`、`src/register/commit-message.ts` の `formatCommitSummary` と `trailerLine`。
- 起きる条件: 項目 B が未統合（統合に失敗して `waiting` など）のときに、項目 A の executor の最終メッセージか、待ちの理由に `Integrated-Exec-Commit: <B の先端の SHA>` が入る。悪意のある指示のほか、B を調べた agent がこの形で引用した場合も当たる。
- 原因: 判定は `git log --grep` の部分一致で、行の先頭も、その commit が B の統合かどうかも見ない。本文の整形は `Refs:` と `Register-Event:` を除くが、この行を除かない。
- 再現:
  1. 一時のリポジトリで A と B の worktree を作り、それぞれに成果を commit した。
  2. A の `summary` に上の行を入れ、`registerProjectMergeMessage` の文で統合した。
  3. `isExecBranchMergedIntoCurrent(B)` が true になり、`removeWorktree(B, deleteBranch)` が通った。B の branch は無くなり、B のファイルは統合先に無い。
  4. 別の場合として、待ちの commit の `Reason:` の行の途中に書いただけでも、`pruneOrphanedExecBranches` が B の branch を消した。
- 影響する操作（コードを読んで判断）: `exec run --register --resume`（統合済みとみなし、撤去だけを行う）、`exec worktree prune`、`exec worktree remove`、schedule のタスクの統合済みの判定。0.21.0 は祖先かどうかだけで判定し、`git branch -d` で消すため、この問題は無い。
- 直し方の案:
  1. 判定を厳しくする。候補の commit の本文の最後の段落だけを読み、行の全体が一致し、かつ最後の `Integrated-Exec-Commit:` の行であることを求める。runner は自分の行を `Refs:` の直前に置くため、これで見分けられる。待ちの commit などを外すため、`Register-Event:` を持つ commit は候補にしない。
  2. `formatCommitSummary` で、`Integrated-Exec-Commit:` と `Folded-Exec-Commits:` の行も除く（折り返しの後に除く。F4 と同じ場所）。
  3. 消す前の備えとして、判定した commit の `Refs:` が、その branch の項目と一致することも確かめる。
  4. 上の 2 つの再現をテストに足す。

#### 5.3.2. F2 `pre-merge-commit` hook が統合する前の作業ツリーを見る

- 重さ: 公開の前に直す（コードを直さない場合も、変更履歴と文書の説明は直す）。
- 場所: `src/exec/worktree-ops-merge.ts` の `runPreMergeCommitHook`。
- 起きる条件: `pre-merge-commit` hook が、staged のファイルを作業ツリーから読む（lint・整形・テストなど）。配布する `lefthook` の雛形にこの hook は無いため、自分で足した利用者だけが当たる。
- 原因: 統合する木は一時の index にだけ入れ、作業ツリーは統合の前のままにしている。普通の `git merge` は、作業ツリーを更新した後にこの hook を流す。
- 再現: staged のファイルを `cat` する hook を置き、新しいファイルを足す成果を統合した。1 件の統合では `cat: docs/a.md: No such file or directory` で拒まれ、従来の merge では通った。今あるファイルを変えた場合は、古い中身を検査して通ると考えられる（読んだだけ）。hook が `git add` で整形を足しても、結果は捨てられる（読んだだけ）。
- 直し方の案: 実行できる `pre-merge-commit` hook があるときは、1 件の統合を使わず、従来の merge commit の形にする。もう 1 つの案は、統合する木を一時の worktree に出して hook を流す形だが、`node_modules` が無く動かない hook が出るため勧めない。

#### 5.3.3. F3 退避の直後に落ちると対応結果の片方が消える

- 重さ: 後でよい。`sync` を使う project で、退避から review への遷移までの間に runner が強制終了し、その後に `--resume-from executor` で再開した場合に限る。
- 場所: `src/exec/run/register-sync.ts` の `stageRegisterTicketResponse` と `restoreStagedRegisterTicketResponse`。
- 再現: 1 回目の対応結果を退避した後に落ちた状態を作り、executor が書き直した想定で 2 回目を退避した。
  - 個票の HEAD が変わっていない場合: 2 つの編集が衝突して止まる。その後の復元が 1 回目の内容を個票に上書きし、2 回目の対応結果が消えた。
  - 個票の HEAD が進んだ場合（着手の記帳を取り込んだ後など）: 1 回目の退避が警告なしに 2 回目で置き換わり、1 回目の対応結果が消えた。
- 直し方の案: executor から再開する前に、残っている退避を worktree の個票へ戻す。executor は前の対応結果を見て続きを書ける。衝突したときは、今の個票を上書きせず、両方を残して場所を示す。

#### 5.3.4. F4 折り返しで `Refs:` の行ができる

- 重さ: 後でよい。誤った対応付けだけで、成果は失わない。
- 場所: `src/register/commit-message.ts` の `formatCommitSummary`、`src/exec/register-product-message.ts` の `formatProductCommitBody`。
- 起きる条件: 100 文字を超える行の折り返しの位置に `Refs:` が来る。除く処理が折り返しより前にあるため、折り返しでできた行は残る。
- 再現: 99 文字の後に `Refs: prj-0001:PJR-ZZZZ` を続けた文で、両方の関数の出力に `Refs: prj-0001:PJR-ZZZZ` の行ができ、`register log` の `commitRefs` が PJR-ZZZZ と読んだ。`Register-Event:` も同じで、成果の commit が文書の履歴で記帳とみなされる。
- 直し方の案: 折り返しの後にもう一度除くか、行の先頭に来た予約語の前で折り返さない。

#### 5.3.5. F5 統合先が進むと統合が止まる

- 重さ: 後でよい。
- 場所: `src/exec/worktree-ops-merge.ts` の `prepareLinearIntegration` と、その後の `git merge --ff-only`。
- 起きる条件: 1 件の commit を作ってから fast-forward するまでの間（hook の実行を含む）に、ロックを通さない commit が統合先に入る。従来の merge は、その時点の先端に対して merge できた。
- 再現: hook の中で統合先を進めると、`fatal: Not possible to fast-forward, aborting.` で止まった。統合先・exec branch・root の plan は変わらず、もう一度流すと統合できた。
- 直し方の案: fast-forward が断られ、先端が動いていたら、新しい先端で 1 回か 2 回作り直す。

#### 5.3.6. F6 統合の commit に署名が付かない

- 重さ: 後でよい。読んだだけ。
- 場所: `src/exec/worktree-ops-merge.ts` の `git commit-tree`。
- 起きる条件: `commit.gpgSign` を有効にしている。`git commit-tree` はこの設定を読まない。従来も畳んだ 1 件に署名は無かったが、merge commit には付いた。署名を必須にした branch では、送信が断られる可能性がある。
- 直し方の案: 設定が有効なら `-S` を渡す。直すまでは変更履歴に書く。

### 5.4. 観点ごとに確かめたこと

| 観点                     | 結果                                                                                                                                                                                                                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (1) 1 件の統合           | F2・F5・F6。2 項目の並行の統合は、両方の成果が入った（再現）。成果どうしの競合では、統合先と exec branch が元のまま残り、merge の途中の状態も残らない（再現）。記帳の競合は従来の merge に戻る。統合の直後に落ちた場合は、本文の行で統合済みと分かり、撤去だけを再開する（読んだだけ） |
| (2) 統合済みの判定       | F1。作り直した直後の branch は、統合先の merge-base より後だけを探すため、統合済みとみなさない。別の branch を checkout しているときは未統合とみなし、消さない（読んだだけ）                                                                                                           |
| (3) 取り込みの見送り     | 指摘なし。項目自身・直接の `depends_on`・項目を特定できないファイルのどれかがあれば取り込み、その後に項目と依存を読み直す。再開の前は見送らない。古い個票で実行する経路は見つからなかった（読んだだけ）                                                                                |
| (4) 題名と本文           | F1・F4。題名は改行・制御文字・type の重なり・`fixup!`・登録簿の ID を除くか断る。値は `git` の引数として渡り、シェルを通らない。本文の `[skip ci]` や `Closes #N` は除かないが、本文は 0.21.0 にもある仕組みである（読んだだけ）                                                       |
| (5) `push-range` と許可  | 指摘なし。`runPushRange` は `git push` を呼ぶ関数を通らず、送信に変えるオプションも無い。4 つの雛形は `push-range` だけを許可し、`guarded-push` は聞く形のままである。agent の環境では拒む（読んだだけ。実際の agent CLI での許可の判定は試していない）                                |
| (6) 0.21.0 の run の再開 | 指摘なし。0.21.0 が merge commit で統合した run は、祖先の判定が残るため統合済みと分かる。公開済みの対応結果は差が無く、二重に入らない。題名の案が無い記録では項目の題名に戻る（読んだだけ。0.21.0 で実際に始めた run の再開は流していない）                                           |
| PJR-EN3C・PJR-9212       | 指摘なし。章のファイルは呼び出し元で検査して絶対パスで渡し、相手の版が古いときは起票の前に止まる（読んだだけ）                                                                                                                                                                         |
| PJR-TWKF                 | F4 の影響だけ。読み取り専用で、読めないリポジトリは警告と終了コード 2 で分かる（読んだだけ）                                                                                                                                                                                           |
| PJR-VKB5・PJR-68P7       | 指摘なし。送れる `hotfix/<topic>` の範囲と標準の記述が合い、skill の決まりは executor への指示と矛盾しない（読んだだけ）                                                                                                                                                               |

### 5.5. 変更履歴の `[Unreleased]`

公開の前に直す:

- `exec run --register --worktree` の統合の注意（PJR-797D）は「`pre-merge-commit` hook は流れます」と書くが、作業ツリーは統合の前のままである（F2）。F2 を直さないなら、「staged のファイルを作業ツリーから読む hook は、新しいファイルで失敗し、変えたファイルでは古い中身を検査します」と書く。
- 版をそろえる注意（PJR-B8M4・PJR-26KJ）に、統合の形の変更が無い。0.21.0 は `Integrated-Exec-Commit:` を読まないため、0.22.0 が統合して撤去の前に止まった run を未統合とみなす。「0.22.0 で統合した run の再開と `exec worktree prune` は、0.22.0 で行う」と足す。
- 署名の注意が無い（F6）。直さないなら、`commit.gpgSign` を使う環境では統合の commit に署名が付かないと書く。

後でよい:

- 「移行の注意」が重さの順でない。何もしないと run が止まる項目（`agent-config-write`、書き込みのコマンドの拒否、routine の検証、`exec complete` の `--msg`）と、版をそろえる注意が、commit の題名の話より後にある。「必ずすること」「使っている場合だけ」「表示が変わるだけ」に分けると、読み飛ばしが減る。
- プロダクトの commit の題名の注意（PJR-5VSS）と、以前の形に戻す設定の例（PJR-7VTQ）が、節の最初と最後に離れている。続けて置く。
- `npx specdojo update --files-only` の案内が、少なくとも 6 項目に分かれている。最初に 1 回だけ流すことを書き、各項目は取り込む差分の説明にする。
- 文末の句点の有無がそろっていない（PJR-VDET・PJR-EN3C・PJR-9212・PJR-VKB5 など）。

### 5.6. 残課題

- 次の対応: F1 と F2 を直す項目と、変更履歴を直す項目を起票する。F3〜F6 は 0.22.0 の後の項目でよい。起票は agent では行えない。
- 再現のテストは、`cli` の worktree の `tmp/n12p/`（Git の管理外）に残っている。削除の操作は許可されなかった。`npm test -- --config tmp/n12p/vitest.config.ts --silent=false` で流せるので、F1〜F5 の直しに使った後で消す。
- `cli` の `dist/`（build の出力、Git の管理外）と、一時ディレクトリの `n12p-` で始まるリポジトリも残っている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-d0kx-release-0-22-0|PJR-D0KX]]: この監査を完了条件に持つ、0.22.0 の公開の項目。
- [[prj-0001:pjr-cman-unreleased-code-review|PJR-CMAN]]: これより前の変更の監査。
- [[prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation|PJR-797D]]: F1・F2・F3・F5・F6 の対象の変更。
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]: F2 の説明がある「自動実行の merge」。
