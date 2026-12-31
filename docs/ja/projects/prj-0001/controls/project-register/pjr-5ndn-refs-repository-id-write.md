---
specdojo:
  id: prj-0001:pjr-5ndn-refs-repository-id-write
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T11:43:26Z"
  derived_from:
    - PJR-PZS5
  depends_on:
    - PJR-PAA8
---

# PJR-5NDN リポジトリの 6 桁の値を作り、commit の Refs に書く

## 1. 概要

別々のプロジェクトリポジトリが同じ project ID を使っても、commit からどの項目かが分かるようにする

## 2. 入力

- PJR-PZS5 の決定に従う。0.25.0 に入れる

## 3. 完了条件

- `init` が 6 桁の値を 1 度だけ作り、設定の最上位のキーに保存する。すでに値があれば変えない。既存のリポジトリで値を足す方法と、複製したリポジトリで作り直す方法がある。
- 値を持つリポジトリでは、`exec run`・`register ... --commit` などの specdojo が作る commit の `Refs` が、新しい形になる。値を持たないリポジトリでは今のまま。
- 手で commit を書く人のために、付ける行を出すコマンドがある。
- 0.24.0 より古い版と混ぜて使うときの注意が、変更履歴と更新のガイドに書いてある。
- 起票元の `origin_repository` にも値を残すかの案を出し、決定を記録している。
- commit の文の skill とガイドの例の文案があり、承認を得て反映している。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
