---
specdojo:
  id: prj-0001:pjr-tdcd-notice-apply-prettier-table
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-13T05:39:30Z"
---

# PJR-TDCD notice apply --commit が作る個票の作業内容の表が prettier の整形どおりでなく commit が止まる

## 1. 課題内容

0.17.0 の notice apply --commit で records-migration-0-15 を起票すると、個票の作業内容の表の列幅が prettier の整形どおりでなく、pre-commit の prettier の検査で commit が止まる。個票とイベントは書かれたまま残る

## 2. 入力

- 起きた場所: coderdojo-lessons-specdojo（naoji3x/coderdojo-lessons-specdojo）の prj-0001 の PJR-BBBS。specdojo 0.17.0。project ID が本家と同じ prj-0001 のため、起票元を --from ではなくここに書く
- 起票元の pre-commit（lefthook）は npx prettier --check `{staged_files}` を流している。notice apply --commit は「Register commit failed for PJR-BBBS」で止まり、個票とイベントは未 commit のまま残った
- npx prettier --write で個票を整形すると、作業内容の表の列幅だけが直り、commit が通った（起票元の commit 20736f8）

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
