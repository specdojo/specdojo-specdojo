---
specdojo:
  id: prj-0001:xer-t-full-docs-pd08-20261231t223348z-cc391d5e
  type: exec-result
  task_id: T-FULL-DOCS-PD08
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-PD08/20261231T223348Z-cc391d5e/plan.md
  started_at: "2026-12-31T22:34:01.561Z"
  completed_at: "2026-12-31T22:38:07.943Z"
  agent: terra-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-deprecation-route-selection.md
---

# Edit Result

## 1. 実施内容

- 非推奨化の経路選択ルールを更新し、対象外と判定保留の区別、判定例、経路Bと置換の対応を明確にしました。既存の業務判断を維持しつつ重複記述を整理しました。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-deprecation-route-selection.md`: 概要に同一文書の改訂を追加し、変更種類が決まった後の判定再現性を明記。経路Bと置換の対応、例外の出力区分と優先順、判定例を補足し、重複記述を削除しました。未決事項の登録簿 ID や判断が必要な扱いは創作せず、本文に残しました。

## 3. 申し送り

- F001: 既存文書への吸収について候補と下流への影響を記載した。経路Bへの包含、新エントリの要否、または後継のない廃止への変更は PO・ARC の判断が必要。
- F002: 未決事項の登録簿項目 ID は指定された参照範囲では確認できず、創作できない。登録簿への起票・既存項目の照合と各行からの参照を後続作業に申し送る。
- F003・F004・F009〜F011: 確定済みの変更種類に限る再現性、重複の削除、対象外と判定保留の区別、冒頭の改訂、経路Bと置換の対応を反映した。
- F005: 3.1 の重複2行を削除した。残りの判定条件・例外・例は判断に必要であり、文字数だけを理由とする削除は見送った。
- F006: 呼出元の処理章には BR 作成後に BR ID と規則を記録する条件が既にある。呼出元の入力欄と処理・受入観点の追従は対象外文書のため後続作業に申し送る。
- F007: 対象の特定不能、状態不明、役割または変更種類の未定、および例外の優先順を判定例に追加した。
- F008: 分割時に後継 ID の一部だけが決まった場合の必要条件は、指定資料から必須範囲を確定できず、判断が要る指摘として PO に申し送る。
- F012: 未確認の仮定ラベルを外し、旧 ID を残す切り出しの解釈と PO 確認を未決として保持した。確定には PO の判断と登録簿への起票が必要。
- rulebook は必須構造、recipe は判断と下流影響、sample は形式の参考に使用し、対象文書の既存構成を優先した。依存の非推奨化、両標準、プロジェクト概要を根拠に確認し、template と未宣言資料は参照していない。
- 型の気づき: なし

## 4. 進め方と型の適用

宣言された参照資料と既存成果物を根拠に指摘へ対応しました。文書整形と対象 Markdown の active-content 検査が通過し、runner の Markdown lint、Mermaid lint、D2 lint、schema validation も通過しました。
