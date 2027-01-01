---
specdojo:
  id: prj-0001:xer-t-full-docs-7yxz-20270101t095505z-c60461aa
  type: exec-result
  task_id: T-FULL-DOCS-7YXZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7YXZ/20270101T095505Z-c60461aa/plan.md
  started_at: "2027-01-01T09:55:22.095Z"
  completed_at: "2027-01-01T10:05:42.526Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md
---

# Edit Result

## 1. 実施内容

- `bes-derived-content-requested` の major 2 件（F001・F003）を直した。明示の要求の主体に処理を加え、起点区分は正本の更新を受けた要求かどうかで分けると明記した。
- F004・F005・F008・F009・F010 も直した。
- F002 は相手の文書の修正、F006・F007 は人の判断が要るため申し送る。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md`: 明示の要求の主体に処理を加え、起点区分の分け方を明記した（F001・F003）。F004・F005・F008・F009・F010 の指摘も直した。「発生条件」の「生成後の手順や結果はこのイベントに含めない」は、「何が起きたか」と「事実データ」の記述と重なるため削除した。F005 では、後続の生成へ処理を渡すことの扱いを確認事項に加えた。F008 では、対象の組の確認を終えるまで個々の組が対象に含まれるかを確定入力にしないという当面の扱いを加えた。

## 3. 申し送り

- 型の気づき: なし
- F001・F003 の根拠: `bes-index` の一覧の行は主体を「人間の参加者、または派生を要する処理」とし、`bps-derived-standalone` の `T-01` は hook・job・runner などの処理、`bps-derived-project-scoped` の `T-01` は生成を要する処理、`bps-derived-document-wide` の `T-01` は一括生成・変更監視を発生元に含む。対象文書だけが人間に限っていたため、対象文書を合わせた。相手の業務プロセス仕様の修正は不要。
- F002（相手の文書の直し）: `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md` の「個別仕様への詳細化」で `bes-derived-content-requested` が「未作成」のままである。表の個別仕様の欄を `[[bes-derived-content-requested\|業務イベント: 派生成果物の生成が要求された]]` に替え、表の下の未作成・作成済みの説明も、双方向の参照を設定済みの内容に直す。同書「未決事項」の「派生生成の要求の数え方」の解消時期「個別仕様の作成時」も、作成後も未決で個別仕様の「発生条件」で確認中である旨に直す。
- 判断が要る指摘 F006: 正本の更新を起点とする要求が、どの処理のどの時点で発行されるか。BA が業務担当者と確認して決める。推測で具体例を確定せず `_UNDECIDED_` のまま残した。
- 判断が要る指摘 F007: 同じ生成対象で両系統の要求が重なるときの発生回数。`bes-index` の未決事項でも未決である。決まったら場面の表に回数と対応関係の期待結果を加える。
- 判断が要る点（F005 で確認事項に追加）: 一括生成や変更監視が後続の生成へ処理を渡すことを、新しい要求と数えるか。F006・F007 とまとめて BA と業務担当者が確認する。追跡する登録項目は未起票である。
- F008: 対象とする正本と派生成果物の組は未決のまま残し、確認を終えるまで個々の組が対象に含まれるかを確定入力にしないという当面の扱いを加えた。
- 進め方と型の適用: rulebook `specdojo:bes-rulebook` を構造の基準とし、recipe と sample は読んで確認に使った。sample の内容は転記していない。章構成は変えていない。フェーズの指示（食い違う両方の文書を読む）に従い、業務プロセス仕様 3 件も読んだ。「発生条件」の「生成後の手順や結果はこのイベントに含めない」は、「何が起きたか」と「事実データ」の記述と重なるため削除した。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product だけで、docs/ja/projects/ 配下の成果物を変更していないため）

## 4. 進め方と型の適用

rulebook `specdojo:bes-rulebook` を構造の基準とし、recipe と sample は読んで確認に使った。sample の内容は転記していない。章構成は変えていない。食い違う両方の文書を読むというフェーズの指示に従い、`bes-index` のほか業務プロセス仕様 3 件も読んだ。対象文書だけが明示の要求の主体を人間に限っていたため、対象文書を合わせた。相手の業務プロセス仕様の修正は不要と判断した。重複する 1 文は削除した。正本の更新を起点とする要求の発行境界（F006）と、両系統が重なる場合の数え方（F007）は、推測で確定せず未決のまま残した。
