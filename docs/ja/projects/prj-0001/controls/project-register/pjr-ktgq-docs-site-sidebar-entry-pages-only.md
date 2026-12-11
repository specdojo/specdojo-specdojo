---
specdojo:
  id: prj-0001:pjr-ktgq-docs-site-sidebar-entry-pages-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-11T23:33:39Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-YYHB
---

# PJR-KTGQ projects.specdojo.org のサイドバーで grade の結果・報告・生成物も 1 件ずつ並べず、一覧への入口だけにする

## 1. 概要

YYHB で個票を外した後も、個票のページは約 200 KB（サイドバー約 134 KB・リンク 328 本）。grade の結果 139・夜の報告 26・schedule と実行の生成物 80 などを一覧への入口にまとめ、100 KB 未満にする

## 2. 入力

- 利用者の決定（2026-12-12）: grade の結果と報告もサイドバーでは一覧への入口だけにする。specdojo 0.16.0・@specdojo/docs-site 0.11.0 のリリースの前に入れる。
- YYHB の手元の組み立て（cli 5e34365）: 個票のページ約 200 KB、うちサイドバー約 134 KB・リンク 328 本。内訳は grade の結果 139、schedule の生成物 48、実行の生成物 32、夜の報告 26、成果物カタログの生成物 22、routines の生成物 13、jobs の生成物 10、登録簿 8 など。

## 3. 完了条件

- `SPECDOJO_DOCS_SCOPE=projects` の組み立てで、サイドバーに次を 1 件ずつ並べず、それぞれの一覧のページへの入口だけにする。`cli:packages/docs-site/.vitepress/register-item-paths.ts` と同じく、サイドバーの項目だけを減らし、ページ自体は組み立てて公開する。
  - `execution/grade/` の grade の結果
  - `execution/reports/` の報告（夜のオーケストレーター・結合テスト・trace stale・見張り）
- 上の 2 つだけで個票のページが 100 KB 未満に届かない場合は、ほかの生成物の区画（`schedule/generated/`・`execution/generated/` のガントの図など）も同じように入口へまとめる。どれをまとめたかと理由を対応結果に書く。
- まとめた区画の一覧のページがなければ、組み立ての中で作る（`SPECDOJO_DOCS_SCOPE=projects` のときだけ）。入口からまとめたページをすべて開ける。
- 既定の組み立て（docs.specdojo.org・`/next/`）と `docs:dev` のサイドバーは変えない。
- 単体テストで、projects の範囲で外れること・入口が残ること・既定の範囲で変わらないことを確かめる。
- `cli:CHANGELOG.md` の `[Unreleased]` の YYHB の行に、まとめた区画を足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`（cli）と文書の検査が通る。
- オーケストレーターが、取り込んだ docs-site で prj-0001 を手元で組み立て、個票のページ（`pjr-56gf`）が 100 KB 未満であることを確かめる。

## 4. 作業内容

| No  | 作業                                                           | 担当                  | 状態 | メモ |
| --- | -------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | grade の結果・報告などをサイドバーの入口にまとめ、テストを書く | executor              | open | -    |
| 2   | CHANGELOG を足す                                               | executor              | open | -    |
| 3   | 取り込み、手元で組み立てて大きさを確かめる                     | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
