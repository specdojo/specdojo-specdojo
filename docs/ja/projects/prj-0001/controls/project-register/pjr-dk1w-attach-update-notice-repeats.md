---
specdojo:
  id: prj-0001:pjr-dk1w-attach-update-notice-repeats
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T02:56:47Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-F1WQ
---

# PJR-DK1W attach が同じ版のビルド更新の合図を、応答のたびに入れ続ける

## 1. 課題内容

orchestrator attach（12/20 起動の pid 1398045）が、0.19.1 から 0.19.1 へのビルド更新の合図を、オーケストレーターが応答して待ち受けに戻るたびに入れ直す。監視を作り直した後に、知らせ済みであることを覚えていないと見られる

## 2. 入力

- 2026-12-22 11:51 の cli develop への取り込み（PJR-47V3）で dist が作り直された後、11:52〜11:56 に同じ合図が 4 回入った。その間に新しい commit・build は無い
- 状態ファイル .git/specdojo/orchestrator-attach/prj-0001.json は waiting.kind=update、`last_injected_at` が合図のたびに更新されている。動いている attach は 12/20 に起動した古いコード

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
