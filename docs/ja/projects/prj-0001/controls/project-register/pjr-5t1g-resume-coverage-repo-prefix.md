---
specdojo:
  id: prj-0001:pjr-5t1g-resume-coverage-repo-prefix
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-11T14:19:00Z"
  derived_from:
    - PJR-YYHB
  commit_type: fix
  commit_scope: exec
---

# PJR-5T1G executor からの再開で、プロダクトのリポジトリの対象の対応のパスが接頭辞なしだと一致せずに止まる

## 1. 課題内容

再開の確かめ（evidence.ts）が、変わったファイルの一覧の cli: 付きのパスと、executor が報告した対象の対応の接頭辞なしのパスを比べ、変えた対象を変えていないと判断して waiting にする

## 2. 入力

- 2026-12-11 の PJR-YYHB の 2 回目（--resume --resume-from executor）で起きた。`block_reason:` resumed executor target path is absent from the cumulative worktree diff: cli:docs/ja/product/090-operations/opr-docs-site-publishing.md (docs/ja/product/090-operations/opr-docs-site-publishing.md)
- evidence.json の changes は cli:docs/... の形、`target_coverage` の path は docs/... の形だった。比べるのは cli:src/exec/evidence.ts の changedEvidencePaths と、その後の changedPaths.has(path)
- 直し方の案: 対象の接頭辞（cli: など）から、対応の path を同じ接頭辞付きにそろえてから比べる。接頭辞付きで書かれた path もそのまま通す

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
