---
specdojo:
  id: prj-0001:xer-t-full-docs-cdsd-sharing-070-20270101t032548z-b652e346
  type: exec-result
  task_id: T-FULL-DOCS-cdsd-sharing-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cdsd-sharing-070/20270101T032548Z-b652e346/plan.md
  started_at: "2027-01-01T03:26:01.725Z"
  completed_at: "2027-01-01T03:33:03.738Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md
---

# Edit Result

## 1. 実施内容

- 概念データストア定義（活用と共有）の採点指摘を直した。F010（major）と F002・F003・F004・F005・F007・F008・F009 は対応した。F001 は一部対応、F006 は判断が要る指摘として未対応。
- F010: 依存する 3 つの業務データ辞書が作成済みのため、`_TODO_` の行を削除して辞書への参照を追加し、名称と粒度を照合した。
- 照合の結果、成果物索引の粒度を `bdd-derived-view` に合わせて「プロジェクト×生成時点」から「生成 1 回毎」に直した。
- 整形の確認と、親プロセスが実行した適用対象の検査は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: `_TODO_` の行を削除して業務データ辞書への参照を追加し、成果物索引の粒度を「生成 1 回毎」に直した。概要に対象範囲とその根拠を記載し、費用・作業記録の行にあった重複する書き戻し禁止の句を削除した。変更時の再確認範囲、確認手順の `npm run lint:fm`、関連仕様の `bps-reporting-conditional` と辞書、「文書索引」「登録簿ビュー」との名称の対応を追記した。失敗や誤りの時は更新責務の担当へ差し戻して再生成・再照合することと、公開範囲は PO が決める案があることも記載した。

## 3. 申し送り

- 判断が要る指摘 F006: 各データストアの確認担当の Role code は、宣言された根拠に定めがない。役割の割り当てを決める必要があるため追加していない。次の対応は、PM か PO が8単位の確認担当を決め、「正本区分と更新責務」の表に反映すること。
- 判断が要る指摘 F001（残り）: 費用・作業記録の記録単位と保管先、監視結果の保管先・保持期間を、どの役割が進めるかは未定。担当を決め、必要なら登録簿に起票する。
- 指摘の外の気づき: 本書の進捗報告・議事録の「主な内容」にある「決定と理由」に対し、`bdd-report-record` の決定事項には理由の項目がない。本書は変えていないため、辞書か作成ルールの側で扱いを確認する。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の成果物は変更していない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルは変更していない）

## 4. 進め方と型の適用

rulebook は `cdsd-rulebook`、形式の参考は `cdsd-sample` を使った。recipe は無い。型の気づきはない。 指摘ごとの対応と根拠は次のとおり。 - F010: 依存する 3 つの業務データ辞書が作成済みのため、`_TODO_` の行を削除して参照に置き換え、名称と粒度を照合した。成果物索引の粒度は `bdd-derived-view` に合わせた。 - F002: 対象の範囲とその根拠を概要に記載した。 - F003: 費用・作業記録の行の重複する句を削除し、全体の決まりの文は残した。 - F004: 変更時の再確認範囲を追記した。 - F005: 確認手順に `npm run lint:fm` を追加した。`cli` の `.remarkrc.yaml` がプロダクト文書の Frontmatter を schema 検査することを確認した。 - F007: `bps-reporting-conditional` と辞書を関連仕様に追加した。 - F008: 「文書索引」「登録簿ビュー」との名称の対応を記載した。 - F009: 失敗や誤りの時は更新責務の担当へ差し戻し、再生成・再照合することを追記した。 - F001（一部対応）: 公開範囲は `bdd-report-record` にある「PO が決める案」を記載し、ほかの担当は未定と明記した。次の対応は、担当を決め、必要なら登録簿に起票することである。 - F006（未対応）: 確認担当の Role code は、宣言された根拠に定めがないため追加していない。次の対応は、PM か PO が 8 単位の確認担当を決め、「正本区分と更新責務」の表に反映することである。
