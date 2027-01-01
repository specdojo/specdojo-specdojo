---
specdojo:
  id: prj-0001:xer-t-full-docs-9sem-20270101t013814z-2a7bff1c
  type: exec-result
  task_id: T-FULL-DOCS-9SEM
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-9SEM/20270101T013814Z-2a7bff1c/plan.md
  started_at: "2027-01-01T01:38:28.224Z"
  completed_at: "2027-01-01T01:54:16.296Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-test-code.md
---

# Edit Result

## 1. 実施内容

- 採点の指摘のうち、major の F005 と minor の F001・F003・F004 を `cbt-test-code.md` で直した。
- note の F002（分量）は一部の対応にとどまる。executor の手元の概算では sample の約 1.7 倍（grade の計測では修正前 1.78 倍）で、上限の 1.5 倍を超えたままである。
- あわせて、`cbt-smoke` を未作成とする古い記述を直した。
- 親の runner の検査は、適用されたものがすべて passed だった。適用されないものは `not_applicable` と記録されている。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-test-code.md`: `github-checks.test.ts` の最上位の `describe` を契約一覧と同じ 6 つに直した。停止理由の追記先は、テスト名か入れ子の `describe` に限った。人が行うテストの記録の置き場は、`cbt-policy`・`cbt-contracts` に合わせて登録簿の個票にした。未決の事項は `_UNDECIDED_` とし、決まりが確定して実装だけが残るものは「作業」の行に分けた。`cbt-smoke` を未作成とする記述を直し、メモの対応する行を削除した。重複する記述も一部削った。

## 3. 申し送り

- 判断が要る点（QE）: 人が行うテストの記録を、登録簿の個票のままにするか、契約ごとのファイル（案: `records/manual-tests/`）に分けるか。上流の `cbt-policy` と `cbt-contracts` でも `_UNDECIDED_` のため、現行の個票を本文の決まりとし、メモに論点を残した。個票のままでは `test-docs` が記録の有無を照合できない。
- 判断が要る点（QE・DEV）: `cbt-policy` はレポートを JUnit XML で保存するかを `_UNDECIDED_` とし、形式の決定を `cbt-test-code` に委ねている。本書は rulebook の規定どおり JUnit XML とした。採用を認めるなら `cbt-policy` のメモを直す。
- F005 の扱い: `ci` への JUnit XML の保存と `test-docs` の追加、今のテストの `describe` の移行、`skipIf` の理由の追記は、`_TODO_` の目印を外して「作業」の行にした。作業は未着手で、進める役割とそれまでの扱いは表に残した。
- F002（note）: 版の付け方の繰り返し、代役を使わない段の列挙、合格に数えない条件の言い直しを削った。空白と表の区切りを除いた手元の概算は約 9,700 字で、sample の約 1.7 倍。残りは依存ごとの代役・止め方・記録など判断に要る内容のため、長さだけでは削らなかった。
- ほかの文書の追従: `nfr-integrity` は `nfr-int-008` の試験の置き場を `records/manual-tests/integrity/nfr-int-008.md` とする案（`_ASSUMPTION_`）を置いている。記録の置き場の決定に合わせて直す必要がある。`cbt-policy` には `cbt-contracts`・`cbt-smoke` を、`cbt-contracts` には `cbt-smoke`・`cbt-test-code` を未作成とする記述が残っている。
- 型の気づき: `specdojo:cbt-test-code-rulebook` の「人が行うテストの記録」は、契約の行ごとに記録のファイルを 1 つ置くことを求める。既存の登録簿の個票に版ごとの結果を残す運用には当てはまらない。案: 契約ごとに分けて同じ項目をそろえることを条件に、個票など既存の記録の中の節も置き場として認める。
- 型の気づき: `specdojo:cbt-test-code-rulebook` の「状態の指定とレポート」は、止めた理由をテスト名か注記に書くとだけ定め、最上位の `describe` の名前を変えてはならないことに触れていない。契約名との完全一致と衝突しやすい。案: 理由は個々のテスト名か入れ子の `describe` に書き、最上位の名前は変えないと足す。
- 型の気づき: `specdojo:cbt-test-code-rulebook` は、導通テストが道筋の表の名前に合う `describe` を持つ前提で書かれている。道筋が workflow のジョブや人の手順の場合の書き方がない。案: `describe` を持たない道筋は照合の外とし、`cbt-smoke` の関門の条件で決めると足す。
- 作業用の `tmp/e.py` は、削除のコマンドが許可されず project の worktree に残った。`tmp/` は commit の対象外である。

## 4. 進め方と型の適用

F001: `github-checks.test.ts` の最上位の `describe` を、契約一覧に合わせて 6 つにした。 F003・F004: 最上位の `describe` は契約名との完全一致が必要なため、停止理由の追記先をテスト名か入れ子の `describe` に限った。 F005: 人が行うテストの記録の置き場は、上流の `cbt-policy` と `cbt-contracts` に合わせて登録簿の個票にした。未決の論点は `_UNDECIDED_` としてメモに残した。`ci` への JUnit XML の保存と `test-docs` の追加、今のテストの `describe` の移行、`skipIf` の理由の追記は、`_TODO_` の目印を外して「作業」の行にした。これらの作業は未着手で、進める役割とそれまでの扱いは表に残した。 F002: 版の付け方の繰り返し、代役を使わない段の列挙、合格に数えない条件の言い直しを削った。残りは依存ごとの代役・止め方・記録など判断に要る内容のため、長さだけを理由には削らなかった。 `cbt-smoke` は作成済みで、道筋の合否は同書の「関門の条件」が正本のため、未作成とする記述を直した。 参照: 宣言外の `cbt-smoke`、`test-docs` と grade の実装、CLI リファレンス、workflow は、executor が事実の確認のために読み取りだけ行った。rulebook・recipe・sample の使い分けの詳細は、executor evidence に記載がない。型について気づいた点は申し送りに残した。
