---
specdojo:
  id: prj-0001:pjr-gbbn-docs-only-test-scope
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
  registered_at: "2026-12-29T06:46:38Z"
  due_on: "2026-12-30"
---

# PJR-GBBN 文書だけの commit で全件のテストを流さない

## 1. 概要

specdojo-cli で template だけを変えた commit でも、hook が全件のテストを 5〜15 分流し、その間は記帳や統合が待つ。文書だけの変更では、文書を読むテストだけを流す。

## 2. 入力

- hook の対象は `cli:lefthook.yml` の pre-commit の test にある。src・tests・vitest の設定が 1 つでも入る commit は、今までどおり全件を流す。
- template と exec-template を読むテストの一覧は、手で保守すると漏れる。読むテストを機械的に見つけるか、漏れを検査で見つける形にする。判断に迷う変更は全件を流す側に倒す。
- GitHub の検査と `check:release` は全件のまま変えない。守りを弱めた分が無いことを対応結果に書く。

## 3. 完了条件

- 文書だけの commit では、その文書を読むテストだけが流れる。流すテストの件数と、全件との比を対応結果に書く
- コードかテストが入る commit と、判断できない commit では全件が流れる
- 文書を読む新しいテストを足したときに、対象から漏れない仕組みがあり、テストがある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                | 担当 | 状態 | メモ |
| --- | --------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:lefthook.yml` と `cli:tools/` で流す範囲を選ぶ | DEV  | open | -    |
| 2   | `cli:tests/tools/` にテストを足す                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
