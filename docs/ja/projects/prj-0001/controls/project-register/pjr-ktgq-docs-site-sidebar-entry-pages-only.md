---
specdojo:
  id: prj-0001:pjr-ktgq-docs-site-sidebar-entry-pages-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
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
- 上の 2 つだけで個票のページのサイドバーが十分に小さくならない場合は、ほかの生成物の区画（`schedule/generated/`・`execution/generated/` のガントの図など）も同じように入口へまとめる。どれをまとめたかと理由を対応結果に書く。
- まとめた区画の一覧のページがなければ、組み立ての中で作る（`SPECDOJO_DOCS_SCOPE=projects` のときだけ）。入口からまとめたページをすべて開ける。
- 既定の組み立て（docs.specdojo.org・`/next/`）と `docs:dev` のサイドバーは変えない。
- 単体テストで、projects の範囲で外れること・入口が残ること・既定の範囲で変わらないことを確かめる。
- `cli:CHANGELOG.md` の `[Unreleased]` の YYHB の行に、まとめた区画を足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`（cli）と文書の検査が通る。
- オーケストレーターが、取り込んだ docs-site で prj-0001 を手元で組み立て、個票のページ（`pjr-56gf`）のサイドバーが 40 KB 未満であることを確かめる（2026-12-12、PJR-9Q4R の決定で 100 KB 未満のページ全体の目安から改めた。本文の大きい個票はページ全体で 100 KB を超えてよい）。

- 2 回目（2026-12-12）: 1 回目（cli `9a74b96`、grade の結果と報告をまとめた）の後、オーケストレーターの手元の組み立てで個票のページは約 140 KB だった。生成物の区画（`schedule/generated`・`execution/generated`・`010-deliverables-catalog/generated`・`routines/generated`・`jobs/generated`）も入口へまとめ、それぞれの一覧のページが作られて入口からすべて開けることを単体テストで確かめる。CHANGELOG の行と対応結果に、まとめた区画と理由を足す。

## 4. 作業内容

| No  | 作業                                                           | 担当                  | 状態 | メモ                                                                                                                                                                                                               |
| --- | -------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | grade の結果・報告などをサイドバーの入口にまとめ、テストを書く | executor              | done | `section-entry-pages.ts` を追加し config・kata-staging へ接続。テストあり。                                                                                                                                        |
| 2   | CHANGELOG を足す                                               | executor              | done | YYHB の行に追記。                                                                                                                                                                                                  |
| 3   | 取り込み、手元で組み立てて大きさを確かめる                     | specdojo-orchestrator | open | cli の develop へ a84c67e で取り込んだ（未 push）。手元の組み立てで個票のページ約 106 KB（サイドバー約 32 KB）、成果物約 31 MB。取り込んだ develop で全件のテストが通った。100 KB の目安の扱いは PJR-9Q4R で決める |
| 4   | 生成物の区画も入口にまとめる（2 回目）                         | executor              | done | 5 区画を `SECTION_ENTRY_DIRS` に追加。テストあり。                                                                                                                                                                 |

## 5. 対応結果

- `cli:packages/docs-site/.vitepress/section-entry-pages.ts` を追加した。`SPECDOJO_DOCS_SCOPE=projects` のとき、`execution/grade/` と `execution/reports/` の区画を、サイドバーでは一覧のページ（`index`）への入口 1 件にまとめる。ページ自体は公開する。
- 一覧のページは `kata-staging.ts` の projects の範囲で、各 project のステージングに `index.md` として作る（利用側に同じファイルがあれば作らない）。入口からまとめたページ（`.md`）をすべて開ける。
- 既定の範囲では項目を変えない。テストは `cli:tests/packages/docs-site/section-entry-pages.test.ts`。`cli:CHANGELOG.md` を更新した。
- 上の 2 つ以外の区画（`schedule/generated/` など）はまとめていない。100 KB 未満に届くかは手元の組み立てで確かめる必要があり、届かなければ区画を足す。
- 2 回目: 1 回目の後も個票のページが約 140 KB だったため、生成物の区画 `execution/generated`・`schedule/generated`・`010-deliverables-catalog/generated`・`routines/generated`・`jobs/generated` も入口へまとめた（手元の内訳で件数の多い区画）。各区画に一覧の `index.md` を projects の範囲で作り、入口からすべて開ける。単体テストで入口化と一覧の生成を確かめた。CHANGELOG の YYHB の行にも足した。上の「まとめていない」は 1 回目の時点の記述。
- 残課題: 作業 3 はオーケストレーターが行う。grade の結果の `.yaml` は一覧のページに載せていない（YAML の表示のページは別の仕組みで生成されるため）。

## 6. 関連ドキュメント

- 親: PJR-YYHB（個票を外した変更）。
