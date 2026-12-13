---
specdojo:
  id: prj-0001:pjr-qqrn-grade-worktree-plan-path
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
  registered_at: "2026-12-13T07:58:12Z"
  derived_from:
    - PJR-SNAT
    - PJR-ABY4
  commit_type: fix
---

# PJR-QQRN grade run --worktree で、executor に渡す製品リポジトリの文書のパスが worktree から辿れず grade できない

## 1. 課題内容

PJR-SNAT で記録のパスを元の作業ツリーから数えるようにした repoRelativePath を plan の文書のパスにも使っているため、worktree の grade で ../specdojo-cli/... が worktree の隣を指し、executor が rulebook・sample を読めない。0.17.0 からの退行

## 2. 入力

- 2026-12-13 の観測: grade run --target kata --worktree（run aby4-kata-20261213、15 の型）で、executor（codex、gpt-6.1-sol）が cat ../specdojo-cli/docs/ja/specdojo/rulebooks/atc-rulebook.md を worktree（../worktrees/prj-0001-grade-aby4-kata-20261213）で流して No such file or directory になり、30 件すべてが No VIEWPOINT markers found・missing agent viewpoint・ENOENT（/workspaces/specdojo-workspace/worktrees/specdojo-cli/...）で落ちた
- 原因（orchestrator がコードで確かめた）: cli:src/grade/targets.ts の repoRelativePath は toRecordPath・toRecordRoot（PJR-SNAT、cli:src/grade/record-root.ts）で元の作業ツリーから数える。これを cli:src/grade/markdown.ts の plan の文書のパスと command-plan の一覧にも使っている。記録に残すパス（元の作業ツリーから）と、executor が読むパス（worktree から）を分ける必要がある
- 回避: --worktree を付けず --in-place で grade する（同じ日の deliverable の grade は --in-place で通った）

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
