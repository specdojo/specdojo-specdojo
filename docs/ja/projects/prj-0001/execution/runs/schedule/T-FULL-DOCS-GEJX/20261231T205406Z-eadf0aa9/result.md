---
specdojo:
  id: prj-0001:xer-t-full-docs-gejx-20261231t205406z-eadf0aa9
  type: exec-result
  task_id: T-FULL-DOCS-GEJX
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-GEJX/20261231T205406Z-eadf0aa9/plan.md
  started_at: "2026-12-31T20:54:19.594Z"
  completed_at: "2026-12-31T20:58:15.583Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-review-verdict.md
---

# Edit Result

## 1. 実施内容

- `br-review-verdict.md` を新規に下書きした。判定規則 `R-01`〜`R-07`、判定例 11 件、verdict ごとの review task の扱い、例外 `E-01`〜`E-04`、未決事項 `U-01`〜`U-05` を記述した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-review-verdict.md`: レビュー判定のビジネスルールを新規に下書きした。review で記録する 6 区分の verdict の判定規則、判定例、review task の扱い、例外、未決事項を記述した。

## 3. 申し送り

- runner の検査は、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` がいずれも passed だった。
- 進め方と型の適用: 参照した型は br-rulebook、br-recipe、br-sample（形式のみ）、br-template。文脈は bps-task-completion、bps-task-verification、prj-overview（BV-03）、review-guide、review の共通規約（xrp-common-conventions-template）、cli の実装（src/exec/review-completion.ts、review-kata.ts、review-subject.ts、src/review/grade.ts、schedule-task.ts）。外部調査と新しい提案値はない。反映対象の `_CONTEXT_` 指示はない。
- カタログの `depends_on` は bps-task-verification だが、verdict の判定は bps-task-completion（P-11）が扱う。本書の `based_on` には両方を入れた。dct-business-model-br.yaml の `depends_on` を PM が見直すこと（bps-task-verification の未決事項と同じ論点）。
- 意図された仕様と実装の差: bps-task-completion は評価結果が最新でなければ review を開始しないとするが、現行の runner は review を進めて grade-stale などを記録する（本書の U-03、判断は PM）。評価不能の補完担当も BPS は QE、実装は review task の owner である（U-04、判断は PM）。
- 未決事項 U-01（未完了と grade-stale の順位、QE）、U-02（note の finding だけの場合、PO）、U-05（verdict が空か不正な場合に完了を止めるか、QE）を承認前に決めること。U-05 は review-completion.ts を読んだ範囲の事実で、ほかの段の検査は未確認。
- review の共通規約は、実行記録を特定できない場合に判断根拠へ記録するとだけ定め、verdict を指定していない。本書の E-02 は bps-task-completion の E-03 に合わせて incomplete とした。共通規約にも verdict を明記するかを PM が確認すること。
- 型の気づき: specdojo:br-rulebook の「ルール（判定/計算）」は同じ入力から同じ結果になることを求めるが、担当者の判断が条件に含まれる判定（今回は「完了を妨げるか」）の書き方がない。直し方の案は、判断に任せる条件は判断する役割、根拠の記録、起点の値を明記すれば許容する、と記述ガイドに加えること。

## 4. 進め方と型の適用

参照した型は `br-rulebook`、`br-recipe`、`br-sample`（形式のみ）、`br-template` である。文脈には `bps-task-completion`、`bps-task-verification`、`prj-overview`（`BV-03`）、`review-guide`、review の共通規約（`xrp-common-conventions-template`）を使った。実装の根拠には cli の `src/exec/review-completion.ts`、`review-kata.ts`、`review-subject.ts`、`src/review/grade.ts`、`schedule-task.ts` を使った。外部調査と新しい提案値はなく、反映対象の `_CONTEXT_` 指示もない。意図された仕様と実装の差、および未決事項 `U-01`〜`U-05` は申し送りに残した。
