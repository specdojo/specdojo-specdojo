---
specdojo:
  id: prj-0001:pjr-1fyb-sidebar-deprecated-test-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-14T22:41:49Z"
  completed_at: "2026-12-14T23:17:12Z"
  conclusion: 文書サイトの型のメニューの分類の設定に deprecated の小分類を書けるようにし、テストの分類の末尾に「旧試験の型（deprecated）」として PJR-KV9V の 13 種類を置いた（64ff06d）。設定の無い分類の deprecated の型は今までどおり出さない
  derived_from:
    - PJR-KV9V
---

# PJR-1FYB 文書サイトの型のメニューで旧試験の型を deprecated の小分類に置く

## 1. 概要

PJR-KV9V で deprecated にした試験の型 13 種類を、文書サイトの型のメニューのテストの分類の末尾にある deprecated の小分類に並べ、CBT の型と区別して読めるようにする

## 2. 入力

- 利用者の依頼（2026-12-15）: 旧テストの kata はサイドバーで違いが分かるよう deprecated のサブメニューを作り、そちらに移す。CBT の確認のため site/next に出す
- 今のメニューは status が deprecated の型を出さない（sidebar-kata.ts の isActive）

## 3. 完了条件

- 文書サイトの型のメニュー（`packages/docs-site/.vitepress/sidebar-kata.ts`・`sidebar-kata-config.ts`）で、「テスト」の分類の末尾に deprecated の小分類（表示名は「旧試験の型（deprecated）」）があり、PJR-KV9V で deprecated にした 13 種類がその中に並んでいる。13 種類は `atc`・`atc-index`・`etc`・`etc-index`・`itc`・`itc-index`・`stc`・`stc-index`・`utc`・`utc-index`・`tsp-index`・`imp-test`・`trc-requirements-to-tests`。
- 各種類の下には、今の有効な型と同じく、その rulebook から辿れる sample などの文書が並ぶ。
- 「テスト」の分類の通常の項目は CBT の 5 種類のままで、deprecated の型は通常の項目に混ざらない。
- 仕組みは設定で開く形にする。分類の設定に deprecated の小分類（表示名と並べる型の名前）を書いたときだけ、その型を status に関わらず小分類へ置く。書いていない分類では、今までどおり deprecated の型をメニューに出さない。`pm-issue-log` など、ほかの deprecated の型の扱いは変えない。
- `sidebar-kata-config.ts` の先頭の説明に、deprecated の小分類の書き方を足している。
- `tests/packages/docs-site/sidebar-kata.test.ts` に、小分類に置かれること、設定の無い分類の deprecated の型が出ないことのテストを足している。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                    |
| --- | -------------------------------------------------------------- | ---- | ---- | --------------------------------------- |
| 1   | 型のメニューに deprecated の小分類を足し、旧試験の型を並べる   | DEV  | done | `cli` の `sidebar-kata.ts` と設定を変更 |
| 2   | 小分類への配置と、設定の無い分類で出ないことのテストを追加する | DEV  | done | テストの実行は親の検証で行う            |

## 5. 対応結果

- 分類の設定に `deprecated`（表示名と rulebook 名）を書くと、その型と、rulebook から辿れる recipe・sample・template を分類の末尾の小分類に置くようにした。
- 「テスト」の分類に「旧試験の型（deprecated）」を設定し、13 種類を並べた。13 種類には recipe・template が無いため、小分類はルールとサンプルのメニューに出る。
- 成果物は次の 3 ファイル。
  - `cli:packages/docs-site/.vitepress/sidebar-kata.ts`
  - `cli:packages/docs-site/.vitepress/sidebar-kata-config.ts`
  - `cli:tests/packages/docs-site/sidebar-kata.test.ts`
- 残課題: `site/next` への公開は本タスクに含めていない。

## 6. 関連ドキュメント

- `PJR-KV9V`: 13 種類の試験の型を deprecated にした項目。
