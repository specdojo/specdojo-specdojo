---
specdojo:
  id: prj-0001:pjr-6cey-dashboard-missing-gantt-svg
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  registered_at: "2026-12-19T14:33:30Z"
  derived_from:
    - PJR-Y4PA
---

# PJR-6CEY epic も timeline も無い project のダッシュボードが、作られないガントの図を参照して文書サイトのビルドを止める

## 1. 課題内容

src/dashboard/dashboard.ts は dashboard.md に常に ./dashboard-timeline-gantt.svg の画像の行を書くが、図は epic の予定か tml-index.yaml があるときだけ書く。epic も timeline も無い project（specdojo-specdojo の prj-0000）では図が無く、specdojo-docs-site build が Could not resolve で止まる。0.19.1 のパッチで直す。

## 2. 入力

- 2026-12-19、PJR-Y4PA の作業で specdojo 0.19.0・docs-site 0.12.0 の specdojo-specdojo を specdojo build の後に specdojo-docs-site build すると、prj-0000 の execution/generated/dashboard.md から ./dashboard-timeline-gantt.svg を解決できずに止まった。
- specdojo-specdojo の文書の公開の workflow は 12/18 13:38 から失敗している。今の止まり方は 0.18.0 の register build（PJR-1Y83 の `derived_from` の prj-0002 の項目を CI で読めない）で、0.19.0（PJR-HWRM）で警告になるため、その次にこの不具合で止まる見込み。
- 0.19.1 のパッチで出す（indie の承認、2026-12-19）。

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
