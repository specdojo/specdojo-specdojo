---
specdojo:
  id: prj-0001:pjr-7vtq-product-commit-defaults
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T23:51:11Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-QFTZ
---

# PJR-7VTQ プロダクトの commit・merge・ブランチ名の既定を一般的な形に変える

## 1. 概要

プロダクトのリポジトリの commit・merge・作業ブランチの名前の既定を、設定が無くても一般的な形になる値へ変える（PJR-QFTZ の案 A）。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- プロダクトのリポジトリの設定が無いときの既定が次になる: `branch_template` は `feature/{topic}`、`commit_subject_template` は `{type}({scope}): {title}`（範囲がなければ括弧ごと省く）、`merge_message_template` は `Merge branch '{branch}' into {target}`、`commit_body` は `true`。設定に書いた値は今までどおり優先する。
- 末尾の `Refs:` は常に付ける。SpecDojo 自身の記帳の commit と、プロジェクトリポジトリの作業ブランチ・commit の形は変えない。
- 版を上げる前に始まった run の再開では、記録済みのブランチ名を使い続ける。新しい既定の名前が手で作ったブランチと重なるときは、作業を始める前に、直し方を示して止まる。どちらもテストがある。
- `topic` や `type` が無い項目、schedule のタスク、Job でも、空や不正なブランチ名・題にならない。
- 設定リファレンスと関係するガイド・標準（日英）の既定の説明が実装と合い、元の形へ戻す設定の値がそのまま写せる形で載っている。スキーマの既定値の説明も合う。
- 対応結果の「CHANGELOG に書く事項」に、変更の文案と、元の形へ戻す設定を含む移行の注意の文案を書いてある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。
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
