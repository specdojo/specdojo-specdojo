---
specdojo:
  id: prj-0001:pjr-paa8-refs-repository-id-read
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
  registered_at: "2026-12-31T11:42:37Z"
  derived_from:
    - PJR-PZS5
---

# PJR-PAA8 Refs の新しい形（リポジトリの値つき）を読めるようにする

## 1. 概要

0.25.0 から書く Refs の形を、先に読めるようにする。古い版との混在で再実行の回数や統合の形が変わるのを防ぐ

## 2. 入力

- PJR-PZS5 の決定に従う。0.24.0 に入れる。直す場所は PJR-PZS5 の「影響範囲とフォローアップ」にある

## 3. 完了条件

- `Refs: <値>/<project-id>:PJR-XXXX` を、今の 2 つの形（`PJR-XXXX`・`<project-id>:PJR-XXXX`）と同じように読める。再実行の回数の数え方、統合した commit の確かめ、commit の言語の判定、項目に関わる commit の一覧、文書の履歴を含む。
- 書く形は今のままで、値の生成と設定のキーは足さない。設定に最上位の値のキーがあっても、エラーにせず読み飛ばす（0.25.0 が書いた設定を 0.24.0 でも読めるようにするため）。
- 別のリポジトリの値が付いた、同じ `<project-id>:PJR-XXXX` を、自分の項目の commit として数えない。自分の値を知らない版でどう扱うかは executor が決め、理由を対応結果に書く。
- 3 つの形の単体テストと、統合の結合テストがある。全件のテストは親の検証で確かめる。
- リファレンスの日本語版と英語版に、読める形を書く。保護された設定と `CHANGELOG.md` は変えず、文案を対応結果に書く。executor が流していないコマンドは、報告の `validations` に載せない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
