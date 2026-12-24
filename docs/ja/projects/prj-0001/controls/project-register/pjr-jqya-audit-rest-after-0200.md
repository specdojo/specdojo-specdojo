---
specdojo:
  id: prj-0001:pjr-jqya-audit-rest-after-0200
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:20:07Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T02:11:42Z"
  conclusion: 監査の指摘 No 11〜15・18・19 と、ロックの生存確認が 1 回の失敗で止まる件を直した。No 10 と No 11 の残りは 0.20.0 の後の候補、No 17 は文書に書き、No 20 は起きる条件が無い
  derived_from:
    - PJR-EWG0
---

# PJR-JQYA 監査の残りの指摘を直す（実行のしくみと登録簿）

## 1. 概要

3 つの監査の指摘のうち、0.20.0 の前に直さないものを仕分けて直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする（0.20.0 に入れる）。直す範囲が大きい、または既存の利用者の動きを変えるおそれがあるものは、直さずに理由を書き、0.20.0 の後に回す候補とする。指摘の詳しい内容は、登録簿の監査の個票の表にある。

- 次の指摘を 1 件ずつ、直す・直さない（理由）に分け、直すものを直してある。仕分けと結果を対応結果の表に書く。方針が要ると分かったものは直さず、選択肢とお勧めを書く。
  - PJR-EWG0 の No 10〜15・17〜20。No 10 は先に裏取りをする。
  - PJR-93PN の申し送り: ロックの heartbeat の process は、時刻の更新に 1 回失敗しただけで終わる（`cli:src/shared/cross-process-lock.ts`）。一時的な失敗では続け、持ち主が変わったか、ロックが無くなったときだけ終わるようにする。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ                           |
| --- | -------------------------------------------------- | ---- | ---- | ------------------------------ |
| 1   | 指摘を 1 件ずつ裏取りし、直す・直さないに分ける    | DEV  | done | No 10 は再開の処理まで読んだ   |
| 2   | 再現するテストを足し、直す前に落ちることを確かめる | DEV  | done | No 11〜15・18・19 と heartbeat |
| 3   | コードと、日英の文・文書を直す                     | DEV  | done | cli だけを変えた               |
| 4   | 型・整形・関係するテストを確かめる                 | DEV  | done | 全件の検査は親の検証に任せる   |

## 5. 対応結果

### 5.1. 仕分けと結果

場所は cli のリポジトリの中のパス。

| 指摘                                   | 仕分け                        | 結果または理由                                                                                                                                                                                                                              |
| -------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No 10 統合の途中で落ちたときの控え     | 直さない（0.20.0 の後の候補） | 影響は監査の見立てより小さい。詳しくは「直さなかったもの」に書く                                                                                                                                                                            |
| No 11 `FETCH_HEAD` の読み違い          | 一部を直した                  | `src/shared/register-merge.ts`: 取り込みは専用の ref へ fetch して読み、読んだ後に消す。認証の入力と時間の上限は方針が要るため直していない                                                                                                  |
| No 12 新しいロックの取り上げ           | 直した                        | 判定と rename の間の取り直しは PJR-93PN で防いである。残っていた sleep からの復帰の場合を `src/shared/cross-process-lock.ts` で直した。待つ側の確認の間が heartbeat の間隔より空いたときは、1 回だけ heartbeat 2 回分を待ってから取り上げる |
| No 13 glob の文字を含むパス            | 直した                        | `src/shared/git.ts` に `literalPathspecs` を置き、タスク・プロダクト・in-place・checkpoint・`exec handoff`・grade の stage と commit をそろえた。`--literal-pathspecs` は hook の中の git にも効くため使っていない                          |
| No 14 何も流していない段の成功         | 直した                        | 列の段で何も流さなかった `exec run`・`exec resume` は終了コード 75 の失敗にした。列の外の終了コードは変えていない                                                                                                                           |
| No 15 `exec queue cancel` の取りこぼし | 直した                        | `src/exec/queue.ts`: 取り消しを `exec/.locks/` の別のファイルに書く。予約と停止の指示の JSON は一時ファイルから置き換える                                                                                                                   |
| No 17 in-place の commit に混ざる変更  | 文書に書いた                  | `selectRegisterCommitPaths` を読み、指摘のとおりと確かめた。evidence の一覧に限ると runner の記録や hook の変更を落とすおそれがあるため、動きは変えていない                                                                                 |
| No 18 プロダクトのブランチの記録       | 直した                        | `src/exec/product-branch-records.ts`: hard link を使えないときは排他の作成で書く。壊れた記録は名前を出して読み飛ばす。使うブランチそのものの記録が壊れているときは、別のブランチへ統合しないよう止める                                      |
| No 19 古い `index.lock`                | 直した                        | `src/shared/git.ts`: `/proc` を読めない環境では、更新から 1 時間を過ぎたロックを古いとみなす。hook が十数分握ることがあるため、短くしていない                                                                                               |
| No 20 worktree の名前の重なり          | 直さない                      | 起きる条件を作れない。schema が task ID に許す記号は `-` と `_` だけで、`_` は畳まれない。残る `-` の連続の違いも、末尾の 4 文字の乱数まで一致しないと重ならない                                                                            |
| PJR-93PN の heartbeat                  | 直した                        | 一時的な失敗では続け、持ち主が変わったか、ロックか親の process が無くなったときだけ終わる                                                                                                                                                   |

### 5.2. 直さなかったもの

- No 10: 再開の処理（`src/exec/run/register-resume.ts` の `begin`）が、個票とイベントを exec ブランチの worktree から root へ写し直す。plan と result も exec ブランチにあるため、記帳は失われない。`scheduler.lock` も PJR-93PN で heartbeat つきになり、30 秒で取り直せる。残る影響は、利用者が stage していた内容の控えが OS の一時ディレクトリの `specdojo-merge-index-*/staged.patch` にしか無く、場所が案内されないことと、root に途中の merge が残りうることである。コードを読んだ確認で、動かしていない。
  - 案 1（お勧め）: stage の控えを Git の共通ディレクトリの下に置き、次の統合の前に残りを見つけて、場所と戻し方を示して止める。
  - 案 2: 次の統合の前に自動で戻す。その間に利用者が index を変えていると、混ぜるおそれがある。
- No 11 の残り: 認証の入力を止めると、端末でパスワードを入れている利用者の取り込みが失敗する。時間の上限は、遅い回線の利用者に効く。
  - 案 1（お勧め）: 端末が無い実行だけ `GIT_TERMINAL_PROMPT=0` と ssh の `BatchMode` を付ける。上限は設定にし、既定を長めにする。
  - 案 2: すべての実行に付ける。動きはそろうが、既存の利用者の動きが変わる。

### 5.3. テストと文書

- 足したテスト: `lock-heartbeat.test.ts`、`queue-cancel-race.test.ts`、`literal-pathspecs.integration.test.ts`、`product-branch-records.integration.test.ts`、`fetch-sync-branch.integration.test.ts`。`git.test.ts`・`lock-command.test.ts`・`dependency.test.ts` にも足した。
- 直したものはどれも、直す前に指摘のとおり落ち、直した後に通った。
- 1 回目の実行では、関係するテスト 5,598 件が通り、1 件（`scheduler-lock-async.test.ts` の「reports the owner periodically…」）が落ちた。偽の時計を進める間に、実時間の heartbeat がロックの時刻を戻すためと読んだ（コードからの推定で、落ちる所は再現していない）。再開の後に、テストの側で持ち主の heartbeat を止めてから時計を進める形へ直し、このファイルを 5 回続けて流して全て通った。
- 再開の後に、足したテスト 3 ファイルの `import()` の型注釈を `import type` の文に直した。`npm run lint:ts` のエラーは 0 件で、3 ファイルのテストも通った。
- `command-reference-exec`・`exec-operation-guide`・`exec-config-guide` の日英を合わせ、英語版の `translated_from` を更新した。再開の後に計算し直し、3 件とも `source_hash` が今の日本語版と一致した。

### 5.4. CHANGELOG に書く事項

- 変更: 予約の列で、何も流さなかった `exec run`・`exec resume` の段を失敗（終了コード 75）として扱う。`--if-busy skip` の段は `--if-busy wait` か `--step-continue` に変える。
- 修正: 端末の sleep からの復帰や heartbeat の一時的な失敗の後に、生きている run のロックを別の run が取り上げることがある問題。
- 修正: 列を流している間の `exec queue cancel` が消えることがある問題。
- 修正: `[`・`*` や先頭の `:` を含むファイル名で、ほかのファイルまで commit する、または commit が失敗する問題。
- 修正: 登録簿の取り込みが、エディタなどの fetch と重なると失敗することがある問題。
- 修正: プロダクトのブランチの記録が 1 件壊れているか、hard link の無い環境で、run が始まらない問題。
- 修正: macOS・Windows で、1 時間より古い `index.lock` を上限まで待つ問題。

### 5.5. 申し送り

- 監査にない点: 同期用のブランチへ書く側（`src/shared/register-branch.ts`・`src/register/branch-push.ts`）と `src/routine/sync.ts` も `FETCH_HEAD` を読む。No 11 と同じく、エディタの fetch と重なると別の commit を読みうる。直していない。
- No 13 のうち、runner が名前を付ける記録だけを扱う箇所（`trailing-records.ts`・`register-state.ts`・`run/job.ts` など）の diff と commit は、そのままにした。glob の文字が入らないためである。
- 列を流している途中で specdojo を更新すると、古い版の runner は新しい版の `exec queue cancel` に気づかない。更新の前に列を止める。
- `.github/dependabot.yml` は、この変更の前から整形の検査に合っていない。変えていない。
- 作業用の `tmp/pjr-jqya/edit.mjs`（未使用）は、削除が許可されず残っている。commit の対象には入らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ewg0-audit-0200-exec-git|PJR-EWG0 0.20.0 の前の監査 1: 実行の仕組みと git の操作]]
- [[prj-0001:pjr-93pn-fix-exec-locks|PJR-93PN]]
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
