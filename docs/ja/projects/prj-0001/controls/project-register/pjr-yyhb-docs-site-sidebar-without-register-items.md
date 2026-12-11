---
specdojo:
  id: prj-0001:pjr-yyhb-docs-site-sidebar-without-register-items
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-11T14:03:48Z"
  derived_from:
    - PJR-56GF
  commit_type: perf
  commit_scope: docs-site
---

# PJR-YYHB projects.specdojo.org のサイドバーから個票を 1 件ずつ並べるのをやめ、登録簿の一覧の入口だけにする

## 1. 概要

サイドバーが個票 1,565 件などへのリンク 1,891 本を全ページの HTML に埋め込み、個票のページの 9 割（約 770 KB）を占め、成果物が 200 MB になって GitHub Pages の配置が打ち切られる。個票はサイドバーに並べず、登録簿の一覧と集計ビューから辿る

## 2. 入力

- 利用者の判断（2026-12-11）: 案 1（サイドバーから個票を外し、登録簿の一覧への入口だけにする）を採る
- 2026-12-11 の測定: projects.specdojo.org の個票のページは約 860 KB のうちサイドバーが約 770 KB（リンク 1,891 本）。トップのページは約 6 KB。成果物は 204 MB で、配置の同期（`syncing_files`）が既定の 10 分を 3 回続けて超えた（待ち時間は 30 分に延ばした）
- 実行記録の plan・result は既にサイドバーとページから外し、GitHub へリンクしている（exec-record-paths.ts）。同じ考え方を個票にも当てる

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
