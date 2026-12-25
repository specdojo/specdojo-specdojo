---
specdojo:
  id: prj-0001:pjr-s7x7-review-grade-context-staleness
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:00:59Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-9T1P
  commit_type: fix
  commit_scope: grade
---

# PJR-S7X7 review の前の鮮度の判断が、依存先と型の変化を見ない

## 1. 課題内容

採点の鮮度を対象の文書の内容だけで判断するため、依存先や型が変わっても古い採点のまま review に進む

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: `src/review/grade.ts` は `content_hash` だけを比べる。BAC-02 と BAC-07 の C-07 に足りない
- 選定（`grade run --dependency-changed` など）は、依存先と rulebook の変化を内容のハッシュで見つけられる

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
