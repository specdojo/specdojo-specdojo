---
specdojo:
  id: prj-0001:pjr-0ark-history-links-unrelated-failure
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
  registered_at: "2026-12-31T11:47:34Z"
---

# PJR-0ARK 今回変えていない個票の違反で、実行が最後に止まる

## 1. 課題内容

exec の手順が求める個票のリンクの検査はリポジトリ全体を調べるため、別の個票に違反があると、実装と親の検証が通っていても項目が waiting になる

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- 2026-12-31 に PJR-CFMZ が、触っていない PJR-NJJY の違反で止まった。手順の文は cli の exec-templates の xp-common-conventions-template（日英）、判定は src/exec/reporter-validation-applicability.ts と src/exec/run/agent.ts にある。検査の道具（specdojo-docs-lint history-links）はファイルを引数に取れる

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
