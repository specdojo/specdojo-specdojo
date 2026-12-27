---
specdojo:
  id: prj-0001:pjr-crmq-register-sync-merge-consolidation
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
  registered_at: "2026-12-27T03:57:41Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T06:17:33Z"
  conclusion: 同期用のブランチの取り込みを、要る時点だけに減らし、題名に取り込んだ項目を載せた
  commit_type: feat
---

# PJR-CRMQ 記帳のブランチを develop へ取り込む merge を減らす

## 1. 概要

記帳のたびに増える取り込みの merge commit を、必要な時点だけにまとめる。

## 2. 入力

- 利用者の意見（2026-12-27）: プロジェクトリポジトリの commit は多く、細かすぎて追うのが大変。題名を分かりやすくし、回数を減らし、同じ commit はまとめたい。案を示して承認を得た
- 計測（2026-12-27、直近 7 日）: 3,830 件。sync の取り込みの merge 779、exec の結果と同じ題名の merge 709、start 404、review 309、対応結果の転記 307

## 3. 完了条件

- sync のブランチを develop へ取り込む merge commit（`chore(register): merge … into …`）を減らす。今どの操作が取り込みを起こすかを一覧にし、それぞれ「要る・まとめられる・要らない」を決めて理由を書く。
- run が sync のブランチの個票と記録を直接読めるなら、run のたびの取り込みをやめる。やめられないときは、中身の変化が無い取り込みと、記帳だけの取り込みをまとめる条件を決める。並行する run が古い個票を読んだり、統合で衝突したりしない。
- 送信・昇格・個票を読む生成物の作り直しなど、develop に最新の個票が要る時点では、取り込み忘れが分かるか、自動で取り込む。
- 取り込みの題名に、何の項目の記帳を取り込んだかが分かる。件数が多いときは要約する。
- 代表の流れ（3 項目を並行に実行して close するまで）で、変更の前後の commit の件数を数えて示す。
- 一方向の取り込みと祖先関係、`register branch-guard` を変えない。rebase・squash merge を使わない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。利用者の手順や連携が変わるときは「移行の注意」も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                         |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 取り込みの入口は `mergeRegisterBranch` の 1 つ。呼び出す操作の一覧は対応結果の「取り込みを起こす操作と判定」 |
| 2   | 直してテストを足す                   | DEV  | done | cli の `src/shared/register-merge.ts` ほか 6 ファイルと、テスト 4 ファイル、日英の文書 4 ファイル            |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲の統合テスト・型検査・整形・翻訳の古さの検査。全件のテストと lint は親の検証                       |

## 5. 対応結果

sync ブランチの取り込みの merge commit を、要る時点だけに減らし、題名に取り込んだ項目を載せた。変更はすべて cli リポジトリで、プロジェクトリポジトリはこの個票だけである。

### 5.1. 取り込みを起こす操作と判定

取り込みは `src/shared/register-merge.ts` の `mergeRegisterBranch` だけが行う。呼び出す操作と判定は次のとおり。

| No  | 操作                                                                          | 判定         | 理由                                                                                                                                   |
| --- | ----------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `register branch-merge`（手動）                                               | 要る         | 利用者が最新の記帳を求めて実行する                                                                                                     |
| 2   | `exec run --register`・`--task`・`--auto` の開始時（`--loop` の各回を含む）   | 要る         | 実行の対象を、作業ツリーの全個票とタスクから決める。起票した直後の項目もここで入る                                                     |
| 3   | `exec run --register --worktree` の項目ごとの worktree の作成前               | まとめられる | 開始時に全体を取り込み済み。この時点で要るのは、その項目と `depends_on` の項目の記帳だけ。ほかの項目の着手などは No.5 の取り込みに入る |
| 4   | `exec run --register --worktree --resume` の再開の前                          | 要る         | 止まったときの waiting の記帳と、止まっている間に直した個票を、worktree の個票と合わせてから再開する                                   |
| 5   | `exec run --register --worktree` の成功した統合の後                           | 要る         | review への遷移と対応結果を develop に入れてから、post-review と人の確認が個票を読む                                                   |
| 6   | `exec resume`・`exec cycle`・`exec plan` の開始時                             | 要る         | No.2 と同じ                                                                                                                            |
| 7   | `exec smoke` の reopen の後                                                   | 要る         | 専用ブランチに書いた reopen を、実行が読む前に入れる                                                                                   |
| 8   | 上のどの操作でも、専用ブランチが進んでいるが merge でファイルが変わらないとき | 要らない     | `register branch-refresh` が統合ブランチを取り込んだだけの専用ブランチを取り込むと、中身の変わらない merge commit ができていた         |
| 9   | No.3 での exec-events と routine の報告のブランチ                             | まとめられる | register の項目の実行は exec のイベントも routine の報告も読まない                                                                     |

run が専用ブランチの個票を直接読む形にはしなかった。plan の生成、依存の判定、worktree の個票、統合のときの個票の 3 方向の合わせ、派生ビューが、どれも develop の作業ツリーの個票を読むためである。読み先を変えると、統合の基準（exec ブランチの HEAD の個票）もずれる。代わりに、完了条件の 2 つ目の後段（まとめる条件を決める）で対応した。

### 5.2. まとめる条件

- 中身の変化が無い取り込み: `git merge-tree --write-tree HEAD <sync-head>` の結果が HEAD の tree と同じなら、merge commit を作らない（結果は `unchanged`）。ファイルが変わらないので、作業ツリー・`register branch-guard`・後の取り込みに影響しない。後で専用ブランチに記帳が増えたときは、その先端を通常どおり `--no-ff` で取り込むため、祖先関係はそこで戻る。
- 記帳だけの取り込み: 項目ごとの worktree の作成前は、取り込む差分に、その項目か `depends_on` の項目の個票・イベント、または項目を特定できないファイル（`pjr-<ID>-…md`・`events/pjr-<id>.yaml` 以外）があるときだけ取り込む。無ければ見送る（結果は `postponed`、出力は `left ... for a later intake`）。見送った記帳は、次に要る取り込み（成功した統合の後、次の run の開始時、`register branch-merge`）で一緒に入る。
- 古い個票を読まない: 項目自身の個票が専用ブランチで変わっていれば必ず取り込むので、worktree の個票は常に公開済みの最新になる。依存先の状態も同じ条件で入るので、着手できるかの判定は変わらない。ほかの項目の状態は、これまでも取り込みの間は develop で古く、run はそれを読まない。
- 統合で衝突しない: sync を有効にした project では、exec ブランチは個票・イベントを持たず、develop でも直接変えない。見送っても、後の取り込みは専用ブランチだけが変えたファイルを入れるので衝突しない。

### 5.3. 題名

取り込みの題名を `chore(register): merge <sync-branch> into <branch> (<対象>)` にした。`<対象>` は、取り込んだ記帳の項目（register は `PJR-XXXX`、exec-events はタスク ID、報告はファイル名）を 3 件まで挙げ、残りを `+<件数>` と書く。例: `chore(register): merge project/prj-0001/sync/register into project/prj-0001/develop (PJR-AB12, PJR-CD34, PJR-EF56 +2)`。先頭の形は変えていないので、題名の先頭で取り込みを見分ける処理（`index history` の記帳の判定など）はそのまま働く。

### 5.4. 取り込み忘れの検出

統合ブランチに取り込んでいない記帳が、手元の専用ブランチ（ローカルとリモート追跡の ref）にあるとき、次の 2 つが `Warning: <sync-branch> holds bookkeeping that is not taken in yet (N file(s): <対象>); take it in with "specdojo register branch-merge --project <id>"` を標準エラー出力に出す。処理は止めない。

- 個票を読む生成物の作り直し: 登録簿のビューの作り直し（`register build`、`build --only register`）。
- 送信: 統合ブランチの `guarded-push`（`--dry-run`・`push-range` を含む）。送る先端で判定する。

昇格のコマンドは無いため、文書に「昇格の前にも `register branch-merge` を実行する」と書いた。昇格の前の送信で、上の警告も出る。判定は fetch をしないので、ほかの利用者が公開したばかりの記帳は対象外である。exec ブランチや feature では警告しない（最新の記帳を持つべきなのは統合ブランチだけのため）。

### 5.5. 代表の流れの commit の件数

3 項目を起票し、`exec run --register A B C --worktree --parallel 3` で実行して close するまでの、develop の first-parent に入る取り込みの merge commit の件数。一時のリポジトリで、各段の取り込みと、その段が専用ブランチに積む記帳を順に流して数えた（`tests/src/register/register-branch-merge.integration.test.ts` の「counts the intake merges of a parallel run」）。

| 段                                   | 変更前 | 変更後 |
| ------------------------------------ | ------ | ------ |
| run の開始時（起票した 3 件）        | 1      | 1      |
| 項目ごとの worktree の作成前（3 回） | 2      | 0      |
| 成功した統合の後（3 回）             | 3      | 3      |
| close の後の取り込み                 | 1      | 1      |
| 合計                                 | 7      | 5      |

exec の統合の commit（項目ごとに 1 件）は変えていないので、develop に入る commit は 10 件から 8 件になる。変更の前後で、最後の個票の内容は同じで、専用ブランチの先端は develop の祖先であり、`register branch-guard --range` は通る。このほかに、`register branch-refresh` の後の中身の変わらない merge が 0 件になる（これまでは専用ブランチ 1 本につき 1 件）。

### 5.6. 変えなかったこと

- 一方向の取り込み、`--no-ff` の merge、祖先関係、`register branch-guard` の判定は変えていない。rebase と squash merge は使っていない。
- 変更履歴のファイル、保護された設定、文書の `status` は変えていない。
- 再開の前と成功した統合の後の取り込みは、そのまま残した。

### 5.7. 迷った点と選んだ理由

- 成功した統合の後の取り込み（残る 5 件のうち 3 件）を run の終わりにまとめる案は採らなかった。post-review と、review になった項目を人が確かめるときに、develop の個票の対応結果を読むためである。まとめると、確かめるたびに手で `register branch-merge` を流すことになり、件数は減らない。
- 成功した統合の後の取り込みを exec の統合の commit に含める案（統合の commit の 2 つ目の親を専用ブランチの先端にする）は、件数は 7 件から 2 件になるが、統合の commit を 1 件で fast-forward する処理（PJR-797D）と post-review の差分の範囲に手が入る。この個票の範囲では採らず、残課題に書いた。
- 取り込み忘れは、自動で取り込まずに警告にした。`guarded-push` は、承認を得た範囲をそのまま送るための入口で、その中で commit を足すと範囲が変わる。ビューの作り直しは、agent の実行中の作業ツリーでも走り、HEAD を動かせない。
- 題名は、先頭の形（`chore(register): merge <sync-branch> into <branch>`）を残して末尾に対象を足した。題名の先頭で取り込みを見分ける既存の処理と、利用者の検索を壊さないためである。
- 見送りの判定は、項目を特定できないファイルを「要る」に倒した。知らない種類のファイルを見送って、古い内容で着手するのを避けるためである。

### 5.8. CHANGELOG に書く事項

- 区分: Changed。文案: 「sync ブランチの取り込みの merge commit の題名に、取り込んだ記帳の項目を載せるようにした（`chore(register): merge <sync-branch> into <branch> (PJR-AB12, PJR-CD34 +2)`）。」
- 区分: Changed。文案: 「`exec run --register --worktree` は、項目ごとの worktree の作成前に、その項目か依存先の記帳が増えたときだけ sync ブランチを取り込むようにした。ほかの項目の記帳は、成功した統合の後の取り込みでまとめて入る。」
- 区分: Changed。文案: 「sync ブランチが進んでいても merge でファイルが変わらないとき（`register branch-refresh` の後など）は、取り込みの merge commit を作らないようにした。」
- 区分: Added。文案: 「統合ブランチに取り込んでいない記帳が手元の sync ブランチにあるとき、登録簿のビューの作り直しと統合ブランチの `guarded-push` が警告するようにした。」

### 5.9. 移行の注意

- 取り込みの題名を完全一致で見分けている利用者の script や CI は、先頭一致（`chore(register): merge <sync-branch> into <branch>`）に直す。
- `register branch-merge` の出力に、`Sync branch brings no file change; no merge commit made.` が加わる。「already merged」だけを成功とみなす script は、この行も成功として扱う。
- `register branch-refresh` の直後に `register branch-merge` を流しても、記帳の差が無ければ merge commit はできない。専用ブランチの先端が develop の祖先であることを確かめる手順は、記帳が次に増えて取り込んだ後に成り立つ。
- 設定の変更と、データの移行は要らない。

### 5.10. 成果物

- `cli:src/shared/register-merge.ts`: 見送りの判定（`needs`）、中身の変わらない merge の省略、題名の対象、未取り込みの検出（`pendingSyncIntake`・`pendingSyncIntakeWarnings`）。
- `cli:src/exec/run/sync-intake.ts`: 項目の着手の前に要る記帳の判定（`registerItemIntakeNeeds`）と、見送りの表示。
- `cli:src/exec/run/register-worktree.ts`: 項目ごとの worktree の作成前の取り込みに、上の判定を渡す。
- `cli:src/register/maintenance-commands.ts`・`cli:src/git/guarded-push.ts`: 取り込み忘れの警告。
- `cli:src/register/branch-commands.ts`・`cli:src/exec/smoke.ts`: 新しい結果（`unchanged`・`postponed`）の表示。
- `cli:tests/src/register/register-branch-merge.integration.test.ts`: 題名、中身の変わらない merge、見送り、件数（7 件と 5 件）、警告のテストを追加。
- `cli:tests/src/exec/run/sync-intake.integration.test.ts`・`cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`・`cli:tests/src/exec/pipeline-e2e.integration.test.ts`: 題名の期待値を新しい形に合わせた。
- `cli:docs/ja/specdojo/references/command-reference-register.md`・`cli:docs/ja/specdojo/guides/register-operation-guide.md` と、その英訳（`cli:docs/en/` の同じパス）: 題名、取り込む時点、見送り、警告を書き、英訳の `source_hash` を更新した。

### 5.11. 検証

- 変えた範囲の統合テスト（一時のリポジトリだけで動く）: sync の取り込み・記帳・再開・送信に関わる 14 ファイル 227 件と、複数人の記帳・`build` などの 4 ファイル 23 件が通った（2 回目の組には 1 回目と重なるファイルがある）。題名の期待値を直した 3 ファイルと、追加した 6 件を含む。
- 関係する単体テスト（`guarded-push`・`smoke`・register のコマンド・`build`）: 4 ファイル、241 件が通った。
- 項目ごとの worktree の作成前の見送りは、取り込みの関数と判定の組で確かめた。runner を通した並列の実行そのものは流していない。
- 型検査（cli の `npm run typecheck`）: 通った。
- 整形（変えたファイルへの `prettier --write`）: 済み。
- `index stale-translations --strict`（cli）: 469 件すべて fresh、古い翻訳は 0 件。
- 全件のテストと lint は親の検証で確かめる。

### 5.12. 残課題

- 成功した統合の後の取り込みを、exec の統合の commit に含める案（「迷った点と選んだ理由」の 2 つ目）。採ると代表の流れは 2 件になる。統合の処理と post-review の差分の範囲の見直しが要るため、別の個票で設計から行う。
- 計測（直近 7 日で sync の取り込み 779 件）への効き目は、並列の実行と `register branch-refresh` の頻度による。取り込んだ後に、同じ計測で確かめる。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]: 「register branch-merge」に、題名、取り込む時点、見送り、警告を書いた。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 「日々の取り込みと更新」を同じ内容に合わせた。
- [[specdojo:git-branching-standard|Gitブランチ運用標準]]: 一方向の取り込みと祖先関係の決まり（変えていない）。
