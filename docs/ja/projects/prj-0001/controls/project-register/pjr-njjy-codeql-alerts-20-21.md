---
specdojo:
  id: prj-0001:pjr-njjy-codeql-alerts-20-21
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  registered_at: "2026-12-19T14:12:29Z"
  derived_from:
    - PJR-556R
---

# PJR-NJJY CodeQL の新しい警告 2 件を直すか、理由を書いて閉じる

## 1. 概要

0.19.0 の PR で出た CodeQL の #21（src/test-docs/cbt/report-markdown.ts の code() がバックスラッシュを逃がさない）を直し、#20（tests/packages/docs-site/grade-records.test.ts の固定データの JSON.stringify）は誤検知として理由を書いて閉じる。

## 2. 入力

- 2026-12-19 の PR #6 で main と比べて新しく出た警告は #20（error、js/bad-code-sanitization）と #21（warning、js/incomplete-sanitization）。CodeQL は止めない検査（運用メモの依存とコードのセキュリティ検査）。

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
