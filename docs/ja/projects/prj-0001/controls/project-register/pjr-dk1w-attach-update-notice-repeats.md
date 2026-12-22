---
specdojo:
  id: prj-0001:pjr-dk1w-attach-update-notice-repeats
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T02:56:47Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T14:08:34Z"
  conclusion: PJR-WHMM の直しで解決した。起きていたのは直す前のコードで動く attach だった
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

- 解決内容: PJR-WHMM の直しと同じ原因だった。起きていた attach は 12/20 に起動した、直す前のコードである。この項目での追加の変更は無い。
- 確認結果（2026-12-22）: attach を cli develop の開発版で 22:43 に起動し直した。22:54 に PJR-19E6 の取り込みで dist が作り直されると、22:55:36 に通知が 1 回だけ入った。その後 5 回の応答を挟んでも同じ通知は来ず、23:07 の状態ファイルは `last_injected_at` が 22:55:36 のまま、`waiting` は null だった。
- 再発防止: PJR-WHMM で足した単体テストが、同じビルドの更新を 1 回だけ知らせることを確かめる。
- 残課題: 0.19.1 までの版で動く attach では起きる。0.19.2 に上げて起動し直すと直る。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
