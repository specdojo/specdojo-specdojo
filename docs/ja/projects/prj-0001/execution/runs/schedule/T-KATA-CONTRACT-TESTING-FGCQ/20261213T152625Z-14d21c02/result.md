---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-fgcq-20261213t152625z-14d21c02
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-FGCQ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-FGCQ/20261213T152625Z-14d21c02/plan.md
  started_at: "2026-12-13T15:26:59.189Z"
  completed_at: "2026-12-13T15:29:23.455Z"
  agent: opus-executor
  execution: agent
  approach: template-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-test-code-sample.md
    - cli:docs/ja/specdojo/templates/cbt-test-code-template.md
---

# Edit Result

## 1. 実施内容

- rulebook が宣言するパスに `cli:docs/ja/specdojo/templates/cbt-test-code-template.md` を新規作成しました。
- template の構成は、rulebook の本文要件である 6 章の構成に従い、`docs/ja/specdojo/samples/cbt-test-code-sample.md` の表の列名に合わせて作成しています。
- 各項目には具体的な値の代わりにプレースホルダを使用しています。
- `prettier` および `markdownlint` による静的検査を通過しています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: rulebook の定義に基づき、テストコードのテンプレートを新規作成しました。章構成は 6 章とし、各項目には `_TODO_` などのプレースホルダを配置しています。

## 3. 申し送り

- なし

## 4. 進め方と型の適用

rulebook が宣言するパスに template を新しく作る。骨組みに責務を絞り、必須の章・項目・表の列名をそろえ、説明や sample の値を写さない。rulebook・sample・recipe はこの段で変更しない。`docs/ja/specdojo/standards/template-authoring-standard.md` に従う。PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合の記入欄を置かない。
