---
specdojo:
  id: prj-0001:pjr-kyx0-init-full-lockfile-npm-ci
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-26T08:39:31Z"
---

# PJR-KYX0 init の full は package-lock.json を更新せず、コンテナ作成時の npm ci が失敗する

## 1. 課題内容

init --devcontainer-preset full は package.json に Slidev などを足すが package-lock.json を更新しない。そのままコンテナを作ると post-create.sh の npm ci が失敗する

## 2. 入力

- 確認（2026-12-26、specdojo 0.21.0）: init --yes --provider claude --devcontainer --devcontainer-preset full の直後に npm ci --dry-run を流すと EUSAGE で失敗し、@slidev/cli と prettier-plugin-slidev が lock に無いと出る。recommended では成功する
- 未確認: コンテナの作成そのものは試していない。post-create.sh は lock があり `node_modules` が空なら npm ci を流し、set -euo pipefail で動く
- init は「次の手順（Slidev）」で npm install を案内するが、長い出力の途中にあり、最後の「次の手順」には出ない
- 回避: init の後にホストで npm install を流すか、--no-slidev を付ける。担当と期限は未定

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
