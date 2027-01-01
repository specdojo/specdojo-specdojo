---
specdojo:
  id: prj-0001:xer-t-full-docs-b6bv-20261231t200719z-6b9804a9
  type: exec-result
  task_id: T-FULL-DOCS-B6BV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-B6BV/20261231T200719Z-6b9804a9/plan.md
  started_at: "2026-12-31T20:07:32.169Z"
  completed_at: "2027-01-01T00:51:49.215Z"
  agent: terra-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml
---

# Edit Result

## 1. 実施内容

- `bdd-exec-event.yaml` の採点指摘 17 件のうち、F004 を除く 16 件（major 3 件を含む）を解消した。
- F004（minor）は、用語集側の判断が要る指摘として申し送る。
- executor の schema 検査と整形確認は成功した。runner の検証は、適用されたものがすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`: `type_ref` を `schema_ref`（`docs/specdojo/schemas/v1/exec-event.schema.yaml`）へ切り替え、schema 検査と状態の再構成時の検査の分担を示した。命名規則の正本、版の移行ガイド、検証コマンドへの参照を補った。ファイル名形式の再掲と同時刻の種別順の列挙は、`src/exec/event-paths.ts` と `stsd-task-execution` への参照に置き換えた。あわせて、`refs` の引き継ぎ、キーの一意性、`meta` の値などに関する残りの指摘に対応した。

## 3. 申し送り

- 判断が要る指摘 F004: 用語集 `gl-common.yaml` の `tm-event` は「タスクや成果物の状態が遷移した記録」と定義するが、実装と `exec-event.schema.yaml` では状態を変えない `note`・`link`・`estimate` も event である。辞書の記述は実装と一致するため変えていない。ほかの文書の本文は変更対象外のため未修正。案: 用語集の定義を「タスクや成果物の状態の遷移や、それに関する補足を記録したもの」へ広げる。用語集の担当が判断する。
- 参照範囲の判断: plan の「宣言された文書だけを参照する」と「指摘は実装・schema・ほかの正本に照らしてから直す」が両立しにくく、前回の試行はここで止まった。今回は後者に従い、指摘が名指しする `exec-event.schema.yaml`、`record-event-versioning-guide.md`、`gl-common.yaml`、`stsd-task-execution.md`、`src/exec/types.ts`、`src/exec/event-paths.ts` を読み取り専用で照合した。名指しされていないものでは、検証コマンドの動作を確かめるため `src/exec/event-records.ts` を読み、`schema_ref` の書き方と `records-only` の使用箇所を grep で確認した。同種の plan では、指摘が名指しするファイルを参照可と明記するとよい。
- 参考: `exec-event.schema.yaml` の冒頭の `description` は旧来の平置きのファイル名だけを説明しており、現在の task ごとの配置（`src/exec/event-paths.ts`）と合っていない。本タスクの対象外のため変更していない。
- 進め方と型の適用: rulebook の「schema があるエンティティ」の選定基準に従い `schema_ref` を選んだ。sample は形式の参照に限った。recipe と追加の rulebook は指定なし。ファイル名形式の再掲と同時刻の種別順の列挙は削り、`src/exec/event-paths.ts` と `stsd-task-execution` への参照に置き換えた。
- 型の気づき: なし

## 4. 進め方と型の適用

rulebook の「schema があるエンティティ」の選定基準に従って `schema_ref` を選び、sample は形式の参照に限った。recipe と追加の rulebook は指定されていない。指摘の照合には、指摘が名指しする schema・ガイド・用語集・状態定義・実装を読み取り専用で参照した。重複していた記述は正本への参照にまとめた。型の気づき: なし。
