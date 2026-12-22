---
specdojo:
  id: prj-0001:pjr-19e6-modeline-migrate-git-probe-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T09:41:51Z"
  derived_from:
    - PJR-TCJV
---

# PJR-19E6 modeline の移行の git でない場所の判定を、表示の言語に依らないようにする

## 1. 課題内容

migrate-schema-modelines は git rev-parse の stderr の英語の文で git でない場所を判定するため、git の表示が英語以外だと例外になる。終了コードか LC_ALL=C で判定する

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 影響範囲

| 観点         | 影響                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| スコープ     | `cli:src/migrations/migrate-schema-modelines.ts` の git の判定だけ       |
| スケジュール | 0.19.2 に入れる（2026-12-22、indie の承認）                              |
| コスト       | 小さい                                                                   |
| 品質         | git の表示が英語以外の環境で、git でない場所での移行が例外になるのを防ぐ |
| 関係者       | 英語以外の表示の git を使う利用者                                        |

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
