---
specdojo:
  id: prj-0001:pjr-b371-orchestrator-body-product-repo-push
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-16T15:12:54Z"
---

# PJR-B371 配布するオーケストレーターの指示が、guarded-push --repo でのプロダクトリポジトリへの push を認めていない

## 1. 課題内容

標準（git-branching-standard 5.2）とオーケストレーター運用ガイドは、宣言したプロダクトリポジトリへの guarded-push --repo を承認つきで認めているが、配布する指示は「push は行わず、利用者へ引き渡す」と書いているため、利用側のオーケストレーターが送れない。

## 2. 入力

- 利用側（coderdojo-lessons-specdojo の prj-0001）のオーケストレーターからの報告（2026-12-17）: 0.18.0 の scaffold で作り直した 6 個の指示のすべてで、送れるブランチに --repo の記載がなく、repos の項に「そのリポジトリへの push は行わず、利用者へ引き渡す」とあることを確かめた
- guarded-push --project prj-0001 --repo coderdojo-lessons --branch develop --dry-run は 0.17.1 で通った。止めているのは CLI ではなく指示の文である
- 起票元の直し方の案: 指示の「自分の push」の項に --repo で送れるブランチを足し、repos の項を「dry-run で範囲を示し、送信ごとに承認を得て guarded-push --repo で送る」に改める

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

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
