---
specdojo:
  id: prj-0001:pjr-b1zm-member-effort-ignored
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:46:24Z"
---

# PJR-B1ZM agent の名簿に書いた effort が、起動のコマンドに使われない

## 1. 課題内容

スキーマは effort を受け付け「provider が対応していれば渡す」と説明するが、起動のコマンドは command_params の値だけを使い、名簿の値を無視する

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- schema は cli の docs/specdojo/schemas/v1/agent-members.schema.yaml、組み立ては src/exec/agent-config.ts。PJR-05QZ の残課題でも挙がっている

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
