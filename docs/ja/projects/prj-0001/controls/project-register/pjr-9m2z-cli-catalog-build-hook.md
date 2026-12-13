---
specdojo:
  id: prj-0001:pjr-9m2z-cli-catalog-build-hook
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-13T22:48:25Z"
  derived_from:
    - PJR-KV9V
---

# PJR-9M2Z cli の catalog-build の hook が dct の雛形の変更で必ず失敗する

## 1. 課題内容

cli には project の設定が無く、docs/ja/specdojo/templates/dct-*.yaml を変える commit で pre-commit の catalog-build が No project specified で落ちる。PJR-KV9V の統合が止まった。glob を docs/ja/projects/** に絞る

## 2. 入力

- 2026-12-14、PJR-KV9V の cli への統合の commit が hook で失敗した。worktree で npx tsx src/specdojo.ts catalog build を流すと No project specified で exit 1（オーケストレーター）
- cli を分けた 2026-12-08 以降、dct の雛形を変えた commit は無く、不具合が表に出ていなかった。catalog-validate は `docs/ja/projects/**` に絞って設定の無いときは飛ばしている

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
