---
specdojo:
  id: prj-0001:pjr-ct5q-common-main-branch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-30T02:15:41Z"
  derived_from:
    - PJR-KD66
---

# PJR-CT5Q 共通の土台を置く main を作り、project のブランチを main から分ける形にする

## 1. 概要

specdojo-specdojo に main が無く、prj-0003 などが prj-0001 の文書と登録簿を抱えている。共通の設定だけの main を作り、各 project は自分の文書だけを持つようにする

## 2. 入力

- indie の指摘（2026-12-30）。「mainに共通環境を設定しておいて、mainからブランチを切るほうがいいのでは？prj-0003はprj-0003のregisterだけ管理すればいいのでは？」
- git-branching-standard は、main に共通の土台を置き、2 つ目以降の project も main から分けると定めている
- 2026-12-30 の時点で、prj-0003 の develop は 33,735 ファイルのうち 33,470 が prj-0001 の文書である。prj-0003 自身は 146、共通の設定などは約 110
- main は prj-0001 の履歴とは別に始める。prj-0001 から枝分かれさせて文書を消すと、main を取り込んだときに prj-0001 の文書まで消えるためである
- 保護された設定を含むため、オーケストレーターが行い、main の作成・取り込み・送信は indie の承認を得る

## 3. 完了条件

- 共通・prj-0001 固有・prj-0003 固有に分けたファイルの一覧と、分け方の理由があり、indie が確かめている
- 写しの上で、main の作成、prj-0001 と prj-0003 の develop への取り込み、prj-0003 からの prj-0001 の文書の削除、main からの新しい project の作成を通しで試し、どの project の文書も失われないことを確かめてある
- `main` があり、共通の設定だけが入っている。project の文書と登録簿は入っていない
- prj-0001 と prj-0003 の develop が main を取り込んでいて、共通の設定を main で 1 回直せば、どちらにも merge で入る
- prj-0003 の develop に prj-0001 の文書が無く、`config show`・`doctor`・`register build`・`catalog validate`・`exec run --register` が動く。prj-0001 への参照は `external_projects` で解決できる
- prj-0001 の登録簿の同期・`exec run`・定期実行・文書のサイトの公開と、別の workspace からの起票が、今までどおり動く
- 共通の設定を直す場所と、各 project への取り込み方が、運用メモにある
- prj-0000 と prj-0002 を同じ形にする手順が書いてある。prj-0002 への適用は、時期を indie が決める

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                            |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------------- |
| 1   | 共通と固有を分け、写しの上で通しで試す         | PM   | open | -                               |
| 2   | 一覧と差分を確かめて承認する                   | PO   | open | 保護された設定を含む            |
| 3   | main を作り、prj-0001 と prj-0003 に取り込む   | PM   | open | GitHub への送信は別に承認を得る |
| 4   | 動きを確かめ、運用メモと PJR-5Z9C の手順を直す | PM   | open | -                               |
| 5   | prj-0000 と prj-0002 を同じ形にする            | PM   | open | prj-0002 は時期を見る           |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
