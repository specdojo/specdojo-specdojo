---
specdojo:
  id: prj-0001:pjr-tcjv-migrate-modeline-ignored-dirs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-20T12:03:36Z"
  derived_from:
    - PJR-2SHA
---

# PJR-TCJV modeline の移行のコマンドが git 管理外のフォルダも書き換える

## 1. 課題内容

migrate-schema-modelines.js は node_modules・.git などを除いて木全体を歩くため、tmp/ など git 管理外のフォルダの YAML も書き換える。git の管理下のファイルだけを対象にするか、除外を足す。

## 2. 入力

- prj-0001 の --dry-run（2026-12-20）で、管理下の 2,675 件に加え tmp/ の 66 件（trial の写し・テストの fixture）が対象になった。

## 3. 影響範囲

| 観点         | 影響                                                              |
| ------------ | ----------------------------------------------------------------- |
| スコープ     | cli の migrations/migrate-schema-modelines.ts の対象の選び方      |
| スケジュール | 12/26 まで                                                        |
| コスト       | 小                                                                |
| 品質         | 版を上げるときに git 管理外の写し（trial・fixture）を書き換えない |
| 関係者       | @specdojo/update で版を上げる利用者                               |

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
