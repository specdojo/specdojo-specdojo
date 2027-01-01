---
specdojo:
  id: prj-0001:xer-t-full-docs-4kwf-20270101t043514z-fbd79627
  type: exec-result
  task_id: T-FULL-DOCS-4KWF
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4KWF/20270101T043514Z-fbd79627/plan.md
  started_at: "2027-01-01T04:35:29.420Z"
  completed_at: "2027-01-01T07:28:04.038Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md
---

# Edit Result

## 1. 実施内容

- grade result の指摘のうち F002・F004・F005 を、`br-actor-assignment` の修正で解消しました。
- F001 は判断が要る指摘として申し送り、本文は変えていません。
- F003（major、分量）は言い直しの削減にとどまり未解消です。意味を落とさずに上限まで減らすことはできず、文書の分割には人の判断が要ります。直した後の字数は計測していません。
- 親の runner が実行した検査のうち、適用対象となった lint と `validate:schema` はすべて passed でした。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md`: grade の指摘 F002（指名の無効条件と段不一致の条件の重複）、F004（同時実行上限の判定に使う入力の不足）、F005（未知のロールに対応する例外 ID の欠落）を直し、分量を抑えるための言い直しの削減を行いました（追加 21 行、削除 22 行）。

## 3. 申し送り

- 判断が要る指摘 F001: `br-task-selection-strategy` の対象外は、担当ロール・実行区分・mode による候補の絞り込みを `br-actor-assignment` の責務としている。本書はロール・mode によるタスク候補の絞り込みを定めていない。本書に規則を置くか、戦略側の参照先を `bps-task-selection-preparation` の `S-01` などへ直すかを決める必要がある。本書の対象外に書くだけでは相手の記述と食い違うため、変更していない。
- 判断が要る指摘 F003（major）: 本文は sample の上限（2.5 倍、約 4,465 字）を大きく超えたまま。残りは入力・規則・判定例・例外で、削るには判定例を減らすか、register・job・claim の規則を別の BR へ分割する判断が要る。
- 型の気づき: 文書 `specdojo:br-rulebook` / `specdojo:br-sample`、分量の指標。sample は判定規則が 3 件の単純な題材で、起点が複数あり例外が 10 件ある BR は、言い直しを除いても上限を超える。直し方の案: 規則・例外の多い題材の sample を足すか、規則数に応じた目安にする。分割する基準を rulebook に具体化する。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:25:56.416Z に再開

## 4. 進め方と型の適用

fully-guided の磨き込みとして、grade result の指摘に対象を絞って既存の記述を直しました。F002・F004・F005 は修正しました。F001 は本書の対象外に書くだけでは `br-task-selection-strategy` の記述と食い違い、責務の所在を決める判断が要るため変更していません。F003 は判定例の削減か BR の分割という判断が要るため、言い直しの削減にとどめました。型の気づきは、`specdojo:br-rulebook` と `specdojo:br-sample` の分量の指標について executor の申し送りに記載があります。
