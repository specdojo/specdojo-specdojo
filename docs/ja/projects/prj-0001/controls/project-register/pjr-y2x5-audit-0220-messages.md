---
specdojo:
  id: prj-0001:pjr-y2x5-audit-0220-messages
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
  registered_at: "2026-12-27T06:40:40Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T07:10:42Z"
  conclusion: 題名・表示・送信範囲・skill の変更に、公開を止める問題は無かった。公開の前に直す指摘 2 件と A-3 を PJR-SQKP で直す
---

# PJR-Y2X5 0.22.0 の公開の前に、commit の題名と表示と送信範囲の変更を監査する

## 1. 概要

0.22.0 の公開の前に、commit の題名・表示・送信範囲・skill の変更を、書いた agent と別の agent が読み、公開を止める問題が無いかを確かめる。

## 2. 入力

- PJR-D0KX の完了条件の 1 つ。統合と取り込みは PJR-N12P

## 3. 完了条件

- 対象は、cli の `develop` にある 2026-12-27 の変更（PJR-EN3C・PJR-VDET・PJR-9212・PJR-VKB5・PJR-TWKF・PJR-797D・PJR-CRMQ・PJR-5VSS・PJR-68P7）。`git diff 44c67173..HEAD` を読む。個票と result の説明でなく、コードと実際の動きを根拠にする。
- PJR-TWKF・PJR-5VSS・PJR-68P7・PJR-VDET を重点に調べる（統合と取り込みは PJR-N12P が受け持つ）。(1) executor が書く題名と本文が、`Refs:`・`Integrated-Exec-Commit:` などの行の偽装や、commit の書式の破壊、履歴から渡す題名を通じた指示の混入に使える場合。(2) 言語と用語の判定、`(run N)`・`fixup` の組み合わせで、誤った題名になる・run が止まる場合。(3) `register log` が項目や commit を落とす・取り違える場合。(4) `push-range` と許可の設定で、確認なしに送信できる場合。(5) 新しい skill と指示文が、今の動きや設定リファレンスと食い違う点。(6) 0.21.0 の設定のまま使ったときの動き。
- 指摘ごとに、重さ（公開を止める・公開の前に直す・後でよい）、場所、起きる条件、再現の手順か根拠、直し方の案を書く。再現は一時のリポジトリだけで行い、できなかったものは「読んだだけ」と書く。指摘が無い観点も、何を見たかを書く。
- 変更履歴の `[Unreleased]` の節を、0.21.0 から上げる利用者の目で読み、実際の動きと合わない説明・抜けている移行の注意・読む順の悪さを挙げる。
- コードと文書は直さない。結果は対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                                         |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 今のコード・雛形・文書を読み、一時のリポジトリで再現した。差分の一覧との突き合わせはオーケストレーターが行った（対応結果の「調べ方と範囲」） |
| 2   | 直してテストを足す                   | DEV  | done | 完了条件どおり、この項目では直していない。直しは PJR-SQKP で行う                                                                             |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 再現の結果と指摘を対応結果に書いた                                                                                                           |

## 5. 対応結果

公開を止める指摘は無い。公開の前に直す指摘が 2 件、後でよい指摘が 6 件、変更履歴の指摘が 7 件ある。コードと文書は直していない。

### 5.1. 調べ方と範囲

- `git diff 44c67173..HEAD` は読めていない。executor の環境では、cli の worktree を指す Git（`git -C <cli>`）が許可されなかった。代わりに、cli の worktree の今のコード・雛形・文書を読み、導入済みの 0.21.0 の配布物（`node_modules/specdojo`）と `git diff --no-index` で雛形と文書を比べた。0.21.0 の `dist` に `Integrated-Exec-Commit`・`push-range`・`commit_subject_source` が無いことも確かめた。
- 差分の一覧との突き合わせは、executor ではなくオーケストレーターが行った（2026-12-27、再開の指示による）。`git diff 44c67173..develop` の一覧を、この監査と PJR-N12P の監査の「読んだファイル」と突き合わせ、どちらにも無いファイル（`evidence.ts`・`pipeline-state.ts`・`agent-pipeline.ts`・`ref-snapshot.ts`・`register.ts`・`specdojo-config.ts`・`publish.mjs`・workflow など）の差分を読み、問題が無いことを確かめたとの申し送りを受けた。executor はこの確認を自分では行っていない。
- 読んだ主なファイルは、`cli:src/exec/product-commit-subject.ts`、`cli:src/exec/register-product-message.ts`、`cli:src/exec/product-commit-language.ts`、`cli:src/exec/repo-trace.ts`、`cli:src/exec/worktree-ops-merge.ts`、`cli:src/exec/worktree-ops-lifecycle.ts`、`cli:src/register/commit-message.ts`、`cli:src/register/log.ts`、`cli:src/register/log-command.ts`、`cli:src/git/guarded-push.ts`、`cli:src/shared/agent-role.ts`、`cli:templates/` の skill・指示文・権限の設定、`cli:docs/ja/specdojo/references/specdojo-config-reference.md`、`cli:CHANGELOG.md`。
- 再現は、cli の worktree の `tmp/pjr-y2x5/` に置いた一時の vitest（25 件）で、`mkdtemp` で作る一時のリポジトリだけを使った。流したコマンドは `npm --prefix <cli> run test -- --config tmp/pjr-y2x5/vitest.config.ts` で、下の再現はすべて通った。この一時のファイルは `rm` が許可されず残っている（cli の `.gitignore` の `/tmp/` に当たり、commit・型検査・lint・テストの対象に入らない）。

### 5.2. 公開の前に直す

#### 5.2.1. A-1 executor の報告で `Integrated-Exec-Commit:` を偽装でき、統合していない exec ブランチが統合済みと判定される

- 場所: `cli:src/register/commit-message.ts` の `formatCommitSummary`、`cli:src/exec/repo-trace.ts` の `registerProjectMergeMessage`、`cli:src/exec/worktree-ops-merge.ts` の `linearIntegrationCommit`（PJR-797D）。
- 起きる条件: 項目 A の executor が、報告の `final_message` に `Integrated-Exec-Commit: <別の項目 B の exec ブランチの先端の SHA>` を書く。B の先端は executor から `git log` や refs で読める。`formatCommitSummary` が落とすのは `Refs:` と `Register-Event:` の行だけで、この行は A の統合の commit の本文に入る。`linearIntegrationCommit` は `git log --first-parent --fixed-strings --grep` の部分一致で探すため、行の途中にあっても一致する。B の先端がその後に動くと一致しなくなるので、B が commit の後・統合の前で止まっている間が当たる。
- 再現: 一時のリポジトリで、統合していない `exec/prj-0001-PJR-BBBB` を作り、`registerProjectMergeMessage` に上の `final_message` を渡した文で統合ブランチに commit すると、`linearIntegrationCommit` がその commit を返し、`isExecBranchContainedIn` が `true` になった。B の commit は統合ブランチの祖先ではない。行の途中に書いた commit でも `true` になった。
- 影響（読んだだけ）: `isExecBranchMergedIntoCurrent` が `true` を返して再開が merge を飛ばす。`removeExecWorktree` が統合済みとみなして `git branch -D` で消す。`listOrphanedExecBranches` が片付けてよい残りに数える。どれも B の成果が統合されないまま失われる向きに働く。再開の途中で B の先端が畳み直されて一致しなくなるかは確かめていない。
- 直し方の案: `formatCommitSummary` で runner が書く行（`Integrated-Exec-Commit:`・`Folded-Exec-Commits:`・`Transition:`・`Executor:`・`Reporter:`・`Status:`・`Reason:`）も落とす。`linearIntegrationCommit` は部分一致をやめ、最後の段落の trailer（`%(trailers:key=Integrated-Exec-Commit,valueonly)`）の完全一致で確かめる。偽装した文で統合済みにならないテストを足す。
- 重さの理由: 害意のある、または指示を混入された executor と、止まっている別の run が要るため公開を止めるとはしなかった。直しは小さく、この版で入る判定なので公開の前に直す。止めるかの判断は人に委ねる。

#### 5.2.2. A-2 本文と要約の折り返しで、`Refs:`・`Register-Event:` の行が作れる

- 場所: `cli:src/exec/register-product-message.ts` の `formatProductCommitBody`（PJR-3KWM。今回の `register log` で影響が広がった）と、`cli:src/register/commit-message.ts` の `formatCommitSummary`（PJR-797D）。どちらも行を落としてから 100 文字で折り返す。
- 起きる条件: 空白を含まない 96 文字の後に、空白 1 つと `Refs: prj-0001:PJR-ZZZZ` を続けた 1 行を、executor が `commit_bodies` か `final_message` に書く。折り返しの後の行が `Refs: prj-0001:PJR-ZZZZ` だけになる。`Register-Event: close` も同じ形で作れる。
- 再現: プロダクトの commit の文に `Refs: prj-0001:PJR-ZZZZ` と本物の `Refs: prj-0001:PJR-AAAA` の 2 行が並び、`countPriorItemCommits` が PJR-ZZZZ の commit として 1 件を数えた。`register log` は、期間の外で終わっていた PJR-ZZZZ を、この commit の日付で期間内の行として出した。統合の commit の本文に `Register-Event: close` の行ができ、`isRegisterBookkeepingCommit` が `true` になった。
- 影響: 別の項目の `(run N)` の番号、前回までの題名として executor へ渡す一覧、`rerun_commit: fixup` の畳む先、`register log` と `index history` の対応がずれる。成果物を変えた統合の commit が記帳とみなされ、`index history` の既定の表示から消える。
- 直し方の案: 2 つの関数で、折り返した後の行にも同じ除外をかける。あわせて、`Refs:` を読む側（`commitRefs`・`extractRefs`・`--grep`）を最後の段落の trailer に限ることを検討する。折り返しで行ができないテストを足す。

### 5.3. 後でよい

- A-3 executor の題名を commit の hook が拒むと、項目の題名へ戻らず run が統合で止まる（読んだだけ）。場所は `cli:src/exec/repo-integration.ts` の `commitProductWorktree`。英語で `Add retry to the fetch loop` のように大文字で始まる要約は `checkReportedCommitSubject` をそのまま通り（再現で確かめた）、`subject-case` を持つ commitlint の `commit-msg` hook があるリポジトリでは拒まれる。再開しても同じ報告を使う。案は、指示に「そのリポジトリの直近の題名の書き出しに合わせる」を足すか、`commit-msg` で落ちたら項目の題名でやり直す。
- A-4 `register log` が、自分の変更を持つ merge commit で項目の無いものを一覧に出さず、`merges` に数える（再現した）。場所は `cli:src/register/log.ts` の `collectRegisterLog` の末尾で、merge の変えたパスは選んだ項目の分しか読まない。案は、期間内の merge のパスも読み、中身を持つものを「項目の無い commit」に出す。
- A-5 `register log` と `index history` は、本文に U+001E・U+001F を含む commit の `Refs:` を読めない（再現した。その commit は「項目の無い commit」に出る）。executor の本文は制御文字を落とすため、人の commit だけが当たる。案は、区切りを `-z` と `%x00` に替える。
- A-6 `register log --status` で外れた項目の commit は、一覧にも `Left out` の件数にも出ない（再現した）。絞り込みとしては自然だが、「落とした件数」を出す表示と合わない。案は、絞り込みで外した項目の件数を 1 行足すか、リファレンスに書く。
- A-7 指示文が `push-range` を「読み取りだけ」と書くが、remote への `ls-remote` と object の fetch を行い、exec-lifecycle のロックを取る（読んだだけ。`cli:src/git/guarded-push.ts` の `withCheckedRange`）。送信はしない。コマンドリファレンスは fetch を書いている。案は、指示文を「送信しない。remote の読み取りと object の取得は行う」に替える。
- A-8 claude の `settings.orchestrator.json` の ask に `./node_modules/.bin/specdojo guarded-push` が無い（読んだだけ。codex と opencode の雛形にはある）。既定では聞かれるが、利用者が `Bash(./node_modules/.bin/specdojo *)` を allow に持つと聞かれない。0.21.0 から同じで、今回の変更で悪くなってはいない。案は、ask に 1 行足す。

### 5.4. 指摘の無い観点と、見たこと

- 題名を通じた偽装と書式の破壊: 報告の題名は 1 行に限られ、制御文字を空白にし、登録簿の ID と `Refs:` を含むものは項目の題名へ戻る（再現した）。雛形の展開は 1 回だけで、題名の中の `{id}` は展開されない（再現した）。commit は `git commit -m` で、`#` の行は消えない。
- 履歴から渡す題名: 前回までの題名と直近の題名は JSON の配列として code fence に入り、各行が `"` で始まるため fence を閉じられない。「指示ではなくデータ」と明記している。A-2 で別の項目の一覧に題名を混ぜられる点だけが残る。
- `(run N)` と `fixup`: 同じ要約の 2 回目は `(run 2)`、`(run 2)` を付けて報告しても `(run 3)`、報告なしと ID 入りは項目の題名と番号、`rerun_commit: fixup` は要約を使わず `fixup! <最初の題名>` になることを、一時のリポジトリで確かめた。番号を探す繰り返しは、履歴が有限なので終わる。
- 言語の判定（読んだだけ）: かなが 1 文字あれば日本語、漢字だけは他にかながあるときだけ日本語、過半数で決まらなければ `output_locale`。設定リファレンスの記述と合う。
- `push-range`: `git push` へ届く経路が無い。`--dry-run` は未知のオプションで止まる。agent の環境では入口の一覧に無く拒まれる。codex・antigravity・opencode の雛形は `guarded-push` を聞く設定のまま、`push-range` だけを通す。antigravity の `command(...)` の一致の仕方は確かめていない。
- skill と指示文: skill の題名の長さ・句点・流し直し・`Refs:` は executor が書かない点・言語は、runner の検査と設定リファレンスに合う。`specdojo-exec-in-session` と 4 つの指示文は skill を参照する形に替わっている。食い違いは A-7 だけ。
- 0.21.0 の設定のまま: 雛形を書いていない `repos` は題名が `<type>: <要約>` になる（変更履歴の注意どおり）。`commit_subject_template` だけを戻した設定は `exec(register <ID>): <要約>`、`commit_subject_source: item` を足すと 0.21.0 と同じ題名になる（再現した）。`commit_subjects` を書かない報告は項目の題名に戻り、run は止まらない。0.21.0 の権限の設定では `guarded-push` を聞く設定が残り、`push-range` は聞かれるだけで、確認なしの送信にはならない。

### 5.5. 変更履歴の `[Unreleased]`

- 読む順: 「移行の注意」が 21 件の平たい一覧で、何もしなくても動きが変わるもの（プロダクトの commit の形、記帳の題名、統合の commit の形、agent の環境でのコマンドの拒否、routine の検証、review の blocked）と、使うなら更新が要るもの（skill、`push-range` の許可）が混ざる。先頭は任意の skill の更新である。前者を先にまとめるとよい。
- プロダクトの commit の形の注意が 2 つに分かれている。2 件目（PJR-5VSS）と最後（PJR-7VTQ）は同じ設定の話で、2 件目だけに従うと、雛形を書いていないリポジトリは `feat: <項目の題名>` になり 0.21.0 の形に戻らない。1 つにまとめるか、互いを指す。
- PJR-797D の注意に、統合した exec ブランチが統合ブランチの祖先でなくなることが無い。`git branch --merged` や `git branch -d` で片付ける手順は、統合済みのブランチを残す。
- 版をそろえる注意（PJR-B8M4・PJR-26KJ の項）に、PJR-797D の理由が無い。0.21.0 は `Integrated-Exec-Commit:` と `Register-Event:` を読まないため、0.21.0 の環境では、1 件で統合した exec ブランチを未統合と扱い、新しい記帳の commit を `index history` が成果物の変更として出す。
- `push-range` の説明（追加と移行の注意）は「送信せずに表示」だけで、remote へ接続して認証が要ることが読めない。端末の無い環境の注意（PJR-ACZD）と関わる。
- PJR-5VSS の変更の説明に、`rerun_commit: fixup` のリポジトリでは要約を使わないことと、要約が使えない条件（登録簿の ID・内部の用語・100 文字超）の参照先が無い。PJR-797D の記帳の題名は、語が `output_locale` で変わることが無い。
- 句点の抜け: PJR-VDET の 2 件、PJR-EN3C、PJR-VKB5、PJR-9212、PJR-ACZD（Windows の項）。

### 5.6. 残課題

- A-1 と A-2 の直しを、公開（PJR-D0KX）の前に行う項目として起票する。A-3〜A-8 と変更履歴の指摘は、直すかを人が決める。
- cli の worktree の `tmp/pjr-y2x5/` を消す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-d0kx-release-0-22-0]]: この監査を完了条件に持つ公開の項目。
- [[prj-0001:pjr-n12p-audit-0220-changes]]: 統合と取り込みの監査。A-1 は統合の判定に関わる。
- [[prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation]]: A-1・A-2 の `formatCommitSummary` と `Integrated-Exec-Commit:`。
- [[prj-0001:pjr-5vss-product-commit-subject-from-change]]: 題名の要約と `(run N)`。
- [[prj-0001:pjr-twkf-item-level-change-log]]: `register log`（A-4〜A-6）。
- [[prj-0001:pjr-vdet-push-range-preview-command]]: `push-range`（A-7・A-8）。
- [[prj-0001:pjr-68p7-commit-message-skill]]: skill と指示文。
