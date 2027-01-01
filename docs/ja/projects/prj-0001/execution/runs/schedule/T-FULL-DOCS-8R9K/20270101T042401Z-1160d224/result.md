---
specdojo:
  id: prj-0001:xer-t-full-docs-8r9k-20270101t042401z-1160d224
  type: exec-result
  task_id: T-FULL-DOCS-8R9K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-8R9K/20270101T042401Z-1160d224/plan.md
  started_at: "2027-01-01T04:24:13.954Z"
  completed_at: "2027-01-01T04:27:31.219Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md
---

# Edit Result

## 1. 実施内容

- grade の指摘 F001〜F012 は、直前の T-FULL-DOCS-888G の直しで反映済みであることを executor が確かめたため、書き直していない。
- 今回の変更は、対象文書のメモの表にあった「契約一覧」の重複を除いた 1 か所である。
- F013 は、`PO` が確定する `_ASSUMPTION_` だけが残るため直していない。メモの表の `_UNDECIDED_` と `_TODO_` も残している。
- 対象文書に「未作成」の記述は残っていない。判断が要る指摘はない。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md`: メモの表の「契約一覧」の重複を除いた（1 行の置き換え）。

## 3. 申し送り

- 進め方と型の適用: grade の記録（2027-01-01T03:32Z）の anchor は T-FULL-DOCS-888G の直しの前の本文を指す。現在の本文と照らし、F001〜F012 は反映済みと判断して書き直さなかった。
- 進め方と型の適用: 次の正本に照らして食い違いがないことを確かめた。F002・F004 は `nfr-availability` の「測定・検証方法」、F005・F008・F009 は `opr-index` の「復元演習」、F003 は `sac-reliability` の `SAC-REL-02`。F006 の「稼働率を算出する専用のコマンドはない」は、`cli:src` を稼働率・uptime・availability で検索して該当する機能がないことを確かめた。`cbt-contracts` に `nfr-avl-*` の行がないという `_TODO_` も今も正しい。
- F013: 「算出の定義は可用性要件の測定・検証方法の案を使う」の `_ASSUMPTION_` は、`PO` が確定するまで残す。メモの表の `_UNDECIDED_` と `_TODO_` も同じく残す。
- 判断が要る指摘: なし。
- 対象外の文書で気づいた点（本タスクでは変えていない）: `nfr-availability` の「関連ドキュメント導線」は `sac-availability` を、`sac-reliability` の「概要」は `sac-availability` と `sac-integrity` を「未作成」と書いているが、どちらの文書も今はある。それぞれの文書の直しで参照に置き換える。
- 型の気づき: なし。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更は cli リポジトリの成果物だけで、`docs/ja/projects/` に及ばない）

## 4. 進め方と型の適用

executor の報告によると、grade の記録（2027-01-01T03:32Z）の anchor は T-FULL-DOCS-888G の直しの前の本文を指すため、現在の本文と照らして F001〜F012 は反映済みと判断した。照合先は、F002・F004 が `nfr-availability` の「測定・検証方法」、F005・F008・F009 が `opr-index` の「復元演習」、F003 が `sac-reliability` の `SAC-REL-02` である。F006 の「稼働率を算出する専用のコマンドはない」は、`cli:src` を稼働率・uptime・availability で検索し、該当する機能がないことを確かめた。`cbt-contracts` に `nfr-avl-*` の行がないという `_TODO_` は今も正しい。F013 の `_ASSUMPTION_`（算出の定義は可用性要件の「測定・検証方法」の案を使う）は、`PO` が確定するまで残す。
