---
specdojo:
  id: prj-0001:pjr-kcdx-fewer-sync-merge-commits
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:17:40Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T07:21:06Z"
  conclusion: 登録簿の専用ブランチの取り込みを run の終わりの 1 回にまとめ、対応結果と review への遷移を 1 件の commit にした。3 項目を並べて流したとき、取り込みの commit は 3 件から 1 件になる。0.23.0 に入る。
---

# PJR-KCDX 登録簿の記帳の取り込みと応答の公開の commit を減らす

## 1. 概要

記帳の取り込みの merge と応答の公開の commit が、履歴の 4 分の 1 を占める。要る取り込みだけにし、応答の公開を遷移の記帳と 1 件にする。

## 2. 入力

- indie の承認（2026-12-28、案 C と D）。2026-12-10 以降の 8,216 件のうち、取り込みの merge が 1,523 件、応答の公開が 508 件、登録簿の記帳が 3,812 件だった。PJR-SX7G の残課題に、応答の公開をまとめる案がある。入れる版は 0.23.0

## 3. 完了条件

- 登録簿の専用ブランチを統合先へ取り込む merge commit を、必要なときだけ作る。いつ取り込みが要るか（個票を統合先から読む処理、run の開始、統合、人の `branch-merge` など）を洗い出し、要らない取り込みをなくすか、まとめてある
- 取り込みを遅らせても、run が古い個票を読まない、記帳が失われない、統合先で一覧を読む人に遅れがあることが今までどおり示される
- 応答の公開（`exec(register): publish response ...`）を、確認待ちなどの遷移の記帳と同じ 1 件の commit にする。途中で失敗したときに、応答だけ・遷移だけが残らない。PJR-SX7G の残課題の案を読み、採るかを決めてある
- 並行に流す複数の run と、別の PC からの記帳が重なっても、記帳が失われず、push が拒まれ続けない
- 同じ流れ（登録簿の項目を 3 件並べて流し、close する）で、直す前と後の commit の件数を種類ごとに比べてある
- 途中で落ちた run の再開、二重の着手の防止、統合済みの判定、`register history`・`register log`・`exec status` などの読み取りが、まとめた後も、前からある履歴でも、同じ結果になる
- 履歴を書き換えない。push 済みの commit を変えない。登録簿の専用ブランチを使う設定と使わない設定の両方で確かめてある
- 使い捨てのリポジトリで実際に流し、直す前と後の commit の件数と題名を表にしてある。場合分けをテストで確かめてある
- 関係するガイド・リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | 今の commit を作る場所と件数を調べる | DEV  | done | 取り込みは `mergeRegisterBranch` の呼び出し 7 か所、応答の公開は in-place の 1 か所。対応結果の 5.1 |
| 2   | 直してテストを足す                   | DEV  | done | cli の実装 6 ファイル、テスト 4 ファイル（新規 1）、日英の文書 8 ファイル                           |
| 3   | 前と後を比べ、対応結果にまとめる     | DEV  | done | 3 項目を並べて流して close する流れを一時リポジトリで流した。統合先は 7 件から 5 件。対応結果の 5.4 |

## 5. 対応結果

変更はすべて cli リポジトリで、プロジェクトリポジトリはこの個票だけである。vscode は変えていない。

- 成功した統合のたびの取り込みを、run の終わりの 1 回にまとめた（worktree モード）。
- 再開の前の取り込みを、その項目か依存先の記帳が増えたときだけにした。
- in-place モードでも、応答の公開を `review` への遷移と同じ 1 件の commit にした。対応結果だけの commit（`exec(register): publish response ...`）は作らなくなった。

### 5.1. 取り込みが要る時点と判定

取り込みは cli の `src/shared/register-merge.ts` の `mergeRegisterBranch` だけが行う。PJR-CRMQ の一覧を今の実装で洗い直した。

| No  | 時点                                                        | 判定               | 理由と変更                                                                                                   |
| --- | ----------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------ |
| 1   | 人の `register branch-merge`                                | 要る               | 利用者が最新の記帳を求めて実行する。変更なし                                                                 |
| 2   | `exec run`・`exec resume`・`exec cycle`・`exec plan` の開始 | 要る               | 実行の対象を統合先の全個票とタスクから決める。起票した直後の項目もここで入る。変更なし                       |
| 3   | 項目ごとの worktree の作成前                                | 要るときだけ       | PJR-CRMQ で、その項目か依存先の記帳が増えたときだけにしてある。変更なし                                      |
| 4   | 再開の前                                                    | 要るときだけ       | 止まったときの waiting と、止まっている間に直した個票は、その項目の記帳である。No.3 と同じ判定にした（今回） |
| 5   | 成功した統合の後（post-review なし）                        | まとめる           | 統合先の個票をこの時点で読む処理が無い。run の終わりの 1 回にした（今回）                                    |
| 6   | 成功した統合の後（post-review あり）                        | 要る               | post-review が統合先の個票（対応結果・作業内容の表）を読み、記帳を統合先に commit する。変更なし             |
| 7   | run の終わり                                                | 要る（新しい時点） | No.5 で見送った記帳を、人が確かめる前に統合先へ入れる。見送りが無ければ何もしない                            |
| 8   | `exec smoke` の reopen の後                                 | 要る               | 専用ブランチに書いた reopen を、実行が読む前に入れる。変更なし                                               |
| 9   | 専用ブランチが進んでいるが merge でファイルが変わらないとき | 要らない           | PJR-CRMQ で merge commit を作らないようにしてある。変更なし                                                  |

### 5.2. 取り込みを遅らせても守られること

- run が古い個票を読まない: 項目の worktree を作る前と再開の前は、その項目と `depends_on` の項目の記帳が専用ブランチで増えていれば必ず取り込む。見送った記帳もこのとき一緒に入る。依存先が同じ run で統合された直後でも、次の項目は依存先の `review` を読む（`register-branch-merge.integration.test.ts` の「takes postponed bookkeeping in early when the next item depends on it」）。
- 記帳が失われない: 見送るのは統合先への merge だけで、遷移と対応結果は先に専用ブランチへ commit・push 済みである。run の終わりの取り込みが失敗しても、統合と専用ブランチの記帳は残り、終了コード 1 で原因と `register branch-merge` の案内を出す（同テストの「keeps the published bookkeeping and names the recovery when the last intake fails」）。項目の途中で例外が出たときも、`finally` で取り込んでから抜ける。
- 遅れが示される: run の途中と、run が取り込みの前に落ちたときは、登録簿のビューの作り直しと統合ブランチの `guarded-push` が、これまでと同じ `holds bookkeeping that is not taken in yet` を出す（同テストで、見送り中に警告が出て、取り込みの後に消えることを確かめた）。次の run の開始時の取り込みが、残った記帳を入れる。
- 統合のたびに出していた派生ビューの作り直しは、統合先の個票が変わらないため、run の終わりの取り込みの後の 1 回にした。

### 5.3. 応答の公開を遷移と 1 件にする

- PJR-SX7G の残課題の案（応答の 3 方向の合わせを `register review` と同じ専用 worktree の操作で行う隠しオプション）は、worktree モードでは PJR-797D が `register review --response-file` として採っている。今回、in-place モードも同じ受け口に載せた。案をそのまま採り、別の方式は足していない。
- 順序は、検証の後に executor の個票の編集を Git の管理領域へ取り置く、`register review --response-file` が個票へ合わせて遷移と同じ commit で送る、送れたら取り置きを消す、である。遷移が失敗するか例外が出たら、取り置きを作業ツリーの個票へ戻す。
- 途中で失敗したときに片方だけが残らない: 遷移と応答は 1 件の commit なので、push が拒まれたとき・hook が commit を拒んだとき・3 方向の合わせが衝突したときは、リモートにどちらも出ず、応答は作業ツリーの個票に残る（`register-branch.integration.test.ts` の 4 件）。項目は、これまでの転記の失敗と同じく `waiting` になる。
- in-place の取り置きは項目の間で同じ場所を使う。別の個票の取り置きが残っていたら、その個票へ戻してから進み、どちらの応答も失わない（同テストの「puts a response left for another ticket back and loses neither response」）。
- 使わなくなった `publishRegisterTicket` は削った。以前の題名の commit は履歴にそのまま残る。

### 5.4. commit の件数と題名（前と後）

一時のリポジトリで、sync を有効にした project に項目を 3 件置き、`exec run --register PJR-AB12 PJR-CD34 PJR-EF56 --worktree --parallel 3`、3 件の `register close --commit`、`register branch-merge` の順に実際に流した（`tests/src/exec/register-sync-commit-count.integration.test.ts`）。「前」は、同じテストを、取り込みをまとめる処理だけを一時的に外して流した結果である。題名の `<...>` は実際の値を縮めた表記である。

統合先（`main` の first-parent）:

| 種類                 | 題名                                                                   | 前  | 後  |
| -------------------- | ---------------------------------------------------------------------- | --- | --- |
| 項目の統合           | `exec(register PJR-<ID>): pipeline test item`                          | 3   | 3   |
| run の中の取り込み   | `chore(register): merge project/test/sync/register into main (<対象>)` | 3   | 1   |
| close の後の取り込み | 同上                                                                   | 1   | 1   |
| 合計                 | -                                                                      | 7   | 5   |

- 「前」の run の中の取り込みの対象は、統合の順に `(PJR-AB12, PJR-CD34, PJR-EF56)`・`(PJR-CD34)`・`(PJR-EF56)` だった。「後」は `(PJR-AB12, PJR-CD34, PJR-EF56)` の 1 件で、最後の統合の後にある。
- 「前」の流しは run の後の件数の検査で止まるため、close の後の取り込みは流していない。この取り込みは `register branch-merge` で、今回変えていないため 1 件と数えた。

専用ブランチ（`project/test/sync/register`）:

| 種類           | 題名                                                            | 前  | 後  |
| -------------- | --------------------------------------------------------------- | --- | --- |
| 着手           | `docs(register PJR-<ID>): 着手: pipeline test item`             | 3   | 3   |
| 応答と確認待ち | `docs(register PJR-<ID>): 実行して確認待ち: pipeline test item` | 3   | 3   |
| 完了           | `docs(register PJR-<ID>): 完了: pipeline test item`             | 3   | 3   |
| 応答だけの公開 | `exec(register): publish response for <file>`                   | 0   | 0   |
| 合計           | -                                                               | 9   | 9   |

worktree モードの応答は PJR-797D で遷移と 1 件になっているため、この流れでは前後とも 0 件である。in-place モード（1 項目、sync 有効）の専用ブランチは次のとおり。

| 種類           | 題名                                                             | 前  | 後  |
| -------------- | ---------------------------------------------------------------- | --- | --- |
| 着手           | `docs(register PJR-AB12): 着手: pipeline test item`              | 1   | 1   |
| 応答だけの公開 | `exec(register): publish response for pjr-ab12-pipeline-test.md` | 1   | 0   |
| 確認待ち       | `docs(register PJR-AB12): 確認待ち: pipeline test item`          | 1   | 1   |
| 合計           | -                                                                | 3   | 2   |

- in-place の「後」は `register-pipeline-e2e.integration.test.ts` の in-place の場合で実際に流して確かめた（2 件で、上の commit が個票とイベントの 2 ファイルを持つ）。「前」は、削った実装が作っていた決まった題名と、PJR-797D の対応結果の表（専用 3 件）から取り、流し直してはいない。
- 取り込みの段だけを順に流す場合分け（`register-branch-merge.integration.test.ts` の「counts the intake merges of a parallel run」）でも、PJR-CRMQ の前 7 件、PJR-CRMQ の後 5 件、今回 3 件（run の開始・run の終わり・close の後）になる。上の実際の流れが 2 件なのは、項目が初めから統合先にあり、開始時の取り込みが要らないためである。

### 5.5. 場合分けと確かめた方法

確かめは、テストが作る一時のリポジトリだけで行った。cli の `npm run test:integration -- <ファイル>` で、変えた範囲の 13 ファイルを流し、すべて通った。全件は流していない。

| 場合                                                   | 確かめた方法                                                                                                                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sync 有効・worktree・3 項目を並べて close まで         | `register-sync-commit-count.integration.test.ts`（新規）。件数、題名、取り込みの位置、祖先関係                                                                      |
| sync 有効・worktree・1 項目（成功、reporter の再開）   | `register-pipeline-e2e.integration.test.ts`。取り込みは 1 件のままで、題名も同じ                                                                                    |
| sync 有効・in-place                                    | 同上。専用ブランチが着手と確認待ちの 2 件                                                                                                                           |
| sync 無効                                              | `DeferredSyncIntake` が働かないこと（「does not put the intake off without sync」）と、sync を使わない既存の e2e の通過                                             |
| 並行する応答、別の clone の push と重なる場合          | `register-branch.integration.test.ts`。2 項目の同時の公開、pull と push の間に別の clone が push した場合の rebase                                                  |
| push の拒否、hook の拒否、応答の衝突                   | 同上。リモートに片方だけが出ないこと、応答が作業ツリーに残ること、専用の worktree に変更が残らないこと                                                              |
| 途中で落ちた run の再開、統合済みの判定                | `register-resume-register-sync`（7 つの再開の場合）・`register-resume-from-integration`・`register-pipeline-e2e-recovery`                                           |
| 読み取り（`register history`・範囲の検査・記録の検証） | 新規のテストで、3 項目とも `register history` に in-progress・review・done が出ること、`register branch-guard --range` と `exec validate --records-only` が通ること |

- 二重の着手の防止: `start` を実行の前に単独で専用ブランチへ送る順序は変えていない。
- 履歴: 既存の commit は書き換えていない。rebase・squash merge は使わず、取り込みは今までどおり一方向の `--no-ff` で、専用ブランチの先端は取り込みの後に統合先の祖先になる。
- 以前の履歴の読み取り: 題名の先頭の形（`chore(register): merge <sync-branch> into <branch>`、`docs(register <ID>): ...`）は変えていないため、題名で記帳を見分ける処理は前からある履歴でも同じ結果になる。
- 確かめていないこと: `register log` と `exec status` は、今回のテストでは直接呼んでいない。どちらも個票・イベント・実行の記録を読み、commit の件数に依らない実装のままである。別のプロセスの run（`--join`）と重ねた流しと、run を取り込みの前に強制終了する流しは行っていない。`--join` の run はそれぞれ自分の見送りを run の終わりに取り込み、取り込みは exec-lifecycle のロックの中で行う。

### 5.6. 迷った点と選んだ理由

- 1 項目だけの run は、開始時と run の終わりの取り込みが残り、件数は変わらない。run の終わりの取り込みもやめて次の run の開始時に任せる案は、run の後に人が統合先の個票で対応結果を確かめる運用（`register branch-merge` を毎回手で流すことになる）を崩すため採らなかった。
- post-review を使う run は、統合のたびの取り込みを残した。post-review は統合先の個票を読んで記帳を統合先に commit するため、読み先を専用ブランチへ変える設計が要る。
- run の終わりの取り込みの失敗は、項目を失敗に戻さず、run の終了コードを 1 にした。統合と記帳は済んでいて、やり直すのは `register branch-merge` だけのためである。これまでは、その項目が「統合の後の取り込みの失敗」で止まり、worktree が残っていた。
- in-place で応答を載せた遷移が失敗したときは、これまでの転記の失敗と同じく `waiting` にした。応答を載せない遷移の失敗は、これまでどおり状態を変えない。

### 5.7. CHANGELOG に書く事項

- 区分: Changed。文案: 「`exec run --register --worktree` は、成功した統合のたびに行っていた sync ブランチの取り込みを、run の終わりの 1 回にまとめるようにした。3 項目を並べて流すと、統合先の取り込みの merge commit は 3 件から 1 件になる。post-review を使う run は、これまでどおり統合のたびに取り込む。」
- 区分: Changed。文案: 「`exec run --register --worktree --resume` は、再開の前に、その項目か依存先の記帳が増えたときだけ sync ブランチを取り込むようにした。」
- 区分: Changed。文案: 「`sync` を有効にした project の in-place の `exec run --register` は、対応結果の転記と `review` への遷移を専用ブランチの 1 件の commit にするようにした。`exec(register): publish response for <file>` の commit は作らない。」

### 5.8. 移行の注意

- run の途中は、統合した項目の `review` と対応結果が専用ブランチにだけあり、統合先の個票は run の終わりまで前の状態のままである。途中で確かめるときは `register branch-merge` を実行する。
- 統合のたびの出力が、`merged sync branch ...` から `left the sync branch intake of <ID> for the end of the run` に変わる。取り込みの行は run の終わりに 1 回出る。出力を読む script は直す。
- run の終わりの取り込みが失敗すると、項目はすべて成功でも終了コードが 1 になる。`register branch-merge` で取り込めば、やり直す実行は無い。
- `exec(register): publish response` の題名を `git log --grep` で探している手順は、`Register-Event: review` の行か、確認待ちの題名で探す。
- 設定の変更と、データの移行は要らない。

### 5.9. 成果物

- `cli:src/exec/run/sync-intake.ts`: 見送った取り込みを run の終わりに 1 回で行う `DeferredSyncIntake`。
- `cli:src/exec/run/register-finalize.ts`: 成功した統合の後の取り込みと派生ビューの作り直しを、post-review が無いときは見送る。
- `cli:src/exec/run/register-mode.ts`: run の終わり（例外のときも）に、ロックの中で取り込み、派生ビューを作り直す。
- `cli:src/exec/run/register-resume.ts`: 再開の前の取り込みを、その項目と依存先の記帳に絞る。
- `cli:src/exec/run/register-sync.ts`: `publishRegisterTicket` を削り、応答を遷移と同じ commit に載せる `transitionWithRegisterTicketResponse` を足した。別の個票の取り置きを戻す処理を足した。
- `cli:src/exec/run/register-core.ts`: in-place の `review` を上の関数で流し、失敗の扱いを分けた。型（`RegisterRunContext`）に見送りの受け口を足した。
- `cli:tests/src/exec/register-sync-commit-count.integration.test.ts`（新規）、`cli:tests/src/register/register-branch-merge.integration.test.ts`、`cli:tests/src/register/register-branch.integration.test.ts`、`cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`。
- 文書（日英の 4 組）: `cli:docs/ja/specdojo/guides/register-operation-guide.md`、`cli:docs/ja/specdojo/guides/branch-workflow-guide.md`、`cli:docs/ja/specdojo/references/command-reference-register.md`、`cli:docs/ja/specdojo/references/command-reference-exec.md` と、`cli:docs/en/` の同じパス。英語版の `source_hash` を、直した後の日本語版の内容で更新した。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えていない。

### 5.10. 残課題

- 1 項目だけの run と post-review を使う run は、取り込みの件数が変わらない。さらに減らすには、取り込みを統合の commit に含める案（PJR-CRMQ の残課題）か、post-review の読み先を専用ブランチにする設計が要る。
- 計測（2026-12-10 以降の取り込み 1,523 件・応答の公開 508 件）は PJR-797D と PJR-CRMQ の前の履歴を含む。今回の効き目は、複数の項目を 1 回の run で流す割合による。取り込んだ後に同じ計測で確かめる。
- `index stale-translations --strict` と、変えたファイルへの `prettier --write`、作業用のファイル `tmp/kcdx-port-tests.py`（project の worktree、未使用）の削除は、sandbox で実行が許可されなかった。整形は `npm run format:check`（cli）で、変えたファイルに指摘が無いことを確かめた（残る 1 件は変更前からの `.github/dependabot.yml`）。翻訳の古さは親の検証（`test:docs`）で確かめる。作業用のファイルは取り込みの前に消す。
- 英語版の 4 文書が変更の前に最新だったかは、この作業では確かめていない。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 「記帳の commit の題名と本文」と「日々の取り込みと更新」を直した。
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]: 「register branch-merge」の取り込む時点を直した。
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]: `exec run` の sync の場合の commit の内訳を直した。
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]: 統合先に増える commit と、取り込みの場面の表を直した。
- [[prj-0001:pjr-crmq-register-sync-merge-consolidation|PJR-CRMQ]]: 取り込みを起こす操作の一覧と、項目ごとの見送りの元。
- [[prj-0001:pjr-797d-exec-bookkeeping-commit-consolidation|PJR-797D]]: worktree モードで応答と `review` を 1 件にした元。
- [[prj-0001:pjr-sx7g-fold-exec-run-commits|PJR-SX7G]]: 応答の公開をまとめる案の出どころ。
