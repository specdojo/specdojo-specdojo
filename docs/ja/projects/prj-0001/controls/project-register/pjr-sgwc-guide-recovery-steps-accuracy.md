---
specdojo:
  id: prj-0001:pjr-sgwc-guide-recovery-steps-accuracy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T23:01:39Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-53BV
---

# PJR-SGWC 列の再開と親の検証の再開の説明を、実装に合わせる

## 1. 概要

採点し直しで残った、実装と違う再開の手順と親の検証の説明を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 次の文書の最新の採点結果（`docs/ja/projects/prj-0001/execution/grade/results/cli/`、2026-12-27）の重い指摘を実装と照らし、直すか、直さない理由を表に書いてある: `deliverable-authoring-guide`・`exec-outcome-guide`・`sysd-critical-flows`。
- `deliverable-authoring-guide`: post-review で止まった `exec queue` の列について、項目を close した後と流し直した後に実際にできる手順だけを書いてある。同じ列の再実行が失敗する場合は、残りの段で列を作り直す手順にする。
- `exec-outcome-guide`: reporter の再開と親の検証（設定の変更、結果の欠落、統合先の取り込みで commit が増えた場合）の説明が、今の実装と `exec-operation-guide` に合う。正本は 1 か所にし、ほかは参照にする。
- 直した説明ごとに、根拠のコードの場所を対応結果に書いてある。周りの同じ種類の説明も実装と照らし、食い違いがあれば合わせて直す。
- 大きさの指標だけの指摘と、移行の章の分割は直さない。章の移動・新しい文書は作らない。コードは変えない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
