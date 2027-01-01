---
specdojo:
  id: prj-0001:pjr-8b0c-publish-gate-partial-onboarding
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:26:55Z"
  derived_from:
    - PJR-1HKX
---

# PJR-8B0C 公開の道具が、導入の検査を飛ばした実行でも合格とみなす

## 1. 課題内容

公開の関門は Onboarding の workflow 全体の成否だけを見る。手動の実行で範囲を Windows の単体テストだけにすると、導入のジョブを飛ばしても成功になり、関門を通る恐れがある

## 2. 入力

- 場所は `cli:tools/release/publish.mjs` と `.github/workflows/onboarding.yml` の `scope`（2027-01-01 にコードを確認。実際の公開では起きていない）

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
