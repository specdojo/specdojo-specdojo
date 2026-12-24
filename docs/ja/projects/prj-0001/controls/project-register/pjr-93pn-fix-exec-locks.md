---
specdojo:
  id: prj-0001:pjr-93pn-fix-exec-locks
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:18:29Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T01:12:35Z"
  conclusion: 監査の指摘 No 4・6・7 を直した。統合のロックに生存確認を付け、自分の stash だけを扱い、hook の失敗を取り合いと取り違えない。生存確認が 1 回の失敗で止まる件は PJR-JQYA で直す
  derived_from:
    - PJR-EWG0
---

# PJR-93PN ロック・stash・hook の失敗の取り違えを直す

## 1. 概要

監査で見つかった、統合のロックの二重取得、他人の stash の取り込み、hook の失敗の誤判定を直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-EWG0 である。

- No 6: 統合に使う `scheduler.lock` を、ほかの長いロックと同じく heartbeat つきにし、生きている持ち主のロックを取り上げない。取り上げと解放で持ち主を確かめる。待ちの上限を、正常な統合の長さに合わせる。
- No 4: 自分が作った stash だけを apply・drop する。`git stash push` が何も保存しなかったときと、間に別の stash が積まれたときに、他人の stash に触れない。
- No 7: hook の失敗を index.lock の取り合いと誤って判定しない。hook の出力に index.lock の文字があっても、やり直さずに hook の失敗として返す。本当の取り合いは今までどおり待つ。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                             |
| --- | ------------------------------------------------------ | ---- | ---- | ------------------------------------------------ |
| 1   | 3 件の再現テストを足し、直す前に失敗することを確かめる | DEV  | done | 3 件とも再現した                                 |
| 2   | No 6: `scheduler.lock` を heartbeat つきにする         | DEV  | done | 取り上げと解放で持ち主を確かめる                 |
| 3   | No 4: 自分の stash だけを apply・drop する             | DEV  | done | message の一意の印で探す                         |
| 4   | No 7: hook の失敗を取り合いと分ける                    | DEV  | done | 本当の取り合いは今までどおり待つ                 |
| 5   | 画面の文と日英のガイドを合わせる                       | DEV  | done | 英語版 3 件の `translated_from` を更新           |
| 6   | 全件の検証                                             | DEV  | done | 関係するテストは実施済み。全件は親の検証に任せる |

## 5. 対応結果

監査の No 4・6・7 は、いずれも直す前のコードでテストが失敗して再現し、直した後に通った。変更はすべて cli のリポジトリにある。

### 5.1. 実施内容

- No 6（`src/exec/events.ts`、`src/shared/cross-process-lock.ts` と呼び出し元 9 ファイル）
  - `scheduler.lock` を、ほかの長いロックと同じ heartbeat つきのロックに置き換えた。解放は token が一致するときだけ行う。
  - 取り上げは一度に 1 プロセスに限り、直前に古さを確かめ直す。この変更は、同じ関数を使うほかのロックにも効く。
  - `--lock-stale-ms` に短い値を渡しても、生きている持ち主からは取り上げない。heartbeat のない旧版のロックは、従来どおり 5 分待つ。
  - runner の待ちの上限を 10 秒から、`run.git_index_lock_wait_seconds` に 20 分を足した長さ（既定 40 分）へ変えた。30 秒ごとに経過と持ち主を出す。
  - 同じ process が持つロックを同期で待つと解放できないため、その場合はすぐ失敗させる。
- No 4（`src/exec/repo-integration-sync.ts`）
  - stash の message に一意の印を入れ、先頭ではなく印で探す。何も保存されなかったときは、作業ツリーも他人の stash も変えずに止まる。
  - drop の直前に別の stash が積まれて番号がずれたときは、git の出力で気づき、元の message で戻してから消し直す。
- No 7（`src/shared/git.ts`、`src/shared/commit-rollback.ts`）
  - 取り合いの判定を、行頭が `fatal:` か `error:` の行に限った。
  - hook の中の git が同じ行を出した場合も、`commit`・`checkout`・`switch` は終了コード、`merge` は git の締めの行で hook の失敗と見分ける。
  - 監査の案にあった「ロックのファイルが実在するときだけやり直す」は採らなかった。失敗の直後にロックが解放されると、本当の取り合いをやり直せなくなるためである。

### 5.2. テストと文書

- 足したテスト: `scheduler-lock-owner.test.ts`、`repo-integration-sync-stash.integration.test.ts`、`git-hook-lock.integration.test.ts`。
- `Another git process seems to be running` の案内だけで取り合いとみなす既存のテストは、期待を逆に改めた。git は必ず `fatal:` の行に続けてこの案内を出す。
- `exec-config-guide`・`exec-worktree-guide`・`exec-operation-guide` の日英と、`ifx-cmd-git-cli` を合わせた。

### 5.3. CHANGELOG に書く事項

- 統合の途中で scheduler lock を別の process が取り上げることがある問題と、待ちが 10 秒で切れて統合が失敗する問題を直した。
- 再開の前の同期が、利用者や並行の run の stash を取り込んで消すことがある問題を直した。
- hook の出力に `index.lock` があると、hook の失敗を取り合いと誤って最大 20 分やり直す問題を直した。

### 5.4. 申し送り

- `exec claim` などの `--lock-timeout-ms` の既定（10 秒）は変えていない。安定コマンドの既定値の変更は互換の検査で破壊的変更になる。統合中に手で実行すると 10 秒で失敗しうるため、ガイドに値を延ばすよう書いた。既定を変えるかは判断が要る。
- `pull --rebase` と `worktree add` は hook の失敗を見分ける対象に入れていない。その hook の中の git が `fatal: Unable to create '.../index.lock'` を行頭に出した場合だけ、今も取り合いとしてやり直す。
- 監査にない点: heartbeat の process は、時刻の更新に 1 回失敗しただけで終了する（`src/shared/cross-process-lock.ts`）。一時的な失敗でも、30 秒後に生きている持ち主のロックが古く見える。コードを読んだだけで、再現はしていない。直していない。
- 作業用の `tmp/pjr-93pn/`（`probe.mjs`・`edit.py`、どちらも未使用）は、削除が許可されず残っている。commit の対象には入らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ewg0-audit-0200-exec-git|PJR-EWG0 0.20.0 の前の監査 1: 実行の仕組みと git の操作]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
