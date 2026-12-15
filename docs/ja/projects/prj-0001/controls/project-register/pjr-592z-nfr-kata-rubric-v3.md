---
specdojo:
  id: prj-0001:pjr-592z-nfr-kata-rubric-v3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T09:10:17Z"
  derived_from:
    - PJR-7MZC
---

# PJR-592Z nfr の型を grade（rubric v3）の major の指摘で手直しする

## 1. 概要

PJR-7MZC の後の grade で needs-work になった nfr の rulebook 2 件と sample 8 件の major の指摘（判断の繰り返し、運用の記述の比率、測定方法と判定のずれ）を直す

## 2. 入力

- 2026-12-15、indie が推奨（別の todo で手直し）を承認。前回の grade（2026-12-08、rubric v2）は全 pass

## 3. 完了条件

- 型の grade（run `cbt-7mzc-grade`、rubric v3）で needs-work になった nfr の 11 文書の major の指摘を直している。指摘は prj-0001 の `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.nfr-*.yaml` にある。対象は `nfr-integrity`・`nfr-security-safety` の rulebook と、`nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability` の sample（cli の `docs/ja/specdojo/rulebooks/`・`docs/ja/specdojo/samples/`）。
- rulebook の判断の繰り返しは、正本の箇所に 1 回だけ書き、ほかは参照にする。
- sample の運用・検証の章の比率の指摘は、共通の正本にある運用の記述の再掲を参照に置き換えて減らす。業務の検証（要件の測定方法）は残す。
- sample の測定方法・判定の指摘（照合の時点・期間、期限の判定、母数、復元後の照合項目など）は、要件の基準と測定方法が一意に合否を決められるように直す。要件の基準の値そのものは変えない。直し方に業務の判断が要るものは `_ASSUMPTION_` を付けて対応結果に書く。
- PJR-7MZC で切り替えた検証先（cbt-contracts の「サービスの品質」の行）は変えない。
- minor の指摘は、major を直す箇所に関わるものだけ直す。
- 対応結果に、指摘ごとの直した箇所を表で書く。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
