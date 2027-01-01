---
specdojo:
  id: prj-0001:pjr-kcv2-job-worktree-deferred-output-lost
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:25:45Z"
  derived_from:
    - PJR-1HKX
---

# PJR-KCV2 統合前のレビューを通る Job が延期すると、途中の出力が作業場所ごと消える

## 1. 課題内容

専用の作業場所で流す Job が、ほかの実行と重なって延期（終了コード 75）になったとき、作業場所とブランチを強制的に消している。一部の段が終わっていると、その記録と出力が失われる恐れがある

## 2. 入力

- コードは読んだが、実際には起こしていない（2026-12-31 の実行者の申し送り、2027-01-01 にコードの該当箇所を確認）。場所は `cli:src/exec/run/job.ts` の `runJobWorktreeMode`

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
