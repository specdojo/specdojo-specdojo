---
specdojo:
  id: prj-0001:pjr-fc4n-move-check-flaky-maintenance-lock
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-13T01:35:19Z"
---

# PJR-FC4N project move --check の結合テストが .git の maintenance.lock の消滅で時々落ちる

## 1. 課題内容

tests/src/project/move-check.integration.test.ts の snapshot は listFilesRecursive で .git の下まで stat してから .git を外すため、git の自動の maintenance が作って消す maintenance.lock で ENOENT になる。v0.17.0 のリリースの CI（develop の push）で落ちた

## 2. 入力

- 2026-12-13 の観測: GitHub Actions の ci（run 49050561732）で 'ENOENT: stat .git/objects/maintenance.lock'（src/shared/fs.ts の listFilesRecursive、テストの 109 行目の snapshot）。手元の check:release では通っていた。0.17.0 の変更とは関係しない
- 直し方の候補: snapshot で .git の下を辿らない（listFilesRecursive に除外を渡すか、.git を先に外す）、またはテストのリポジトリで maintenance.auto と gc.auto を切る。0.17.1 に含める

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
