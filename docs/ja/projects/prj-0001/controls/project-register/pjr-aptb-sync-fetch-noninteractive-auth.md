---
specdojo:
  id: prj-0001:pjr-aptb-sync-fetch-noninteractive-auth
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T13:20:01Z"
  due_on: "2027-01-05"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-jqya-audit-rest-guard]] の No 11 の残りの案 1
