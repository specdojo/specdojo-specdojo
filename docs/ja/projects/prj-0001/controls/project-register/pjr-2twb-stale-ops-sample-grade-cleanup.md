---
specdojo:
  id: prj-0001:pjr-2twb-stale-ops-sample-grade-cleanup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T01:13:26Z"
  due_on: null
  derived_from:
    - PJR-1J4S
  commit_type: chore
  commit_scope: catalog
---

# PJR-2TWB 廃止した運用の sample 2 件の採点の記録とカタログの項目を片付ける

## 1. 概要

もう無い sample の不合格の記録が残り、型の状態を誤って見せるため、片付ける。

## 2. 入力

- 由来: PJR-1J4S（Fable のレビュー）。廃止して `trash` に移した単冊の sample 2 件（`opd-sample`・`opr-sample`）の採点の記録と、型の成果物カタログの項目が残り、不合格の型があるように見える
- `opr-sample` のカタログの項目は、もう無いパスを指す。`opr-access-control-sample` などの分冊の `depends_on` と、終わった schedule の strategy も `opr-sample` を参照している

## 3. 完了条件

- 型の成果物カタログから 2 件を外し、分冊の `depends_on` を後継の sample に直してある。
- 2 件の採点の記録を消し、`specdojo grade list` に不合格として出ないことを確かめてある。
- 終わった schedule と実行記録は、履歴として変えない。変えないことで `catalog validate`・`exec validate` に新しいエラーが出ないことを確かめてある。出る場合は、扱いの案を対応結果に書いて止まる。
- 同じように、廃止した文書や無いパスを指すカタログの項目と採点の記録がほかに無いかを調べ、あれば一覧にしてある。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
