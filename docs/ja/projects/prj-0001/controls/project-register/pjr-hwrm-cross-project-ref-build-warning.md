---
specdojo:
  id: prj-0001:pjr-hwrm-cross-project-ref-build-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-18T11:26:38Z"
---

# PJR-HWRM 登録簿の一覧の作成が、他の project の項目が見つからないだけで止まらないようにする

## 1. 概要

register build が derived_from・depends_on の他の project の項目を、その project の統合ブランチだけで探し、見つからないとエラーで止まる。同期ブランチも読み、一覧の作成では警告にとどめる。0.19.0 に入れる。

## 2. 入力

- 2026-12-18 の朝、specdojo-specdojo の Publish project documents site（run 50172098418）が register build --project prj-0002 で止まった。prj-0002 の PJR-C3PG の `derived_from` prj-0001:PJR-W2F6 が見つからないというエラー。
- W2F6 は 12/17 20:20 に起票され、GitHub では project/prj-0001/sync/register にあるが、workflow が読む project/prj-0001/develop には未 push。
- 調べた事実: src/register/derivation.ts の configuredItemIds は、同じリポジトリの別の project を統合ブランチ（refs/heads）だけで探し、見つからないとエラーにする。`external_projects` は existingRegisterRefs で統合ブランチと同期ブランチ（ローカルと remote-tracking）の和を読み、読めないときは警告にする。`depends_on`（src/register/dependency.ts）も同じ形。
- 利用者（indie）の依頼: どちらで直すかを調べ、直す作業を todo として起票する。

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
