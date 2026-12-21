---
specdojo:
  id: prj-0001:pjr-c7xk-product-commit-hook-skips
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
  registered_at: "2026-12-21T13:36:23Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-BQXF
---

# PJR-C7XK プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる

## 1. 課題内容

run の統合で、project 側の commit は通った検査の hook を飛ばすが、プロダクト側の commit には渡していない。cli を変える run ごとに全件テストが重なり、その間ロックを持ってほかの run と記帳を待たせる

## 2. 入力

- 観測（2026-12-21）: PJR-BQXF の統合で、親の検証の `cli:test-unit`・`cli:test-integration` が passed なのに、cli への commit の lefthook が `npm test` を 8 分ほど流した。その間、PJR-C4KY の開始・6 件の起票・guarded-push の確認が待った。`cli:src/exec/repo-integration.ts` の `commitProductWorktree` は hook を飛ばす環境変数を渡していない。project 側は `integrationCommitSkipHooks` で渡している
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
