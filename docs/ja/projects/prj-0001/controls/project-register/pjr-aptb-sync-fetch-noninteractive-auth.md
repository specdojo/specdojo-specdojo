---
specdojo:
  id: prj-0001:pjr-aptb-sync-fetch-noninteractive-auth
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
  registered_at: "2026-12-24T13:20:01Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T20:59:22Z"
  conclusion: 専用ブランチの取り込みは、端末の無い実行で認証の入力を待たずに失敗し、時間の上限（既定 600 秒）でも止まる
  derived_from:
    - PJR-JQYA
  commit_type: fix
  commit_scope: register
---

# PJR-APTB 端末の無い実行の同期で、認証の入力待ちを止め、時間の上限を設ける

## 1. 概要

cron などの端末の無い実行で同期の fetch が認証の入力を待ち続けないようにし、時間の上限を設定にする

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-JQYA No 11 の残りの案 1: 端末が無い実行だけ `GIT_TERMINAL_PROMPT=0` と ssh の BatchMode を付ける。上限は設定にし、既定を長めにする

## 3. 完了条件

- 登録簿などの同期用ブランチの取り込み（`cli:src/shared/register-merge.ts` の fetch）を、端末の無い実行（cron・CI・裏で動く処理など）で流すときは、`GIT_TERMINAL_PROMPT=0` と ssh の `BatchMode` を付け、認証の入力を待って止まらない。失敗したときは、認証が要ることが分かる文を出す。
- 端末のある実行では今までと同じく入力できる。端末の有無を何で判定するかと理由を、対応結果に書く。
- 利用者が `GIT_SSH_COMMAND` や `core.sshCommand` を設定しているときは、その指定を壊さない。ssh でないコマンドには `BatchMode` を付けない。すでに同じ扱いをしている `cli:src/orchestrator/attach-fetch.ts` と処理を共有し、attach の動きは変えない。
- fetch の時間の上限を設定で変えられる。既定は遅い回線でも普通は当たらない長めの値とし、値と理由を対応結果に書く。上限に当たったときは、何秒で止めたかと、設定のキーを示す。止めた後に子のプロセスとロックが残らない。
- 設定のキーは既存の同期の設定の形に合わせ、schema・検証・設定リファレンスをそろえる。
- 同期用のブランチへ書く側が `FETCH_HEAD` を読む件は、この項目では直さない。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                           |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 取り込みの `fetch` と `ls-remote` を対象にした |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 再現テストを先に足した                         |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証で確かめる               |

## 5. 対応結果

### 5.1. 実施内容

- 取り込みでリモートと通信する Git を、新しい `cli:src/shared/git-network.ts` に通した。対象は `cli:src/shared/register-merge.ts` の `fetch` と、routine のブランチの有無を見る `ls-remote`。`ls-remote` も同じ認証で止まるため含めた。
- 端末の無い実行では `GIT_TERMINAL_PROMPT=0` と ssh の `BatchMode` を付ける。認証で失敗したら、認証が要ること、端末が無いこと、用意するものを示す。
- 環境を作る処理は `cli:src/orchestrator/attach-fetch.ts` から移して共有した。中身は変えていないため、attach の動きと、`GIT_SSH_COMMAND`・`core.sshCommand`・ssh でないコマンドの扱いは今までと同じ。

### 5.2. 端末の有無の判定

`/dev/tty` を開けて、自分のプロセスグループが端末の前面にあるときだけ、端末があるとする。環境変数 `CI` があれば端末は無いとする。Windows は標準入力が端末かどうかで決める。

- Git と ssh は標準入力ではなく `/dev/tty` から読む。標準入力で決めると、`echo x | specdojo ...` のように今は入力できる使い方を壊す。
- `specdojo ... &` では `/dev/tty` を開けるが、読むとプロセスが止まる。前面かどうかも見ないと、裏で動く処理の入力待ちが残る。

### 5.3. 時間の上限

- キーは `projects.<project-id>.sync.fetch_timeout_seconds`。1〜86400 の整数で、Git 1 回ごとに当てる。端末のある実行にも当てる。
- 既定は 600 秒。普段の取り込みは差分だけで数秒で終わる。初回の取り込みや遅い回線でも普通は当たらず、無人の実行が夜通し止まることも防げる長さとした。
- 上限に当たると、止めた秒数と設定のキーを示して失敗する。
- `spawnSync` の `timeout` は git だけを止めて ssh などを残すため、監視役の子プロセスから子孫ごと止める。先に SIGTERM を送って Git に自分のロックを消させ、2 秒で終わらなければ SIGKILL を送る。その後に共通ロックを放す。

### 5.4. テスト

| テスト                                                                | 直す前                                         | 直した後 |
| --------------------------------------------------------------------- | ---------------------------------------------- | -------- |
| 端末の無い取り込みが ssh に `BatchMode` を渡し、認証が要ることを示す  | 失敗（`BatchMode` が無く、一般の失敗の文だけ） | 成功     |
| 応答しないリモートを 1 秒の上限で止め、子のプロセスとロックを残さない | 失敗（子が終わる 20 秒まで待った）             | 成功     |

- 上の 2 件は `cli:tests/src/register/fetch-sync-unattended.integration.test.ts`。
- `cli:tests/src/shared/git-network.integration.test.ts` は新しい部品のテストで、疑似端末の前面では入力が ssh に届き、裏では求めないことと、SIGTERM を無視する子孫も止まることを確かめる。
- 設定の検証と schema のテストにも、受け付ける値と拒む値を足した。
- `cli:tests/src/register/fetch-sync-branch.integration.test.ts` は、`fetch` の直後に割り込む位置を新しい関数へ合わせた。

### 5.5. 文書

- 設定リファレンスは日英とも、キーと、端末の有無での動きを足した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml` の認証と時間の上限の記述を実装に合わせた。英語版は無い。

### 5.6. CHANGELOG に書く事項

- 追加: `sync.fetch_timeout_seconds`（既定 600 秒）。専用ブランチの取り込みで、リモートと通信する Git の時間の上限を設定できる。上限に達すると、子のプロセスごと止めて失敗する。
- 修正: cron・CI・バックグラウンドなど端末の無い実行で、専用ブランチの取り込みが認証の入力を待って止まることがある問題。入力を求めず、認証が要ることを示して失敗する。

### 5.7. 残課題

- 専用ブランチへ書く側（`--commit` の記帳、`register branch-push`・`branch-refresh`、`cli:src/routine/sync.ts`）の通信には、この扱いが当たらない。無人の実行でも記帳するため、同じ理由で止まりうる。`FETCH_HEAD` の件と合わせて別の項目で直すかを決める。
- macOS と Windows の実機では確かめていない。
- 保護された設定の変更は要らない。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-jqya-audit-rest-after-0200]] の No 11 の残りの案 1
