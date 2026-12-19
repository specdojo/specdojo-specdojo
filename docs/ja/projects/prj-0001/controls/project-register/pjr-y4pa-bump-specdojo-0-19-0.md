---
specdojo:
  id: prj-0001:pjr-y4pa-bump-specdojo-0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  registered_at: "2026-12-19T14:11:31Z"
  derived_from:
    - PJR-556R
---

# PJR-Y4PA specdojo-specdojo の依存を 0.19.0 に上げ、prj-0000 の仮の .gitkeep を外す

## 1. 概要

0.19.0 の公開を受けて specdojo-specdojo の devDependencies の specdojo を 0.19.0 に上げ、移行（@specdojo/update）を流し、prj-0001 の develop に置いた prj-0000 の仮の登録簿フォルダ（.gitkeep）を外す。

## 2. 入力

- 0.19.0 は 2026-12-19 に公開した（PJR-556R）。0.18.x からは npx @specdojo/update で上げる。
- prj-0000 の仮の .gitkeep は、0.18.0 の build が登録簿の無い project で止まるのを避けるために置いた（PJR-21C5 の回避）。0.19.0 の build は飛ばす。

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
