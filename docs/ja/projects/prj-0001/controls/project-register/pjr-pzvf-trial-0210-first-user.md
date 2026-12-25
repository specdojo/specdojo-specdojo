---
specdojo:
  id: prj-0001:pjr-pzvf-trial-0210-first-user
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
  registered_at: "2026-12-25T15:18:57Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: trial
---

# PJR-PZVF 0.21.0 を、初めての利用者として公開の文書だけで通す

## 1. 概要

npm から入れ、Quick Start どおりに日本語と英語で進めて、食い違いを挙げる。直しはしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- 見つけたものを直すかは、朝に indie が決める
- オーケストレーターの用意した資料（2026-12-26）: 作業ツリーの `project/tmp/materials/` にある。`diff-src.patch`・`diff-tests.patch`・`diff-packages-tools-ci.patch`（0.20.0 から 0.21.0 の差分）、`changed-files.txt`、`commits.txt`、`changelog.md`、`release-facts.md`（GitHub Actions・npm・日英のファイル数）、`trial-ja.log`・`trial-en.log`（npm の 0.21.0 を空のリポジトリに入れて通した記録）。git 管理外なので、参照先として本文に書くときはファイル名だけを書く
- executor の権限では、別のリポジトリの Git の履歴・`npm install`・`gh`・作業ツリーの外の一時の場所は使えない。資料と現在のコードで調べ、足りないものを理由に途中で止めない
- 再現が要るものは、手順と期待する結果を書いて「再現は未実施」とする。オーケストレーターが後で確かめる

## 3. 完了条件

- 公開した README・Quick Start・環境の準備ガイド（`cli` の `v0.21.0` と同じ内容の文書）を、初めての利用者として日本語と英語のそれぞれで頭から読み、`trial-ja.log`・`trial-en.log` の実際のコマンドと表示に照らしてある。
- 案内と実際の表示・コマンド・ファイル名の食い違い、詰まる所、順番が分からない所、説明の無い用語、英語の設定で日本語が出る所を挙げてある。
- 前の通しの確かめ（PJR-AW40）で見つかって直したものが、直っているかを確かめてある。
- 記録に無くて確かめられない段（対話での `init`、agent の起動など）は「未確認」と書く。
- 調べるだけで、コード・文書・設定・`CHANGELOG.md` は変えない。書くのは本書の対応結果だけとする。見つけたものは、場所・起きること・重さ・直し方の案を表にし、実際に確かめたものと推測を分ける。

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
