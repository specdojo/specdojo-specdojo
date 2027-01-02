---
specdojo:
  id: prj-0001:pjr-79r1-coordinator-folder-layout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T13:05:48Z"
---

# PJR-79R1 specdojo-specdojo を統括の置き場にし、prj-0001 を specdojo-prj-0001 の作業ツリーへ移す

## 1. 概要

specdojo-specdojo のフォルダは統括 prj-0000 のオーケストレーターの置き場にし、prj-0001 は ../specdojo-prj-0001 の作業ツリーでオーケストレーターを起動する構成に変える。0.24.0 を出す前に行う

## 2. 入力

- 利用者（indie）の依頼（2027-01-02）。0.24.0 を出す前に変える
- 確かめた事実: project/prj-0000/develop は prj-0001 の古い文書を持ち、main と共通の履歴が無い。prj-0002〜prj-0005 はすでに ../specdojo-prj-000N の作業ツリーで動いており、同じ形にできる

## 3. 完了条件

- `specdojo-specdojo` のフォルダが `project/prj-0000/develop` になり、既定の project が prj-0000 で、prj-0001〜prj-0005 を管理する宣言がある。prj-0001 の文書は持たない。履歴は書き換えない。
- `../specdojo-prj-0001` が `project/prj-0001/develop` の作業ツリーで、オーケストレーターの起動・記帳・`exec run`・文書サイトの表示・GitHub への送信の範囲の表示が動く。
- ほかの project と specdojo-cli の設定で prj-0001 の場所を指す所が、新しい場所を指す（prj-0002〜prj-0005 の側は、それぞれのオーケストレーターへ起票で頼むか、利用者の承認を得て直す）。
- 統括の `npm run docs:dev:all`（PJR-E2S4）で、管理する全 project の文書が出る。
- Git の管理外のファイル（手元の設定・実行の記録・`tmp/orchestrator/`）が失われていない。
- 元の構成へ戻す手順が書いてある。Dev Container の mount と運用メモも新しい置き方に合っている。

## 4. 作業内容

| No  | 作業                                                                     | 担当                  | 状態 | メモ             |
| --- | ------------------------------------------------------------------------ | --------------------- | ---- | ---------------- |
| 1   | 統括のブランチを用意する（main の取り込み・prj-0001 の文書の除外・設定） | specdojo-orchestrator | open | -                |
| 2   | フォルダを切り替え、prj-0001 の作業ツリーを作る                          | specdojo-orchestrator | open | 利用者の承認の後 |
| 3   | ほかの project・cli・Dev Container・運用メモの場所の指定を直す           | specdojo-orchestrator | open | -                |
| 4   | オーケストレーターを起動し直して確かめる                                 | indie                 | open | -                |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
