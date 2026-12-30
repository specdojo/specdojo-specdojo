---
specdojo:
  id: prj-0001:pjr-j6zz-release-0231
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-30T09:37:21Z"
  due_on: null
---

# PJR-J6ZZ v0.23.1 を公開できる状態にし、公開の後を確かめる

## 1. 概要

不具合の直し 6 件と記録の軽量化を 0.23.1 として出す。手元の準備と検査まで進め、送信と公開は承認を得る

## 2. 入力

- 2026-12-30 に indie が、記録の軽量化を 0.23.1 に含めて早く出すことを勧めた。送信と公開は改めて伺う
- 入れるもの: PJR-TP6W・PJR-A8ZF・PJR-CRHE・PJR-AA2K・PJR-D0AA・PJR-M35W・PJR-A13V・PJR-WTPW・PJR-VFGP・PJR-N2Q8・PJR-2GE9
- 手順は skill の prj-0001-release。merge・タグ・npm の公開は indie が行う

## 3. 完了条件

- 版と変更履歴が 0.23.1（docs-lint は 0.10.2）で、入れた変更と差分が合う
- 公開前の検査（`check:release`）と依存の検査、GitHub と同じ条件の検査が成功している
- パッケージの新規の導入と、0.23.0 からの更新が成功し、移行の注意とお知らせが出る
- 送信・PR・公開が承認を得て済み、npm の版を確かめ、`main` を `develop` へ取り込んである

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 版と変更履歴を書いて検査する                 | PM   | open | -    |
| 2   | パッケージで導入・更新・直した動きを確かめる | PM   | open | -    |
| 3   | 送信・PR・公開の承認を得て進める             | PM   | open | -    |
| 4   | 公開の後の確かめと取り込みを行う             | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
