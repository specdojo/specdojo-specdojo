---
specdojo:
  id: prj-0001:pjr-vxvm-standards-review-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:00:13Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:test-docs"
  derived_from:
    - PJR-3RD4
---

# PJR-VXVM 運用と命名の標準 4 件を、見直しの指摘に合わせて直す

## 1. 概要

作業ツリーの名前の限定、予約語の表の食い違い、定義の無い「最小運用」などの語を直し、標準を確定できる状態にする。

## 2. 入力

- 由来は PJR-3RD4 の対応結果の G-1・I-1〜I-5・T-1・J-1・P-1・P-2。入れる版は 0.23.0
- 決めること D-1〜D-3 は indie の判断を待つため、この項目では変えない

## 3. 完了条件

- 指摘 10 件が、由来の項目の案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- 章の名前を変えるときは、その章を指す文書を検索し、参照も直してある
- D-1（単独運用の `main` への昇格）・D-2（ロールの追加）・D-3（非推奨の標準の扱い）に当たる文は変えていない
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
