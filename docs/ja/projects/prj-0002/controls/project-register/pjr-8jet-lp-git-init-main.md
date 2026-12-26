---
specdojo:
  id: prj-0002:pjr-8jet-lp-git-init-main
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T08:28:49Z"
---

# PJR-8JET LP の始め方を git init -b main と最初の commit に直す

## 1. 概要

LP の始め方は git init -b develop で始めている。main に最初の commit を置き、統合ブランチ project/prj-0001/develop をオーケストレーターとの対話で作る流れに、日英の手順と説明をそろえる。prj-0001 の PJR-F7A7 の決定を待つ

## 2. 入力

- 利用者の承認（2026-12-26）: git init -b main で始め、最初の commit は利用者が行い、統合ブランチはオーケストレーターとの対話で作る
- 先に決まるべき項目: prj-0001 の PJR-F7A7。prj-0002 の設定に prj-0001 が無く、`depends_on` には書けない
- 確認（2026-12-26、specdojo 0.21.0）: main で init・commit した後、brief が案内する git branch project/prj-0001/develop で作れ、起票まで通った
- LP の今の手順は init の後に commit が無く、commit は後の「repos をつなぐ」手順にある。最初の commit をオーケストレーターの起動の前へ移す必要がある

## 3. 完了条件

- prj-0001 の PJR-F7A7 が決まり、手順がその決定に合っている。違う決定になったときは、この項目を直してから始める。
- 日英の LP の導入の手順が `git init -b main` になり、オーケストレーターの起動の前に最初の commit がある。
- 統合ブランチ `project/prj-0001/develop` をオーケストレーターとの対話で作ることが、「会話で始める」と「コマンドで始める」の両方の手順から分かる。
- LP に `git init -b develop` と、記帳が `develop` に入るという説明が残っていない。`landing-page` 側の統合先の説明は変えない。
- 公開中の specdojo で、LP の手順を上から順に使い捨てのリポジトリで試し、起票まで進める。
- specdojo-lp の検査とビルドが通り、日英の画面で表示を確かめる。`CHANGELOG.md` に書く。

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ                 |
| --- | ------------------------------------------- | ---- | ---- | -------------------- |
| 1   | PJR-F7A7 の決定と公開中の版の動きを確かめる | DEV  | open | 決定の前には始めない |
| 2   | 日英の手順と説明を直す                      | DEV  | open | -                    |
| 3   | 手順を通しで試し、検査と表示を確かめる      | DEV  | open | -                    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
