---
specdojo:
  id: prj-0001:pjr-rs27-bump-specdojo-0235
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2027-01-01T09:55:52Z"
  derived_from:
    - PJR-JTBS
---

# PJR-RS27 specdojo を 0.23.5 に上げ、オーケストレーターの起動に権限の設定を渡す

## 1. 概要

公開した 0.23.5 と docs-site 0.13.4 を使うようにし、doctor が知らせる orch:opus・orch:opus:attach の --settings の不足を直す

## 2. 入力

- 共通の設定は main から切ったブランチで直し、indie の承認を得てから main と各 project の develop へ取り込む
- このリポジトリの .devcontainer/install-d2.sh は、以前から独自に置いている同じ名前の別のファイル。同じ版（0.9.0）を入れるので、配布版で上書きしない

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
