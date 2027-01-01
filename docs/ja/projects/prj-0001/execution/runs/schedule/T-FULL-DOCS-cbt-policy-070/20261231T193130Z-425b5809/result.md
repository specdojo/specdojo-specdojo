---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-policy-070-20261231t193130z-425b5809
  type: exec-result
  task_id: T-FULL-DOCS-cbt-policy-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-policy-070/20261231T193130Z-425b5809/plan.md
  started_at: "2026-12-31T19:31:43.079Z"
  completed_at: "2027-01-01T02:55:24.758Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-policy.md
---

# Edit Result

## 1. 実施内容

- grade の指摘を受け、major の導通テストの公開前後の分離（F001・F006・F007・F009・F010）を直した。
- `wait-checks` の合否条件（F005・F008）を直し、存在する `cbt-contracts` への参照に改めた（F004）。
- F002 と、F003・F011 の残りは、判断や未作成の正本が必要なため申し送る。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: 導通テストの確認内容・道具・関門と公開の条件を、公開前と公開後に分けた。`wait-checks` は終了コード 0 を合格とし、`skipped`・`neutral` と、後の成功で置き換わった取り消しは通過に数える形にした。`cbt-contracts` の「未作成」の記述を削り、wikilink にした。

## 3. 申し送り

- 進め方と型の適用: fully-guided で rulebook・recipe・sample を基準に、指摘の該当箇所だけを直した。template は読んでいない。
- F001・F006・F007・F009・F010: 導通テストの確認内容・道具・関門と公開の条件を、公開前と公開後に分けた。
- F005・F008: 実装 `cli:src/git/github-checks.ts` に照らし、`wait-checks` の終了コード 0 を合格とした。`skipped`・`neutral` と、後の成功で置き換わった取り消しは通過に数える。
- F004: `cbt-contracts` は worktree に存在するため「未作成」の記述を削り、wikilink にした。宣言外の文書だが、記述の正否を確かめるために冒頭と見出しを参照した。
- 判断が要る指摘 F002: 5 段の関門を適用し始める版と、それを決める時期・契機は根拠がないため定めていない。`PO` の決定が必要。
- 判断が要る指摘 F003・F011: 未作成の `nfr-*` 7 分冊などは本文で作れないため、`_TODO_`・`_UNDECIDED_`・`_ASSUMPTION_` を「メモ / 将来課題」に残した。`BA`・`QE` が正本を作った後に、契約の行と関門を足す。
- 型の気づき: `specdojo:cbt-policy-rulebook` の「段と関門」。導通テストの既定は「失敗したら公開しない」だけで、公開後にしか確かめられない導通（公開した package の導入など）の扱いがない。公開前の関門と公開後の確認（公開完了の判定と失敗時の対応）を分けて書けるようにする案。
- 適用外の検証: `npm run validate:history-links`（executor は plan・result・個票などの履歴ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:04.569Z に再開

## 4. 進め方と型の適用

fully-guided で rulebook・recipe・sample を基準に、指摘の該当箇所だけを直した。template は読んでいない。`wait-checks` の合否は実装 `cli:src/git/github-checks.ts` に照らして確かめた。`cbt-contracts` は宣言外の文書だが、記述の正否を確かめるために冒頭と見出しを参照した。判断が要る F002 と、未作成の正本が必要な F003・F011 は値や内容を定めていない。
