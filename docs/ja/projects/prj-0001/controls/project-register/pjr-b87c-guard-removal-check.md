---
specdojo:
  id: prj-0001:pjr-b87c-guard-removal-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-29T00:09:06Z"
  due_on: "2027-01-19"
  derived_from:
    - PJR-K34B
---

# PJR-B87C stash の比較と core.fsmonitor の無効化を、やめてよいか確かめる

## 1. 概要

守りの 4 種類に当たらない、またはほかの守りと重なる見込みの 2 つを、コードとテストで確かめる

## 2. 入力

- 確かめることは PJR-C1BV の対応結果の「やめてよいもの」

## 3. 完了条件

- stash を使って commit の対象の確かめを回り込む経路があるか、止まった後の別のプロセスで `core.fsmonitor` だけを切る意味が残るかを、コードとテストの根拠で書いてある
- それぞれ、やめる・残すの勧めと理由がある。変えるのはこの個票だけ。検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ |
| --- | ------------------ | ---- | ---- | ---- |
| 1   | 2 つの守りを調べる | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
