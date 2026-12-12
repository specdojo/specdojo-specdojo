---
specdojo:
  id: prj-0001:pjr-snat-grade-worktree-repo-path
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
  registered_at: "2026-12-12T16:25:15Z"
  derived_from:
    - PJR-P003
  commit_type: fix
---

# PJR-SNAT grade run --worktree が、プロダクトリポジトリの文書のパスを worktree の場所から数えて記録する

## 1. 課題内容

worktree で grade すると、結果と完了条件の path が ../../specdojo-cli/ の形に、schema の行が node_modules を指す形になる。完了条件のファイル名のハッシュがパスから作られるため、同じ文書 ID のファイルが 2 つでき、yaml-pages build が Duplicate document ID で止まる

## 2. 入力

- 2026-12-13 の観測: finalize-kata-20261213・finalize-deliv-20261213 などの grade（--worktree）で 37 ファイルが ../../specdojo-cli/ の path と `node_modules` の schema の行で記録された。in-place の以前の記録は ../specdojo-cli/ だった
- bes-index・sf-index・cdsd-execution の完了条件が別ハッシュのファイルとして重なり、PJR-H9JD の worktree の準備が specdojo build（yaml-pages）の Duplicate document ID で止まった
- オーケストレーターが記録を in-place の形へ戻し、古い完了条件 3 件を外して commit した（fix(grade) の commit）。CLI の直しはまだ

- 追記（2026-12-13）: in-place の grade は path を `../specdojo-cli/…`、schema の行を `node_modules/specdojo/…` への正しい深さで書く。worktree の grade は両方を worktree の場所から数え、深さがずれる。完了条件のファイル名は path の sha256 の先頭 10 桁のため、path がずれると別ファイルになる。記録は in-place の形へ直し、ファイル名も付け替えた（fix(grade) の 2 件目の commit）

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
