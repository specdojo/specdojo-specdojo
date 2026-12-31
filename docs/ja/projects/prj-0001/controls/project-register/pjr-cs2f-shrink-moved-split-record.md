---
specdojo:
  id: prj-0001:pjr-cs2f-shrink-moved-split-record
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2026-12-31T05:51:45Z"
  due_on: null
  completed_at: "2026-12-31T07:38:49Z"
  conclusion: PJR-2BMJ を要点と参照先だけにし、PJR-36QG・PJR-6FV5 の URL 11 件を直した
  derived_from:
    - PJR-2BMJ
  commit_type: docs
---

# PJR-CS2F research へ移した記録を要点と参照先だけにし、参照の URL を直す

## 1. 概要

リポジトリの分割の記録（PJR-2BMJ）の全文を specdojo-research へ移したため、個票を要点と参照先だけにする。research の文書が docs/ja へ移るため、PJR-36QG・PJR-6FV5 の URL も直す

## 2. 入力

- indie の判断（2026-12-31）。research は specdojo-specdojo の中身を軽くする意味もあって作ったため、元の記録の本文を移す。PJR-6E75 の「元の記録は動かさない」という前提を、PJR-2BMJ については変える
- 着手の条件: specdojo-research の main に、docs/ja への移動（prj-0005:PJR-S42F）と移した記録（prj-0005:PJR-JDT1）が入り、公開されていること。先に行うと、公開された場所から読めない期間ができる
- main への取り込みは indie が行う

## 3. 完了条件

- PJR-2BMJ の個票には、要点・移した先（`specdojo-research` の `repository-split-record-2026-12.md` と `repository-split-2026-12.md`）・縮める前の全文（commit を固定した GitHub の URL）だけが残っている。「フォローアップ」のうち、不具合がさらに見つかったときの扱いは、今の置き場に合わせて残してある
- PJR-36QG と PJR-6FV5 にある `specdojo-research` の `main` の URL 11 件が、`docs/ja/` の下のパスに直っている
- 直した URL と、縮める前の全文の URL が、ログインなしで開ける
- 縮める前の PJR-2BMJ の「メモ」と「背景・文脈」が、`main` の移した文書に漏れなくある（prj-0005:PJR-JDT1 の突き合わせの後に、元の個票が変わっていない）
- 公開していないリポジトリの名前と中身を、新しく書いていない

## 4. 作業内容

| No  | 作業                              | 担当 | 状態 | メモ                                                                 |
| --- | --------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | PJR-2BMJ を要点と参照先だけにする | PM   | done | `specdojo-research` の `main` に移した文書が入った後に行う           |
| 2   | PJR-36QG・PJR-6FV5 の URL を直す  | PM   | done | `main` に `docs/ja` への移動が入った直後に行う。入る前に直すと切れる |

## 5. 対応結果

2026-12-31 に、`specdojo-research` の `main`（`9f08857`）に移した文書が入ったことを確かめてから行った。

- PJR-2BMJ を、要点・移した先・縮める前の全文への参照だけにした（約 38 KB から約 3 KB）。縮める直前の個票は、固定した `a2f102164` と同じ内容で、prj-0005:PJR-JDT1 の突き合わせの後に変わっていない。
- PJR-36QG の 9 件と PJR-6FV5 の 2 件の URL を、`docs/ja/` の下のパスに直した。
- 3 つの個票にある GitHub の URL 16 件が、すべてログインなしで開けることを確かめた。
- 新しく書いた名前は、公開のリポジトリだけである。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2bmj-repository-split-record|PJR-2BMJ]]・[[prj-0001:pjr-36qg-competitive-landscape-and-release|PJR-36QG]]・[[prj-0001:pjr-6fv5-adoption-value-critical-review|PJR-6FV5]]: 直した個票。
- [[prj-0001:pjr-6e75-research-project|PJR-6E75]]: research を作った項目。「元の記録は動かさない」という前提を、PJR-2BMJ について変えた。
- prj-0005:PJR-S42F・prj-0005:PJR-JDT1: research の側の作業。
