---
specdojo:
  id: prj-0001:pjr-ajmp-devcontainer-copilot-cli-missing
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
  registered_at: "2026-12-31T11:53:15Z"
---

# PJR-AJMP init --devcontainer で copilot を選んでも、Copilot CLI がコンテナに入らない

## 1. 課題内容

起動用の orch:copilot は置かれるのに、コンテナには VS Code の拡張だけが入り CLI が無いため起動できない。サインインの保存先も無い

## 2. 入力

- indie の指摘（2026-12-31）。0.23.3 で minimal・recommended・full の 3 つの preset を試し、どれでも入らないことを確かめた。minimal では拡張も入らない
- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4。場所は cli の src/devcontainer/scaffold.ts（「copilot は拡張だけを持ち、mount も post-create の手順も無い」とある）と templates/devcontainer
- 導入の方法の候補: npm の @github/copilot、または Dev Container の feature ghcr.io/devcontainers/features/copilot-cli。このリポジトリ自身のコンテナは feature を使い、`COPILOT_HOME` と volume でサインインを残している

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
