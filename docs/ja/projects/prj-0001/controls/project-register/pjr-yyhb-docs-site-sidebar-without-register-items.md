---
specdojo:
  id: prj-0001:pjr-yyhb-docs-site-sidebar-without-register-items
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-11T14:03:48Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T23:34:15Z"
  conclusion: 個票をサイドバーから外し、成果物は約 43 MB（gzip）になった（cli 064de82）。個票のページの 100 KB の目安は PJR-KTGQ へ引き継ぐ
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

- `SPECDOJO_DOCS_SCOPE=projects` の組み立て（projects.specdojo.org）で、サイドバーの「プロジェクト登録簿」の下に個票（`controls/project-register/pjr-*.md`）を 1 件ずつ並べない。登録簿の一覧（`pjr-index`）と集計ビュー（`pjr-views-by-*`）への入口は今までどおり残す。個票のページそのものは組み立てて公開し、一覧・集計ビュー・wikilink・検索から開ける。
- 既定の組み立て（docs.specdojo.org・`/next/`）と、手元の `docs:dev` の動きは変えない。どの範囲の組み立てで外すかを、`cli:packages/docs-site/.vitepress/` の既存の除外（`exec-record-paths.ts` の実行記録の除外など）と同じ形で 1 か所に定め、理由をコメントに書く。
- 個票のページを開いたとき、サイドバーで「プロジェクト登録簿」の区画が開き、一覧への入口が見える（どこにいるかが分かる）。前後のページ（prev / next）のリンクが、外した個票の間で壊れない。
- 外すことを、サイドバーを組み立てる関数のユニットテストで確かめる。projects の範囲では個票の項目が無く一覧の入口がある場合と、既定の範囲では今までどおり個票が並ぶ場合の両方を確かめる。
- 手元での組み立て直しと、個票のページの大きさ・成果物の大きさの確かめは、オーケストレーターが行う（目安: 個票のページが 100 KB 未満、成果物が 50 MB 未満）。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。運用手順 `opr-docs-site-publishing` の、サイドバーと配置の待ち時間（30 分に延ばした件）の記述を合わせる。

## 4. 作業内容

| No  | 作業                                                      | 担当                  | 状態 | メモ                                                                                                                       |
| --- | --------------------------------------------------------- | --------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | projects の範囲でサイドバーから個票を外し、テストを足す   | executor              | done | `register-item-paths.ts` を足し `config.mts` の `transformSidebar` から呼ぶ。テスト 9 件通過                               |
| 2   | 運用手順の記述を合わせる                                  | executor              | done | `opr-docs-site-publishing` の組み立て・公開の段に追記                                                                      |
| 3   | 手元で組み立てて大きさを確かめ、cli の develop へ取り込む | specdojo-orchestrator | open | 取り込んだ（未 push）。成果物は約 43 MB で目安を満たしたが、個票のページは約 200 KB で 100 KB の目安に届かない（対応結果） |

## 5. 対応結果

- 実施内容: `SPECDOJO_DOCS_SCOPE=projects` の組み立てでだけ、サイドバーから個票（`controls/project-register/pjr-*.md`）の項目を外した。`pjr-index` と `pjr-views-by-*` への入口は残し、「プロジェクト登録簿」の区画は `collapsed: false` にして、個票のページを開いても一覧への入口が見えるようにした。外す規則は `cli:packages/docs-site/.vitepress/register-item-paths.ts` の 1 か所に定め、理由をコメントに書いた。既定の範囲と `docs:dev` は変えていない。
- prev / next: 個票はサイドバーの項目に無いため、VitePress はそのページに prev / next を出さない（リンクは壊れない）。個票のページ自体は従来どおり組み立てる。
- テスト: `cli:tests/packages/docs-site/register-item-paths.test.ts` で、projects の範囲では個票が無く一覧の入口がある場合と、既定の範囲では 4 項目が残る場合を確かめた。
- 運用手順: `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md` の「workflow の段の要点」に、サイドバーの扱いと、配置の待ち時間を 30 分に延ばした件を書いた。
- 残課題: 手元での組み立て直しと、個票のページ（目安 100 KB 未満）・成果物（目安 50 MB 未満）の大きさの確かめ、cli の develop への取り込みは、オーケストレーターが行う。`transformSidebar` の呼び出しは実際の組み立てで確かめていない（純粋関数のテストのみ）。

- オーケストレーターの確かめ（2026-12-12 未明）: 5.8 の手元の clone で、この変更の docs-site（`5e34365`）を `SPECDOJO_DOCS_SCOPE=projects` で組み立てた。69 秒、最大のメモリ約 6.3 GB、ページ 1,966。成果物は 368 MB（tar）・約 43 MB（gzip）で、前の 204 MB（GitHub の成果物）から大きく減り、目安の 50 MB 未満を満たした。
- 個票のページ（`pjr-56gf`）は約 860 KB から約 200 KB になったが、目安の 100 KB 未満には届かない。サイドバーは約 134 KB・リンク 328 本で、内訳は grade の結果 139、schedule の生成物 48、実行の生成物 32、夜の報告 26、成果物カタログの生成物 22 など。grade の結果と夜の報告は日々増えるため、同じ扱い（一覧への入口だけにする）を別の項目で検討する。
- 個票の項目はサイドバーに 8 本（登録簿の一覧と集計ビューなど）だけ残り、「プロジェクト登録簿」の区画がある。cli の develop へ取り込んだ（push していない）。close は、100 KB の目安の扱いを利用者が決めてからにする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
