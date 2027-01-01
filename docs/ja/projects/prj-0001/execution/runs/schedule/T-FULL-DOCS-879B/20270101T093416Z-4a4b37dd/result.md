---
specdojo:
  id: prj-0001:xer-t-full-docs-879b-20270101t093416z-4a4b37dd
  type: exec-result
  task_id: T-FULL-DOCS-879B
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-879B/20270101T093416Z-4a4b37dd/plan.md
  started_at: "2027-01-01T09:34:31.683Z"
  completed_at: "2027-01-01T09:51:08.986Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md
---

# Edit Result

## 1. 実施内容

- `sac-integrity` の 3 か所を、根拠の `nfr-integrity` の「測定・検証方法」に合わせて直しました。
- major の F003 と F007: `SAC-INT-07` は、欠落が 1 件でもあれば不合格とします。タスクの状態の変更を拾う元が決まるまでは、欠落がなくても未確認とし、合格にしません。
- F001・F002・F005・F009・F010: 合格を止め、次のリリース前の判定までに解消する論点に `SAC-INT-07` を加え、重複していた文を統合しました。
- 残した指摘は F004（相手の `sac-reliability` 側の直し）、F006（大きさの minor）、F008（判断が要る指摘）、F011（`_TODO_` の印だけが残る major）です。理由は申し送りにあります。
- executor の `prettier` と `markdownlint` の確認は合格し、runner が実行した検査も合格しました。変更の種類に当たらない検査は、非適用としてスキップされています。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: `SAC-INT-07` の判定方法に、拾う元が未決の間は未確認とする扱いを加え、分母 0 の除外は拾う元が決まった後だけに適用するようにしました。未決事項の表の `SAC-INT-07` の当面の扱いも同じ内容に変えました。末尾の段落では、次のリリース前の判定までに解消する論点に `SAC-INT-07` を加え、重複する文を統合しました。

## 3. 申し送り

- F004（相手の文書の直し）: cli:docs/ja/product/070-system-acceptance-criteria/sac-reliability.md の概要の対象外に「`sac-availability`、…`sac-integrity`（どちらも未作成）」とあるが、両方とも今は存在する。「（どちらも未作成）」を削り、[[sac-availability]] と [[sac-integrity]] の参照に直す。
- F008（判断が要る指摘）: タスクの状態の変更を何から拾って実行 event と照合するかは、根拠の nfr-integrity でも `_UNDECIDED_` で、`QE` が次のリリース前の判定までに決める。決まるまで SAC-INT-07 は合格にならない。決まったら nfr-integrity を先に直し、SAC-INT-07 の操作・判定方法と未決事項の表に反映する。
- F011（印だけが残る指摘）: `_TODO_` の「文書の参照切れを全件数える手段がない」は nfr-integrity の「検知の不足」と一致する未整備の課題のため残した。`DEV` が次のリリース前の判定までに手段を用意する。
- F006（大きさの minor）: 受入条件 8 件それぞれの前提・操作・期待結果・判定方法は合否の判断に要るため、長さだけを理由に削らなかった。重複していた末尾の文は統合した。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（変更は cli のプロダクト文書だけで、docs/ja/projects/ 配下の成果物を変更していない）

## 4. 進め方と型の適用

指摘は根拠の `nfr-integrity` の「測定・検証方法」に照らして直し、変更は該当の 3 か所に限りました。対象文書は rulebook の章構成に適合しており、recipe と sample は形式の確認だけに使いました。F006 は、受入条件 8 件それぞれの前提・操作・期待結果・判定方法が合否の判断に要るため、長さだけを理由には削りませんでした。F008 は拾う元が根拠側でも未決のため値を作らず、F011 の `_TODO_` は根拠の「検知の不足」と一致する未整備の課題として残しました。型の気づきはありません。
