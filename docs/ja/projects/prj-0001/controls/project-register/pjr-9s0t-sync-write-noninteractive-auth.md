---
specdojo:
  id: prj-0001:pjr-9s0t-sync-write-noninteractive-auth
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
  registered_at: "2026-12-24T22:15:12Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-APTB
  commit_type: fix
  commit_scope: register
---

# PJR-9S0T 専用ブランチへ送る側の通信でも、認証の入力待ちを止め、時間の上限を当てる

## 1. 概要

端末の無い実行の記帳と routine の同期が、認証の入力を待って止まることがあるのを直す

## 2. 入力

- 2026-12-25 に indie が、昼まで自律的に進めることを指示した。起票の候補のうち、方針の判断が要らない不具合として扱う
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- 専用ブランチへ書く側でリモートと通信する Git（`cli:src/shared/register-branch.ts` と `cli:src/routine/sync.ts` の fetch・push など、`--commit` の記帳・`register branch-push`・`register branch-refresh`・routine の同期が通る所）を洗い出し、PJR-APTB の `cli:src/shared/git-network.ts` を通してある。
- 端末の無い実行では認証の入力を待たずに、認証が要ることを示して失敗する。端末のある実行では今までと同じく入力できる。
- 時間の上限は既存の `sync.fetch_timeout_seconds` を使えるかを先に確かめる。push にも当てるなら名前と説明が合うかを決め、理由を対応結果に書く。設定のキーは増やさないことを優先する。
- push を途中で止めたとき、手元の commit が失われず、次の記帳で送り直せることをテストで確かめている。送れたかどうかが分からない場合の扱いも対応結果に書く。
- `FETCH_HEAD` を読む件は、この直しと同じ行を触るときだけ直す。触らないなら対応結果に残す。
- 直す範囲の外で見つけたものは直さず、対応結果に挙げる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある日本語の文書を直したら、対応する英語版も同じ箇所を訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。
- 保護された設定の変更が要るときは、書き換えずに案を対応結果に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-aptb-sync-fetch-noninteractive-auth]]
