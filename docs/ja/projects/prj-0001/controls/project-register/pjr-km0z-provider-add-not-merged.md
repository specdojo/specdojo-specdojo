---
specdojo:
  id: prj-0001:pjr-km0z-provider-add-not-merged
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
  registered_at: "2026-12-31T11:45:19Z"
---

# PJR-KM0Z init --exec で後から足した provider が、名簿と実行の設定に入らない

## 1. 課題内容

成功と表示され codex-executor などを使うよう案内されるが、名簿と実行の設定に何も足されず、その agent は使えない

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- npm の 0.23.3 で、claude で init --exec した後に codex を足して確かめた。0.24.0 の PJR-CFMZ（feature/init-exec-b）は config scaffold --provider で追記する形に作り直している。考え方は参考にしてよいが、新しい設定のキーやオプションは持ち込まない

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
