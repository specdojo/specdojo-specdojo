---
specdojo:
  id: prj-0001:pjr-53bv-graded-guides-accuracy-fixes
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
  registered_at: "2026-12-26T15:25:11Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-E0ZP
---

# PJR-53BV 分けたガイドなど 5 文書の重い指摘を直し、日英を突き合わせる

## 1. 概要

採点で要修正になった 5 文書の、実装との食い違いと言い直しを直し、変えたガイドの日英の内容を突き合わせる。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 次の文書の最新の採点結果（`docs/ja/projects/prj-0001/execution/grade/results/cli/`）の重い指摘を 1 件ずつ読み、実装と照らして直すか、直さない理由を表に書いてある: `deliverable-authoring-guide`・`exec-outcome-guide`・`plan-result-lifecycle-guide`・`test-document-scope-standard`・`sysd-critical-flows`（CF-U04）。
- `deliverable-authoring-guide` の review に通らない `todo` の状態と再開の手順、`exec-outcome-guide` の停止条件（schedule と register・job の違い、`target_coverage`）、`plan-result-lifecycle-guide` の配置の検査と post-review の run のディレクトリ名が、今の実装と合う。根拠のコードの場所を対応結果に書いてある。
- 同じ判断の言い直しは 1 か所にまとめる。分割・新しい文書・章の移動はしない。移行の章の分割の指摘は、判断待ちとして残す。
- exec 設定・exec 運用・型の活用・register 運用・routine・全体概要のガイドについて、`v0.21.0` から変わった部分の日英の内容を突き合わせ、食い違いを直すか、無いことを書いてある。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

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
