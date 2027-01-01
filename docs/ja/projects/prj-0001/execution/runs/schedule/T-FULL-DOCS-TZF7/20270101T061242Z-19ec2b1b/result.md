---
specdojo:
  id: prj-0001:xer-t-full-docs-tzf7-20270101t061242z-19ec2b1b
  type: exec-result
  task_id: T-FULL-DOCS-TZF7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-TZF7/20270101T061242Z-19ec2b1b/plan.md
  started_at: "2027-01-01T06:12:58.486Z"
  completed_at: "2027-01-01T06:18:58.220Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md` を対象に、採点し直して残った指摘を直した。major の F012 は、F009・F013 とあわせて BAC-09 を分けて対応した。
- F006・F011・F014・F015 にも対応した。
- 判断が要る F001・F002・F004・F010 は残した。F003・F005 は申し送りとした。F007 は未解消の見込みで、F008 は他文書の変更が要るため未対応である。
- 親の検証では、`cli` の `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` が成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: BAC-09 を、権限を確認できないときの停止と、PJR-Q6GK に基づく記録時の照合（C-09〜C-11）に分け、担当ロールの不一致だけでは停止しないと明記した。照合の限界には、名簿の agent が行う agent のタスクと runner の自動記録はロールを照合しないことを追記した。BAC-06 の判定方法には AC-04 の項目の確認を加えた。本書の確定が合格や未決の解消を示さないことと、充足状況を PJR-S3VZ で確かめ直すことを追記した。表の重複と、概要・共通前提の言い直しを削った。

## 3. 申し送り

- 判断が要る指摘 (F001, F002, F010): BAC の「一部不足」(BAC-02・03・05〜08) を直すか受け入れるかの判断者と担当 Role code が未定 `(_UNDECIDED_)`。PO または PM が判断者と担当を決め、不足ごとに方針を決めるまで DC-003 は充足としない。
- 判断が要る指摘 (F004): BAC-09 で権限を確認できないときの引き継ぎ先と残す記録を、業務プロセス (bps-task-completion) で定める必要がある。
- F003: 次の不足を追跡する登録項目の起票を提案する (生成された pjr-index の語句検索では該当を確認できなかった): BAC-02・07 の npm package 同梱 rulebook の変化の未検出、BAC-03 の完了条件の定義がない成果物の扱い、BAC-08 の評価不能記録の未作成。BAC-05・06 の残る不足も、対応済みの PJR-715Z / PJR-7TJR 以外の追跡先がない。
- F005: bps-task-completion の「前提条件」(PM の権限を確認できなければ開始しない) に、PJR-Q6GK の決定 (担当ロールの不一致は警告のみ、人のタスクの agent による代行は理由が必須) との関係を追記する見直しが必要。他文書の本文は変えていない。
- F007: 本文は sample の 1.5 倍の上限を超えたままの見込み。主な要因は BAC-01〜09 の 9 シナリオと充足状況・論点の表で、判定に要る内容は削っていない。
- F008: 実装の充足状況の表を登録項目か設計側の対応表へ移すには他文書の変更が要るため未対応。移し先を決めてから本書を参照に置き換える。
- 型の気づき: 文書 ID specdojo:bac-rulebook の「本文要件」と「確認完了の条件」。実装・設計の充足状況を本書に置けるかの定めがなく、また合否を左右する未確定事項が残る文書を ready にしたときの扱いが読み取れず、F008 と F014 の指摘につながった。直し方の案: 充足状況は BAC の本文に置かず登録項目か対応表に置くと定め、ready が示す範囲 (受入条件の内容の確認であり、合格や未決の解消ではない) を 1 文で示す。
- 適用外の検証: `npx specdojo catalog validate`（docs/ja/projects/ 配下の成果物を変更していない (変更は cli のプロダクト文書のみ)）

## 4. 進め方と型の適用

- F012・F009・F013: 権限未確認の停止と記録時の照合を別の前提に分けた。内容は `cli:src/exec/completion-owner.ts` と PJR-Q6GK / PJR-NM1Q に照らした。 - F011: BAC-06 の判定方法に AC-04 の項目の確認を追加した。 - F014: 本書の確定は合格や未決の解消を示さないと追記した。 - F015: PJR-S3VZ で確かめ直すと追記した。 - F006: 表の重複を削った。あわせて概要と共通前提の言い直しも削った。 - F001・F002・F010: 不足を直すか受け入れるかの判断者と担当が未定のため残した。次のアクションは、PO または PM が判断者と担当を決め、不足ごとの方針を決めることである。 - F004: 停止時の引き継ぎ先と残す記録は業務プロセスで定める必要があるため残した。次のアクションは `bps-task-completion` で定めることである。 - F003: 追跡する登録項目の起票が要るため申し送った。 - F005: `bps-task-completion` の本文の見直しが要るため申し送った。 - F007: 本文は sample の 1.5 倍の上限を超えたままの見込みである。判定に要る内容は削っていない。 - F008: 充足状況の表の移動には他文書の変更が要るため未対応とした。次のアクションは移し先を決め、本書を参照に置き換えることである。
