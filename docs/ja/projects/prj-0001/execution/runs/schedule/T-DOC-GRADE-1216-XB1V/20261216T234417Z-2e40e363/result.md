---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-xb1v-20261216t234417z-2e40e363
  type: exec-result
  task_id: T-DOC-GRADE-1216-XB1V
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-XB1V/20261216T234417Z-2e40e363/plan.md
  started_at: "2026-12-16T23:44:29.549Z"
  completed_at: "2026-12-16T23:47:18.830Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新である。対象 `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md` に `npx specdojo grade list --target deliverable --path &lt;評価対象&gt;` を `--changed-only` と `--dependency-changed` で実行し、最初と verdict の直前の 2 回とも出力はなかった。`--incomplete` も 2 回とも出力がなく、評価パイプラインは完了している。grade は `needs-work`、score 92、finding は blocker 0、major 2、minor 5、note 0（`graded_at` は 2026-12-16T23:44:15.021Z、`graded_by` は opus-review-executor）。

## 2. 判断根拠

- 完了条件は 4 件中 2 件の充足である。DC-003（BA、本文と参照先だけで判断を終えられること）と DC-004（ARC、同じ説明を 2 か所に持たないこと）が未充足で、DC-001 と DC-002 は充足している。判定はサイドカーの `done_criteria` と finding に基づく。
- DC-004 の未充足: 規模別の採否が「標準ロール」「必須ロールと任意ロール」「規模別の採用パターン」の 3 か所に重複している（F001・F003）。「`owner` と `--by` の違い」の表にも再掲がある（F002）。
- DC-003 の未充足: 「最小運用」「標準運用以上」「拡張運用」が定義されておらず、RACI を使うかどうかと担当展開の 2〜6 を適用するかどうかを判定できない（F004・F005）。
- 前段 `T-DOC-GRADE-1216-AEWR` の直しは、確かめた範囲で実装・schema・rulebook と合っていた。直す前の版との比較では、決まりの意味の変化と、判断に要る情報の欠落は見つからなかった。本文の `exec claim` の例にある `--project`・`--task`・`--by` は、現行の CLI にあることを確認した。
- 直す前の版には `node_modules/specdojo` にある同じ文書を使った。前回の指摘の箇所と行の並びが合うため、直前の版に相当すると判断した。
- 残った finding の分類は次のとおり。直し漏れは F001・F002・F003（F001・F003 の `DEV` の値だけは判断が要る）。判断が要るものは F004・F005・F006・F007。誤検出はない。
- この review run の変更ファイルはない。runner の検証は、適用された `lint:md:changed`、`lint:fm:changed`、cli の `validate:schema` が成功し、ほかは変更の種類により非適用だった。
- 確認できなかった範囲: cli リポジトリの `git log`・`git status` は承認が要るため実行していない。対象外の変更がないことは、前段の evidence の変更一覧だけで確かめた。完了条件の詳細ファイルは開けなかった。

## 3. 未充足事項・改善指示

- F006（判断が要る）: `DEV` の採否が、「標準ロール」（大規模は「原則独立させる」、小規模は「必要時のみ定義する」）と「規模別の採用パターン」（大規模は「必要時」、小規模は「原則省略」）で食い違う。どちらの表の値にそろえるかを人が決める。
- F004・F005（判断が要る）: 「中規模以上では RACI の導入を検討する」と「`pm-raci.md` は、標準運用以上で使用する」の強さが揃わない。選択肢は、(1) 規模の区分に統一して RACI は「検討する」にそろえる、(2) 規模の区分に統一して「使用する」にそろえる、(3) 運用区分を規模とは別の軸として定義する、の 3 つである。決定後は `specdojo:pm-raci-rulebook` の「全体方針」も追従が要る。
- F007（判断が要る）: 技術方針の最終決定、品質基準の最終決定、リリース可否判断の agent 委任が「原則不可」で、「禁止事項」の「agent に最終承認責任を持たせる」の禁止と食い違う。「不可」にして最終判断の列を対応 Role の人間と明示するか、例外の条件と承認者を書くかを決める。
- F001・F003（直し漏れ）: 規模別の採否は「規模別の採用パターン」の表を正本にする。「標準ロール」は責務と兼務先だけにし、「必須ロールと任意ロール」は参照に置き換える。`DEV` の値は F006 の決定に従う。
- F002（直し漏れ）: 「`owner` と `--by` の違い」の表の管理先を「用語定義」へ移し、この節は `--by` の指定と汎用 agent の扱いの原則だけに絞る。
- 本タスクの範囲外の追従: `specdojo:pm-members-rulebook` の「上位の人と組織の定義標準では任意の `roles` も、本形式では必須かつ 1 件以上です」という記述は古い。本標準が人間の `roles` を 1 件以上としたためである。
- 次の進め方: F006、F004・F005、F007 の方針を人が決めた後、直し漏れと合わせて対象文書を直し、再採点する。

## 4. approach に応じた確認

fully-guided の review として確認した。対象文書の rulebook・recipe・sample は `_MISSING_` で、型の欠落の扱いは前段の result に残っている。そこでは `standard-authoring-standard` と既存の本文を基準にしている。成果物は変更せず、再評価もしていない。磨き込みは確かめた範囲で実装や正本と合うが、finding が完了条件 DC-003 と DC-004 に直結して残るため、このタスクの完了を妨げると判断した。

## 5. decision

- verdict: incomplete
