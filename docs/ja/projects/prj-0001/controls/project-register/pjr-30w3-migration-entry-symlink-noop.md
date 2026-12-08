---
specdojo:
  id: prj-0001:pjr-30w3-migration-entry-symlink-noop
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-08T14:50:58Z"
  derived_from:
    - PJR-NTFS
---

# PJR-30W3 移行の入口が symlink 経由の起動で何もせずに終わる

## 1. 概要

migrate-records.js の入口の判定（import.meta.url と process.argv[1] の比較）が、node_modules/specdojo が symlink（npm link・pnpm）のときに一致せず、出力なし・終了コード 0 で何もしない。お知らせの案内どおりに流すと、移したと誤解する。

## 2. 入力

- 2026-12-08 に specdojo-specdojo で npm link した CLI に対し、node `node_modules/specdojo/dist/migrations/migrate-records.js` --project prj-0001 --dry-run を流すと、出力が空で終了コード 0 だった。readlink -f した実体のパスから流すと JSON の報告が出た
- 入口の判定は cli:src/migrations/migrate-records.ts の末尾の if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)。同じ形の判定が他の `migrate-*.ts` にもあるかは未確認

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
