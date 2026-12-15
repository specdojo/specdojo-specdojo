---
specdojo:
  id: prj-0001:pjr-nbs8-grade-parallel-graders
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-15T12:44:18Z"
---

# PJR-NBS8 grade run で複数の文書を評価役を振り分けて並べて評価できるようにする

## 1. 概要

grade run は project ごとに 1 本ずつ文書を順に評価するため、26 文書で約 2.5 時間かかった。1 つの run の中で評価役（claude・codex・agy）を振り分けて並べ、結果の書き込みだけを順にする

## 2. 入力

- 2026-12-15、indie の依頼: grade を claude 3・codex 1・agy 2 で並べて早く終わらせたい。今の CLI は project の grade のロックで直列になり、agy の同時実行は exec-defaults で 1 のため、そのままではできなかった
- 1 文書あたり codex（sol-review-executor）で約 6 分かかった（run kata-cbt-k-and-592z-grade）

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
