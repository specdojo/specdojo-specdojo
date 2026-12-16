---
specdojo:
  id: prj-0001:pjr-gds0-docs-site-grade-summary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:35:09Z"
  due_on: null
  commit_type: fix
  commit_scope: docs-site
---

# PJR-GDS0 文書サイトで grade の結果がリポジトリの分割の後に表示されない

## 1. 課題内容

製品と project のリポジトリを分けた後、サイトが grade の記録を見つけられず要約が消えた。記録の場所を直し、折りたたみで指摘の中身も見られるようにする

## 2. 入力

- 原因は、readGradeSummary が自分のリポジトリの docs/ja/projects だけを見ること。記録は 2026-12-08 に specdojo-specdojo の execution/grade/results/cli へ移った
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close まで、0.19.0 に含めることを承認した。折りたたみで指摘の中身を出すのは indie の要望。site/next への push とリリースは含まない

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
