---
specdojo:
  id: prj-0001:pjr-3rd4-standards-confirm-review-operation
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
  registered_at: "2026-12-28T05:10:19Z"
  due_on: "2026-12-29"
---

# PJR-3RD4 運用と命名の標準 7 件を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で標準を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 標準は specdojo-cli の日本語の文書の standards のフォルダにある。indie が型の確定（ready）を進めており、標準も同じ進め方にする。ready にするのは indie の判断の後である

## 3. 完了条件

- 対象の標準（`git-branching-standard`・`id-and-file-naming-standard`・`schema-versioning-standard`・`translation-standard`・`job-definition-standard`・`people-and-organization-definition-standard`・`test-document-scope-standard`）を 1 つずつ全文読み、次を確かめてある。その標準に従って初めて書く人（AI を含む）が迷わず書けるか。ほかの標準・型・ガイドとの矛盾や重なりが無いか。実際の型と文書が、その標準に従っているか。事実の誤りと、実在しないコマンド・ファイル・項目への参照が無いか。確定した後に変えると利用者が困る決まりが、今のままでよいか
- 標準ごとに「確定してよい」「直してから確定」「indie が決める」のどれかに判定し、1〜2 文の理由と、その標準の要点を 2〜3 文で書いてある。決めることには、選択肢とお勧めがある
- 指摘は、該当の箇所を読み直すか、使い捨てのリポジトリで再現して、正しいことを確かめてある。確かめられなかったものは、その旨を分けて書く
- 指摘ごとに、場所（ファイルと行）・起きること・重さ（公開の前に直す／次の版で直す／直さなくてよい）・直し方の案がある。言い回しや好みの指摘は載せない
- 問題が無かった観点も、何を確かめて無いと判断したかを 1 行ずつ書いてある
- 調べるだけで、個票のほかのファイルは変えない。試すときは、OS の一時の置き場に作ったリポジトリだけを使う
- 個票に場所を書くときは、製品のファイルを「specdojo-cli の `src/` の下の何」のように文で書き、`cli:` で始まる書き方を使わない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 対象と、守るべき決まりを読む   | DEV  | open | -    |
| 2   | 観点ごとに確かめ、再現する     | DEV  | open | -    |
| 3   | 判定と直すことを対応結果に書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
