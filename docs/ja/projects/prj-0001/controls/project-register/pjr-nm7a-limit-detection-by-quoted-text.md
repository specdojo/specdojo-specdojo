---
specdojo:
  id: prj-0001:pjr-nm7a-limit-detection-by-quoted-text
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:26:21Z"
  derived_from:
    - PJR-1HKX
---

# PJR-NM7A 失敗した agent の出力に引用された文言だけで、利用制限と判定する

## 1. 課題内容

終了コードが 0 以外のとき、出力の全体に設定の文言が含まれるだけで利用制限や接続の失敗とみなす。作業の対象の文章を引用しただけでも当たり、待つか別の agent へ切り替わる

## 2. 入力

- 場所は `cli:src/exec/run/shared.ts` の `isConfiguredAgentError`（2027-01-01 に確認）。PJR-B9FC の対応結果にある別項目の案は、起票されていなかった
- 要件は `nfr-rel-003`（誤った判定 0 件）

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
