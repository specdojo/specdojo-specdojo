---
specdojo:
  id: prj-0001:xer-t-full-docs-bp5b-20270101t050016z-d20cb52e
  type: exec-result
  task_id: T-FULL-DOCS-BP5B
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-BP5B/20270101T050016Z-d20cb52e/plan.md
  started_at: "2027-01-01T05:00:29.442Z"
  completed_at: "2027-01-01T07:40:07.866Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md
---

# Edit Result

## 1. 実施内容

- 対象の `br-routine-action-routing.md` に、採点で残った指摘への対応を反映した。executor の報告によれば、累積の差分で plan を満たしており、再開後の追加編集はない。`status` は `draft` のままである。
- F001・F003〜F008 に対応した。F002 は対象外のカタログへの指摘、F009 は人の判断待ちの印であるため、直していない。
- 本文は 5,031 字から 4,456 字になった。sample（1,786 字）の約 2.49 倍で、F005 の major の上限 2.5 倍を下回るが、minor の上限 1.5 倍は超えたままである。
- runner が実行した検査は、適用対象がすべて passed で、ほかは変更の種類により `not_applicable` である。executor が実行した `prettier --check` も passed である。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md`: `R-07` に、委譲先が終了コード 75 でスキップ終了した場合の規定を足した。この規定は判定表より優先し、review も統合もせず、作業場所を残さず、スキップとする（F001・F006・F008）。Job の review の判定値は、名前が `br-review-verdict` と同じで、選ぶ条件は `xrp-job-template.md` に従うと明記した（F003）。`U-01` の行の重複を削って `R-04` の参照にした（F004）。事前判定で実行する例、`partial` の Run の例、`failed` の Run の例を足した（F007）。あわせて重複する記述と判定例を削り、`R-01` の列挙を schema の参照に置き換え、判定例を 1〜16 に振り直した（F005）。

## 3. 申し送り

- 型の気づき以外の判断事項と残件は、executor の申し送り（F002、終了コード 75 の実装と仕様の食い違い、F009、F005、`tmp/count-size.mjs`）を参照する。
- 判断が要る指摘（F002）: `dct-business-model-br.yaml` の `br-routine-action-routing` の `overview` が旧 kind（register / exec-auto / exec-resume / exec-cycle / job）のままで、本文と現行 schema の `job` / `specdojo` と食い違う。対象外の文書のため直していない。案: 「routine の action kind（`job` / `specdojo`）別の委譲先・実行制御・段の結果区分を定義する」に改める。
- 実装と仕様の食い違いの確認（ARC/PM）: 統合前 review を通る Job が専用 worktree の中で終了コード 75 を返すと、`cli:src/exec/run/job.ts` は worktree と branch を強制削除し、その中の job run の記録と途中の出力も失われる。`bps-routine-register-schedule-cycle` の `E-03`（利用上限・中断では作業場所と理由を保持する）と合わない可能性がある。`R-07` は現行の動きを記述した。保持すべきなら、実装と `R-07` を別の項目で直す。
- F009: `U-01` の `_UNDECIDED_` と `_ASSUMPTION_` は、ARC が決めるまで残す。
- F005: 本文は sample の約 2.49 倍で、minor の上限 1.5 倍は超えたままである。major の上限まで約 9 字しか余裕がないため、次に加筆するときは同じ分量を削る必要がある。
- 型の気づき: `specdojo:br-sample`（大きさの基準）。複数の規則と分岐ごとの判定例を持つ BR は、単一の判定を扱う sample（1,786 字）の 2.5 倍に収まりにくく、判定例を削る必要が生じた。案: 規則数や判定例の表を考慮した上限にするか、複数の規則を持つ sample を大きさの基準に加える。
- 前の試行が作った空のファイル `tmp/count-size.mjs` が worktree に残っている（`tmp/` は commit の対象外）。
- 適用外の検証: `specdojo catalog validate`（成果物の変更はプロダクトリポジトリだけで、`docs/ja/projects/` 配下の成果物を変えていない）

## 4. 進め方と型の適用

型は、`br-rulebook` を構成と必須要素の正本、`br-recipe` を内容の確認、`br-sample` を形式と大きさの参考として使い分けた。 F001・F006・F008 は、`cli:src/exec/run/job.ts` を読んで現行の動きを確かめた。終了コード 75 の時は作業場所と branch を消して同じコードで終わり、ロック待ちの超過は専用 worktree の経路を通らない。F003 は、`xrp-job-template.md` の完了条件・判断手順と `R-07` の表が合うことを確かめた。 削除・統合の根拠は次のとおり。 - 冒頭の要約文と適用範囲の行は、適用場面と重なるため削るかまとめた。 - 旧 kind 廃止の参照（`PJR-78MQ`）は、現行の判定に要らないため削った。 - `R-01` のキーと型の列挙は、`routine.schema.yaml` が同じ条件を持つことを確かめて参照に置き換えた。schema にない `exec` と `--project` の禁止は残した。 - `skip_when` の指定条件と、全体結果の集約先の重複参照を削った。 - 例外表の「後段を続ける」は、`R-02` が定めるため削った。 - 規則を言い直すだけの判定例 3 件（busy のスキップ、`R-02` の後段の実行、`E-02`）を削り、番号を 1〜16 に振り直した。 - PM と OPS を挙げる一文は削った。両者は出力と例外の表に残る。
