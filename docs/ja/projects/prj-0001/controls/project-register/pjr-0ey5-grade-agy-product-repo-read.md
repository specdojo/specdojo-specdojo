---
specdojo:
  id: prj-0001:pjr-0ey5-grade-agy-product-repo-read
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-16T15:58:49Z"
  derived_from:
    - PJR-C5HG
---

# PJR-0EY5 grade run で agy が製品のリポジトリの文書を読めず採点が止まる

## 1. 課題内容

grade run の評価者に agy を指定し、隣の製品のリポジトリの文書を採点すると、read_file の許可がなく拒まれて止まる。agent launch は、作業フォルダーと環境変数で渡されたリポジトリの分だけ許可を足すため、grade run がこれを渡していない疑いがある

## 2. 入力

- 2026-12-17 の run doc-std-pilot-1217（carbon-review-executor）で、standard-authoring-standard の採点が「a tool required the `read_file` permission」で拒まれ、0 件で終わった
- 許可の範囲を広げる変更のため、夜間の自律の作業では直していない。採点は Claude、手直しは agy の担当に替えて進める
- 案: 製品のリポジトリを読み取りだけの参照として渡す。書き込みは拒む

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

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
