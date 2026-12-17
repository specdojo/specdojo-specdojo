---
specdojo:
  id: prj-0001:pjr-1wzs-cbt-samples-follow-quality-rows
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T17:10:06Z"
  due_on: null
  derived_from:
    - PJR-7SKF
---

# PJR-1WZS 契約の整合性と非機能の手本を、足した契約一覧の行に合わせる

## 1. 概要

PJR-7SKF で契約一覧の手本に 4 つの要件を足したため、参照する手本の記述をそろえる

## 2. 入力

- 見つけた経緯は PJR-7SKF の result の申し送り

## 3. 完了条件

- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md` の詳細化の行と結果が、`cbt-contracts-sample` の「検査の母集団」に足した `nfr-sec-007`・`nfr-avl-004`・`nfr-usb-001`・`nfr-usb-004` を含み、件数と結果の記述が食い違わない。
- `nfr-security-safety-sample`・`nfr-availability-sample`・`nfr-usability-sample` の、`cbt-contracts` を未作成の例とする記述が、`cbt-contracts-sample`（販売管理 CLI の契約一覧）に行がある要件と、まだ行がない要件を区別している。要件・基準・測定方法・ID は変えない。
- 参照する ID は、どちらの文書にも実在する。rulebook・recipe・template・ほかの sample は変えない。`CHANGELOG.md`・依存・`package.json` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査とテストは親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
