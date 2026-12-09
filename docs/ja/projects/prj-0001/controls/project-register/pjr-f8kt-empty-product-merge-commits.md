---
specdojo:
  id: prj-0001:pjr-f8kt-empty-product-merge-commits
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-09T12:04:48Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-4FZY
---

# PJR-F8KT cli を変えない run でも specdojo-cli の develop に空の merge が入る

## 1. 概要

SPL-06。cli を変えない exec run --register でも、specdojo-cli の develop に中身の無い merge の commit が入る（例: 6b0cbb4・539264b）

## 2. 入力

- productMergeState は祖先のブランチの merge を飛ばす。原因の確かめ方と直し方の案（merge-tree の tree が統合先と同じなら merge しない）は 4FZY の対応結果にある
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 例に挙がった `cli:6b0cbb4`・`cli:539264b` がなぜ cli の develop に入ったかを、それぞれの親・プロダクトのブランチの起点・統合先の位置から確かめ、原因を個票の対応結果に書いている。`productMergeState` が祖先のブランチの merge を飛ばすのに入った理由を含める。
- cli を変えない `exec run --register` では、プロダクトのリポジトリの統合先に、tree の変わらない merge の commit が入らない。直し方は、merge の前に `git merge-tree` の結果の tree が統合先の tree と同じなら merge しない形を基本とし、原因に合わせて変えてよい。
- cli を変える run の統合と、統合先の取り込み（`merge integration target before resume` など）の既存の動きは変えない。
- 中身の無い merge を飛ばす場合と、中身のある merge を行う場合の両方をテストで確かめている。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業                                                                        | 担当                  | 状態 | メモ                       |
| --- | --------------------------------------------------------------------------- | --------------------- | ---- | -------------------------- |
| 1   | 6b0cbb4・539264b の入り方を履歴で確かめ、原因を書く                         | executor              | open | -                          |
| 2   | 中身の無い merge を入れないように直し、テストを足す                         | executor              | open | -                          |
| 3   | feature ブランチを cli の develop へ取り込み、cli を変えない run で確かめる | specdojo-orchestrator | open | 次の cli を変えない run で |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
