---
specdojo:
  id: prj-0001:pjr-8tcg-orchestrator-handoff-20261215-1409
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-15T14:09:41Z"
  due_on: null
  completed_at: "2026-12-15T14:10:49Z"
  conclusion: 同じ時刻に重複して作った handoff。PJR-BFEW を使う
---

# PJR-8TCG オーケストレーターの引き継ぎ（2026-12-15 14:09 UTC）

## 1. 引き継ぎ元と先

_TODO_: どのセッション・どの LLM から、誰へ引き継ぐかを記載する。

## 2. 有効な承認の範囲

_TODO_: 夜の間に close してよい条件、使わない agent など、引き継ぎ先が従う承認の範囲を記載する。長く効くものは playbook や個票の入力へ移す。ない場合は `-` とする。

## 3. 進行中

- 流している列（`exec queue`）:
  - `20261214-cbt-terms`（stopped、1/2、止まった段: 1、理由: step 1 failed: exit code 1）
  - `cbt-sched-a`（stopped、2/10、止まった段: 2、理由: step 2 failed: exit code 1）
- review の項目:
  - [[prj-0001:pjr-592z-nfr-kata-rubric-v3|PJR-592Z]] nfr の型を grade（rubric v3）の major の指摘で手直しする
  - [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS]] 規模別の kata の組を用意する
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-aqje-civic-guide-glossary|PJR-AQJE]] シビックテック入門ガイドに用語の説明とリンクを足す
  - [[prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy|PJR-R6XC]] 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-mxqb-gui-wireframe-design-rules|PJR-MXQB]] GUI のワイヤーフレームとデザインのルールをどの型で定めるか
  - [[prj-0001:pjr-pst5-docs-site-auth-and-delivery|PJR-PST5]] 文書サイトの閲覧の認証と配信（構築環境・配信先・公開範囲）をどうするか

## 5. 注意点

_TODO_: 会話の中で気づいたことを記載する。決まりになるものは playbook へ移す。ない場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
