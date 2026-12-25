---
specdojo:
  id: prj-0001:pjr-19y8-audit-grade-kata-update-spec-conformance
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
  registered_at: "2026-12-25T15:29:19Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: audit
---

# PJR-19Y8 採点・型・更新・文書サイトの、文書と実装の食い違いを監査する

## 1. 概要

リファレンス・ガイド・外部仕様の約束を実装と照らす。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 対象: 採点（`grade`）、文書の索引と参照、型の扱い（`kata`・`catalog`）、更新（`update`）、文書サイトと文書の検査の package。
- コマンドリファレンス・ガイド・外部仕様の約束と、実装・`--help` の食い違いを、両方の場所とともに挙げてある。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md`・ほかの個票は変えない。書くのは本書の対応結果だけとする。
- 見つけたものは、場所（ファイルと行、または章）・起きること・再現の手順・重さ・直し方の案を表にする。実際に確かめたものと、読んで推測したものを分ける。
- 開いている登録簿の項目・本文に明示した未決と重なるものは、重なると書く。言い回しの好みは挙げない。
- 重いもの（記録を失う・二重に動く・誤って成功とする・利用者の編集を失うなど）は、再現の手順と期待する結果を書いてある。再現そのものはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
