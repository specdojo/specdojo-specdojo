---
specdojo:
  id: prj-0001:pjr-r9c2-review-without-verdict-completes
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
  registered_at: "2027-01-01T14:07:58Z"
  derived_from:
    - PJR-BDBK
---

# PJR-R9C2 判定の行が無いレビューのタスクが、止まらずに完了になる

## 1. 課題内容

schedule のレビューのタスクで、result に verdict が無いか読めない値だと、runner は止めずに完了を記録する。登録項目の事後レビューと Job のレビューは止まる

## 2. 入力

- コードで確かめた（2027-01-01）: cli:src/exec/review-completion.ts の reviewCompletionBlockReason は、verdict が undefined のとき何も返さない。reviewResultVerdict は、行が無い・知らない値のとき undefined を返す
- 止まる側の例: cli:src/exec/run/register-post-review.ts と cli:src/exec/run/job.ts の「review result has no verdict」
- 止めるかどうかは PJR-BDBK の J-05（U-02）で indie に確かめる。お勧めは止める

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
