---
specdojo:
  id: prj-0001:pjr-3azs-grade-parse-retry
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:32:03Z"
  due_on: "2026-12-24"
---

# PJR-3AZS 採点の agent の出力が読み取れなかったとき、その文書だけを自動でやり直す

## 1. 概要

grade run で agent の出力の形が崩れて読み取れなかった（$analysis の marker の誤りなど）とき、その文書だけを 1 回やり直す。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18 の採点で、job-sequence-guide・id-and-file-naming-standard・docs-structure-guide が unexpected END VIEWPOINT marker などで失敗し、単独でやり直すとどれも pass だった。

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
