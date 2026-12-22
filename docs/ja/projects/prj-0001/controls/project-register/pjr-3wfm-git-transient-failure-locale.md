---
specdojo:
  id: prj-0001:pjr-3wfm-git-transient-failure-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T13:55:08Z"
  derived_from:
    - PJR-19E6
---

# PJR-3WFM git の一時的な失敗の見分けを、表示の言語に依らないようにする

## 1. 課題内容

src/shared/git.ts の isGitDubiousOwnership と isGitNotRepositoryWithGitMetadata は git の英語の文だけで判定するため、git の表示が英語以外だと一時的な失敗を見分けられず、再試行せずに失敗する

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 影響範囲

| 観点         | 影響                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| スコープ     | `cli:src/shared/git.ts` の `gitResult`・`gitResultAsync` が git に渡す環境                 |
| スケジュール | cli の develop に取り込む（2026-12-22、indie の承認）                                      |
| コスト       | 小さい                                                                                     |
| 品質         | git の表示が英語以外でも一時的な失敗を再試行する。specdojo が出す git のエラーは英語になる |
| 関係者       | 英語以外の表示の git を使う利用者                                                          |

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
