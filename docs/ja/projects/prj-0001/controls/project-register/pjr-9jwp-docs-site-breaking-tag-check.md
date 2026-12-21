---
specdojo:
  id: prj-0001:pjr-9jwp-docs-site-breaking-tag-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:26:48Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-R9DV
---

# PJR-9JWP 地の文のタグの形が文書サイトの組み立てを止めるのに、commit の前に見つからない

## 1. 課題内容

個票の地の文の山括弧の語が閉じていない HTML タグと読まれ、projects.specdojo.org の組み立てが 12/20 から止まっていた。lint では見つからない

## 2. 入力

- 観測: 2026-12-20〜21 の Publish project documents site（run 50623806377・50684676243・50685598702・50721945765）が、PJR-2SHA の個票の `<repo>:` で「Element is missing end tag」となり失敗した。PJR-ANGJ にも同じ形があった。どちらもオーケストレーターの確かめの記録で、commit の検査は通っていた
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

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
