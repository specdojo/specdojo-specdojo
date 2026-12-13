---
specdojo:
  id: prj-0001:xer-t-kata-wave-3-tsp-index-sample-140
  type: exec-result
  task_id: T-KATA-WAVE-3-tsp-index-sample-140
  mode: edit
  status: in_progress
  project_id: prj-0001
  started_at: "2026-12-12T16:21:21.312Z"
  agent: specdojo-orchestrator
  execution: human
  approach: finalize
  targets:
    - cli:docs/ja/specdojo/samples/tsp-index-sample.md
---

# Finalize Result

## 1. 実施基準

- 実施手順: [[specdojo:exec-human-finalize-recipe|Human Finalize 実行レシピ]]
- 共通規約: [[specdojo:exec-human-finalize-standard|Human Finalize 実行標準]]

この result を作業指示と確認記録の正本とし、frontmatter の `targets` に含まれる文書だけを確認・修正・確定する。

## 2. 確認チェックリスト

done_criteria の各項目を確認し、満たしていればチェックを付ける。満たせない項目がある場合は「確定判断」を差し戻しにし、理由を「備考」に記録する。

- [x] rulebook の章立てと必須の表に沿っていること（QE / vp-qe-omissions-consistency）
- [x] Sample 記述標準と共通サンプル文脈（駄菓子屋のプロジェクト）に沿っていること（QE / vp-qe-kata-conformance）
- [x] rulebook の禁止事項に当たらないこと（QE / vp-qe-kata-conformance）
- [x] 何を書くかの説明ではなく、テストレベル一覧・スコープ・体制・環境を値で埋めた成果物の実例になっていること（QE / vp-qe-kata-conformance）
- [x] 入口／出口条件（品質ゲート）を、失敗件数や重大度の上限など pass / fail を判定できる基準で示していること（QE / vp-qe-verifiability）
- [x] rulebook に完成例の章を残さず、完成例の正本が sample だけになっていること（ARC / vp-arc-conciseness）

- [x] 確定対象の本文に未反映の `_CONTEXT_:` が残っていない（残っていれば承認せず、draft へ差し戻す）

## 3. 確定対象

最終確認と frontmatter の `status` の `ready` への昇格が済んだ対象にチェックを付ける。

- [x] 成果物: `cli:docs/ja/specdojo/samples/tsp-index-sample.md`

## 4. 確定判断

- judgement: 承認

## 5. 備考

- 2026-12-13: オーケストレーター（specdojo-orchestrator）が [[prj-0001:pjr-p003-kata-finalize-by-orchestrator|PJR-P003]] により承認し、`status` を `ready` にした（cli の文書は `feature/kata` へ commit）。
- 根拠: grade: sample pass 96（2026-11-30、major 0、opus-review-executor）、rulebook pass 96（2026-11-30、major 0）。観点: `vp-qe-omissions-consistency` 水準 4, `vp-qe-kata-conformance` 水準 3, `vp-qe-verifiability` 水準 4, `vp-arc-conciseness` 水準 4。
- 確かめたこと: 本文に未反映の `_CONTEXT_:` が無いこと、型の rulebook・sample がともに `pass` であること。
