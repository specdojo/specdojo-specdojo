---
specdojo:
  id: prj-0001:xer-t-full-docs-2j7r-20270101t095332z-149c12eb
  type: exec-result
  task_id: T-FULL-DOCS-2J7R
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-2J7R/20270101T095332Z-149c12eb/plan.md
  started_at: "2027-01-01T09:53:50.967Z"
  completed_at: "2027-01-01T10:06:13.944Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md
---

# Edit Result

## 1. 実施内容

- `bac-multi-project.md` を 1 件修正した（executor の差分は 12 行追加・12 行削除）。F003〜F007 を直した。
- F008（major）は設計の正本（`sysd-critical-flows`）を読んで未確認の範囲を絞ったが、適合確認が ARC の作業として残るため `_TODO_` を残した。
- F001（major）は main 昇格の設計の所在を追記するにとどめた。受入範囲の決定は PO の判断が要るため `_UNDECIDED_` と `_TODO_` を残した。
- F002（minor）は受入範囲の判断になるため直していない。
- runner の検査のうち適用対象（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は passed で、executor の整形と `markdownlint` も passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md`: 指摘 F003〜F007 への対応を反映し、F001 について main 昇格の設計の所在を追記し、F008 の未確認の範囲を絞った。章構成・見出し・ID・`status` は変えず、削除・統合した記述はない。

## 3. 申し送り

- 型の気づきは executor の報告のとおり「なし」。判断・確認が残る指摘は F001、F002、F008 で、詳細は executor の申し送りを参照。
- 判断が要る指摘（F001、PO）: project develop の作成と main 昇格を受入範囲に含めるか。含めるなら根拠となる業務仕様を決め、BA が対応シナリオを追記する。含めないなら `dct-business-acceptance-criteria.yaml` の `bac-multi-project` の `overview` と本書の受入対象を合わせて限定する。並行の BPS はどれも昇格を対象外としており、main 昇格の設計は `sysd-critical-flows` の scf-001 にある。
- 確認が要る指摘（F008、ARC）: `_TODO_` を残した。BAC-01〜BAC-03 は `sysd-critical-flows` の scf-002・scf-004 で満たせるかを確かめる。BAC-04・BAC-05（登録簿の同期先の公開失敗、統合後の取り込み停止）は同書に対応するフローがないため、対応する設計を示す。
- 判断が要る指摘（F002、PO・BA）: 検査の不合格（`bps-parallel-sync-integration` の `E-01`）と作業場所の用意の失敗（`bps-parallel-isolation-work` の `E-01`）を、本書のシナリオに足すか対象外とするか。検査の不合格は 1 件ずつの実行では `bac-task-execution` の BAC-05 が扱っている。
- ほかの文書の直し: `trc-requirements-to-specs` は `bac-multi-project` を 4 件と数え、BAC-05（統合後の取り込み停止と再開）の行がない。件数を 5 件、合計を 79 件に改め（ほかの BAC の件数に変更がない場合）、2 つの対応表に BAC-05 の行を足す。
- 型の気づき: なし

## 4. 進め方と型の適用

根拠は 4 件の並行 BPS と設計の正本 `sysd-critical-flows` で、rulebook・recipe・sample に沿って最小限の修正をした。章構成・見出し・ID・`status` は変えず、記述の削除・統合はしていない。F001 の範囲決定と F008 の適合確認は人の判断・確認が要るため、値を作らず `_UNDECIDED_` と `_TODO_` を残した。F002 は受入範囲の判断になるため直さず、申し送った。
