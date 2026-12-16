---
specdojo:
  id: prj-0001:pjr-dxpv-grade-marker-in-inline-code
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-16T21:26:27Z"
  derived_from:
    - PJR-C5HG
---

# PJR-DXPV grade の機械的な検査が、記法の説明の中の _TODO_ を未解決の目印と数える

## 1. 課題内容

grade の vp-qe-config-validity の検査が、インラインコードやコードブロックの中の _TODO_・_ASSUMPTION_ にも一致し、記法を説明しているだけの標準に major が付く。直しようがないため、手直ししても pass にならない

## 2. 入力

- 場所は cli の src/grade/plan.ts の deterministicResults。行ごとに正規表現で見ており、インラインコードを除いていない
- register close の同じ誤検出は PJR-GQFX で直した。同じ考え方（インラインコードとコードブロックの中を除く）を使える見込み
- 標準の採点（2026-12-17）では、記述標準を中心に複数の文書がこの major を受けた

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
