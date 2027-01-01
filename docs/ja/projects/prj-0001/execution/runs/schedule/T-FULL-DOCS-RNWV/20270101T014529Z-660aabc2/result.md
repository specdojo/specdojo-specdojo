---
specdojo:
  id: prj-0001:xer-t-full-docs-rnwv-20270101t014529z-660aabc2
  type: exec-result
  task_id: T-FULL-DOCS-RNWV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-RNWV/20270101T014529Z-660aabc2/plan.md
  started_at: "2027-01-01T01:45:43.491Z"
  completed_at: "2027-01-01T01:50:55.420Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-reliability.md
---

# Edit Result

## 1. 実施内容

- `nfr-reliability.md`(非機能要件・信頼性)の採点の指摘 F001〜F010 を直した。F011(未決の目印の残り)は `PO` の判断が要るため直さず、申し送った。
- 指摘の突き合わせ先(`sac-reliability`・`opr-index`・`cbt-contracts`・`cbt-policy`・`nfr-availability`・`nfr-integrity`・PJR-B9FC・`src/exec/run/shared.ts`・vitest の設定)は、executor が読み取りだけで照合した。
- runner の検査のうち適用されたもの(`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`)は、すべて passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-reliability.md`: 採点の指摘 F001〜F010 に対応する修正を加え、`prettier` で整形した(43 行追加、34 行削除)。F001 と F010 で `PO` の判断が要る点は、申し送りのとおり未決である。F010 については、決まるまでは `PO` が版ごとに公開を判断すると本書に書いた。F011 の目印は残した。

## 3. 申し送り

- 判断が要る指摘 F011（major、`vp-qe-config-validity`）: `_UNDECIDED_`・`_ASSUMPTION_`・`_TODO_` は残した。`nfr-rel-001` の基準は暦月 1 か月分の実績が出た後に、`nfr-rel-002`〜`nfr-rel-007` の仮の基準値は承認として、どちらも `PO` が決める。根拠なく目印を消すと仮の値が確定値に見えるため消していない。
- 判断が要る点（F001）: agent を指名した run が配布の既定で利用制限により停止したとき、`nfr-rel-002` の回復の失敗に数えるかを `PO` が決める。`sac-reliability` の「メモ / 将来課題」と同じ論点である。
- 判断が要る点（F010）: `nfr-rel-005` 以外の要件の fail・未確認で公開を一律に止めるかを `PO` が決める。決まるまでは `opr-index` の承認の定めに合わせ、`PO` が版ごとに判断すると本書に書いた。
- 次の作業（F002）: `DEV` が、PJR-B9FC の「rate limit 検出の確認結果と別項目案」をもとに、利用制限の誤分類を直す `issue` を起票する。登録簿の一覧と派生項目の表を検索した範囲では、起票済みの項目は見つからなかった。
- 次の作業（F005）: `OPS` が `opr-index` の月次点検の表に `nfr-rel-001` の集計を足す。
- 次の作業（F007）: `QE` が `cbt-contracts` の「サービスの品質」に `nfr-rel-002`〜`nfr-rel-007` の行を足し、テストが条件をすべて覆うかを照合する。
- ほかの文書の古い記述（本タスクでは変えていない）: `nfr-index` は `nfr-reliability` を、`sac-reliability` は `sac-integrity` を、`cbt-contracts` は機密性・安全性のほかの 7 分冊を、`opr-index` は `opd-monitoring`・`opd-incident-response`・`opr-incident-response`・`opr-routine-monitoring` を未作成としている。`nfr-reliability`・`sac-integrity`・`opr-incident-response`・`opr-routine-monitoring` と、7 分冊のうち 6 つ（`nfr-performance` 以外）は作成済みである。`opd-*` の 2 つは、本書と `nfr-availability` が wikilink で参照しているが、ファイルの有無は確かめていない。
- 型の気づき: `specdojo:nfr-reliability-rulebook` の「測定・検証方法」は、現在の実装が基準を満たさない見込みのとき、その課題と是正の追跡先をどこに書くかを定めていない。そのため備考の欄に詰め込みやすい。直し方の案: 要件一覧の表の下に「現状の課題」を箇条書きで置き、登録簿の項目と担当の Role code を書く、という一文を足す。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ の成果物を変えていないため）

## 4. 進め方と型の適用

採点の指摘は、正本や実装と読み取りで照合してから直した。決まりの意味を変えないと解けない F011 は直さなかった。根拠なく `_UNDECIDED_`・`_ASSUMPTION_`・`_TODO_` を消すと、仮の値が確定値に見えるためである。次のアクションは、`PO` による基準値の決定と承認である。変更は対象成果物の 1 ファイルだけで、ほかの文書の古い記述は直さず申し送った。型(`specdojo:nfr-reliability-rulebook`)の気づきも型を変えずに申し送った。
