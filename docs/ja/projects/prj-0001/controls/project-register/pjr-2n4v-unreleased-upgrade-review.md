---
specdojo:
  id: prj-0001:pjr-2n4v-unreleased-upgrade-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-26T13:50:32Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: 実物での更新の試行は 1 件もできなかった。executor の sandbox が mkdir・mktemp・git init・作業ツリーの外への cd・npm pack・今の統合先の版の CLI の起動を拒むため。公開版 0.21.0 と cli の build の差分とソースを読み、問題 8 件（中 3・低 5、すべて動かしていない…"
  commit_type: docs
  commit_scope: release
---

# PJR-2N4V 0.21.0 からの更新を、公開の前に実物で試す

## 1. 概要

公開済みの版で作った環境を次の版へ更新し、壊れる所と手で行うことを調べる

## 2. 入力

- indie が 2026-12-26 夜に、朝まで自律的に進めることを任せた。その範囲でオーケストレーターが起票した

## 3. 完了条件

- 公開済みの 0.21.0 で作った環境（日本語・英語、Dev Container の preset の 3 種、`develop` で始めたものと `main` で始めたもの、sync の有無）を、今の統合先の版へ更新したときの動きを試してある。
- `update` の案内と差分、`doctor`、`exec validate`、`register` の記帳、`orchestrator brief` が、更新の前後で壊れないことを確かめてある。
- 利用者が手で行うことの一覧と、変更履歴の「移行の注意」に足りないものを書いてある。
- 忖度なしに評価する。問題は 1 件ずつ、重さ・場所・起きる条件・確かめ方（コードを読んだ、動かした）・直し方のお勧めを表に書く。確かめていない見込みは、そう書く。問題が無い所を無理に挙げない。
- 直しは行わない。個票のほかのファイルは変えない。起票の候補を、重い順に書く（起票はしない）。
- 動かして確かめるときは、一時のリポジトリだけを使う。push・公開・利用者の設定の変更はしない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 差分と根拠を集める               | QA   | open |      |
| 2   | 確かめて、問題を重い順にまとめる | QA   | open |      |
| 3   | 対応結果に書く                   | QA   | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
