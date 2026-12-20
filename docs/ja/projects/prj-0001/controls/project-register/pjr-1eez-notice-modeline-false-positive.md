---
specdojo:
  id: prj-0001:pjr-1eez-notice-modeline-false-positive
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
  registered_at: "2026-12-20T08:36:11Z"
  derived_from:
    - PJR-2SHA
---

# PJR-1EEZ modeline の移行のお知らせが、新しいリポジトリにも出る

## 1. 課題内容

init しただけで modeline がすでに URL のリポジトリにも yaml-modeline-schema-url-0-19 が出る。お知らせの条件にファイルの中身を見るものを足し、相対の modeline があるときだけ出す。

## 2. 入力

- - 0.19.1 の `npm pack` の確かめ（2026-12-20、オーケストレーター）で、新しく `init --yes --provider claude` しただけのリポジトリの `orchestrator brief` に、お知らせ `yaml-modeline-schema-url-0-19` が出た。init はすでに URL の modeline を書くため、移行の `--dry-run` は 0 件だった。
  - 原因: お知らせの条件が「`docs/specdojo/schemas/v1` が無い」かつ「`{base_path}/**/*.yaml` がある」だけで、modeline の中身を見ていない。お知らせの条件には、ファイルの中身を見るものが無い。
  - 0.19.1 の目玉の直しのため、リリースの前に直す（indie からリリースの準備を任されている、2026-12-20）。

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
