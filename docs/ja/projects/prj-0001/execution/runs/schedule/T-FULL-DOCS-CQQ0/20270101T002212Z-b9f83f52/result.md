---
specdojo:
  id: prj-0001:xer-t-full-docs-cqq0-20270101t002212z-b9f83f52
  type: exec-result
  task_id: T-FULL-DOCS-CQQ0
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-CQQ0/20270101T002212Z-b9f83f52/plan.md
  started_at: "2027-01-01T00:22:29.104Z"
  completed_at: "2027-01-01T03:16:17.137Z"
  agent: terra-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md
---

# Edit Result

## 1. 実施内容

- 担当・claim 解決規則の矛盾と重複を整理し、代表的な判定例を追加した。根拠不足の論点と長さに関する指摘は申し送る。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md`: 人タスクの単発・一括実行時の扱いを区別し、重複する例外説明を参照にまとめた。再開時の入力と直接指定の適用範囲を補い、job・難易度・優先度・名簿順などの判定例を追加した。

## 3. 申し送り

- F001・F008・F009・F011: 人が作業する正常な割り当てなし、指名なしの単発 agent 実行の失敗、一括実行の人の完了待ちを区別した。依存文書の人による受入と単発 agent 指示の境界は承認時に確認する。
- F002: 依存文書の `S-01` は担当・実行区分・mode によるタスク候補の絞り込みを定めるが、具体的な条件と本書への責務移管の根拠が不足する。PO・ARC が責務と条件を確認する。
- F003〜F005: `E-06`、`E-09`、`E-07` を正本として重複を参照へ統合し、例外条件は保持した。
- F006: 例外や優先順位を保持し重複を統合したが、sample の長さを基準とする指摘は未解消。業務判断を損なわず追加削減できる範囲を独立レビューで確認する。
- F007: 再開時の前回の実行状態を入力に追加した。記録欠損時の扱いは根拠がなく未決として、PO に確認を依頼する。
- F010: job、難易度、優先度、名簿順と例外の判定例を追加した。
- F012: 直接指定を適用範囲と入力に追加し、既存の `R-03` を対応付けた。他の規則の適用は根拠不足のため未決とし、PO・ARC に確認を依頼する。
- 型の気づき: なし。rulebook を構造と必須要素の基準、recipe を入力と例外の確認、sample を形式の参考として参照した。依存成果物とプロジェクト概要を参照し、未宣言の実装や文書は参照しなかった。template は磨き込みのため参照しなかった。

## 4. 進め方と型の適用

fully-guided の方針に沿い、宣言された rulebook を構造と必須要素の基準、recipe を入力・例外の確認、sample を形式の参考として適用した。依存成果物とプロジェクト概要を根拠に既存文書の矛盾と重複を整理し、未決事項は推測で補わず申し送った。
