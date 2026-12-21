---
specdojo:
  id: prj-0001:pjr-njjy-codeql-alerts-20-21
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  registered_at: "2026-12-19T14:12:29Z"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-556R
---

# PJR-NJJY CodeQL の新しい警告 2 件を直すか、理由を書いて閉じる

## 1. 概要

0.19.0 の PR で出た CodeQL の #21（src/test-docs/cbt/report-markdown.ts の code() がバックスラッシュを逃がさない）を直し、#20（tests/packages/docs-site/grade-records.test.ts の固定データの JSON.stringify）は誤検知として理由を書いて閉じる。

## 2. 入力

- 2026-12-19 の PR #6 で main と比べて新しく出た警告は #20（error、js/bad-code-sanitization）と #21（warning、js/incomplete-sanitization）。CodeQL は止めない検査（運用メモの依存とコードのセキュリティ検査）。

## 3. 完了条件

- CodeQL の警告 #21（`cli:src/test-docs/cbt/report-markdown.ts` の `code()`）を直す。コードの中のバックスラッシュと `|` を含む値を表のセルに置いても、列がずれず、表示される値が元と同じになる。GitHub の Markdown の表とインラインコードの読み方に照らして決め、理由を対応結果に書く。
- バックスラッシュ・`|`・バッククォートと、その組み合わせをテストで確かめる。これまでの値の出力は変えない。
- 同じ規則の警告のうち #19（`cli:src/coordinator/plan.ts` 86 行）と #18（`cli:src/coordinator/dashboard.ts` 103 行）も見て、同じ誤りなら直し、違えば理由を書く。
- 警告 #20（`cli:tests/packages/docs-site/grade-records.test.ts`）は直さない。誤検知とする理由の文案を対応結果に書く。GitHub で閉じるのは人が行う。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
