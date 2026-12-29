---
specdojo:
  id: prj-0001:pjr-wnf1-recheck-git-config-before-commit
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
  registered_at: "2026-12-29T00:09:01Z"
  due_on: "2027-01-12"
  derived_from:
    - PJR-K34B
    - PJR-2R1E
---

# PJR-WNF1 各 run が commit と統合の直前に、Git の設定を比べ直す

## 1. 概要

並行する別の run や agent が書いた設定を、その run の Git が使う前に見つける

## 2. 入力

- PJR-2R1E の対応結果の案 B。0.22.4 で、設定の変化を見つけた後に Git を流さない直しが入っている（PJR-VFCR・PJR-0YV8）

## 3. 完了条件

- 各 run が commit の直前と統合の直前に、起動前の設定と比べ、変わっていれば Git を流さずに止まる
- 並行する run の普通の操作と、利用者の普通の設定の変更で、どう振る舞うかが決まっていて、テストとガイド（日英）にある
- 増える時間を測り、対応結果に書いてある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 比べ直しを入れ、テストと説明を足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
