---
specdojo:
  id: prj-0001:pjr-b3qg-grade-selection-options
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T06:46:45Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:typecheck"
---

# PJR-B3QG 採点の対象の選択と上限を grade のコマンドで受ける

## 1. 概要

夜間の採点の job が、grade list を条件ごとに呼んで和集合を作り上限で切る 70 行ほどの shell を持つ。選択の和集合と上限を grade のオプションで受け、job は入口を 1 つだけ呼ぶ形にする。

## 2. 入力

- job は `docs/ja/projects/prj-0001/` の下の `job-grade-kata.yaml` と `job-grade-deliverable.yaml` である。今の shell の選び方と同じ結果になることを基準にする。
- 今ある grade list と grade run のオプションの意味は変えない。
- job の YAML の差し替えは、0.23.0 をこのリポジトリに入れた後に行う。差し替える YAML の案を対応結果に書く。
- 同じ 2 件と `job-night-approved-register.yaml` が agent の別名を書いている。差し替えの案では nickname に直す。

## 3. 完了条件

- 条件の和集合と件数の上限を grade list と grade run のオプションで指定でき、両者が同じ対象を選ぶ
- 今の job の shell と同じ対象・順・上限になることを示すテストがある
- コマンドリファレンスが日英とも直っている
- job の YAML の差し替えの案が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ |
| --- | --------------------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:src/grade/` にオプションを足し、`cli:tests/src/grade/` で確かめる      | DEV  | open | -    |
| 2   | `cli:docs/ja/specdojo/references/command-reference-grade.md` と英語版を直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
