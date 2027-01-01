---
specdojo:
  id: prj-0001:xer-t-full-docs-sme4-20270101t003507z-99461a03
  type: exec-result
  task_id: T-FULL-DOCS-SME4
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-SME4/20270101T003507Z-99461a03/plan.md
  started_at: "2027-01-01T00:35:19.984Z"
  completed_at: "2027-01-01T01:02:03.818Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md
---

# Edit Result

## 1. 実施内容

- 採点の指摘のうち F001〜F005 と F008〜F013 を解消し、F006・F007 は判断が要る指摘として申し送った。
- 生成の設定ファイル `trc-requirements-to-specs.yaml` を対象文書と同じ場所に新しく置き、`specdojo trace specs` で対象文書を作り直した（要求 10 文書 72 件、仕様 8 件）。
- 前回失敗した `validate:schema` の原因は、生成の設定ファイルに schema の宣言がないことだった。これを直し、親の検証の `validate:schema` は成功した。
- 親の検証で適用された検査はすべて成功した。`unsatisfied` 72 件と `unmapped-spec` 8 件は、生成の確認コマンドで警告として出る。
- カタログとの整合のため、生成後に `based_on` を手で空に戻した。この差がある間は `--check` が終了コード 1 になる（`handoff` を参照）。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`: `specdojo trace specs` と生成の設定から作り直した。母集団は要求 10 文書 72 件、仕様は 8 件になった。説明の記述は削ってまとめた。生成後に `based_on` を空配列へ手で戻しており、生成結果との差はこの 1 か所だけである。
- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml`: 対象文書を生成する設定ファイルを新規に追加した（F010・F012 の対応）。対象文書と同じ場所に置き、前回失敗した `validate:schema` の原因だった schema の宣言がない状態を直した。

## 3. 申し送り

- F010・F012 の対応: 生成の設定ファイル `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml` を納品物として新しく置いた。前回の試行で「納品物に含めない」「配置先が未決」とした申し送りは、これで置き換える。targets には載っていない新規ファイルなので、統合の前に commit に入ることを確かめる。別の場所に置きたい場合は `QE`・`PM` が決めて移す。
- 判断が要る未決事項（カタログとの整合）: `dct-test-specs.yaml` の `trc-requirements-to-specs` に母集団の `bac-*` 10 件を `depends_on` として足すか、`kind` を `generated` に変えるかを `QE`・`PM` が決める。今は生成された `based_on` のままでは `catalog validate` が失敗する（前回の試行で 10 件のエラー）ため、生成後に手で `based_on: []` に戻した。生成結果との差はこの 1 か所だけで、この間は `--check` が終了コード 1 になる。
- 判断が要る指摘 F006: ギャップの章は要求ごとの行を `specdojo trace specs` が固定で出し、rulebook も「要求項目ごとの充足状況と理由」を求めるため、1 行にまとめていない。手でまとめると生成結果と食い違う。
- 判断が要る指摘 F007: 説明は削ってまとめたが、F003・F004 に従って母集団を 24 件から 72 件に増やしたため、文書は前より長くなった。sample（要求 4 件）との文字数の比は再び上限を超える見込み。次のアクション: 生成の表を大きさの指標から除くか、ギャップの表をまとめるか、分冊（`trc-requirements-to-specs-&lt;term&gt;`）にするかを決める。
- 判断が要る未決事項（充足宣言の置き場）: 個別の `sf-*` を作らない機能の型付き参照を、`sf-index` の一覧行に置くか、`bps-*`・`clis-*` にも書くか。`BA`・`ARC` が、型付き参照を書き始める前に決める。選択肢ごとの影響は対象文書の「トレース対象の前提」に書いた。
- 登録簿への起票の提案: (1) 各仕様への `relations.satisfies` と `@req:` の追記（72 要求が `未着手`、8 仕様が未対応）、(2) 充足宣言の置き場の決定、(3) カタログとの整合（`kind` または `depends_on` の変更）。前回の試行で登録簿を語句で検索した範囲では、対応する項目は見つからなかった。
- 対象文書の「対応の候補」は、`bac-*` と `sf-index` の機能が同じ業務仕様（`bps-*`）を根拠とすることから導いた文書の単位の候補であり、項目の単位の充足は確かめていない。型付き参照を書くときに `BA` が確認する。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「本文要件」のギャップの行（と `specdojo trace specs` の出力）。全件が同じ理由のとき、マトリクスと同じ内容が要求の数だけ繰り返される。案: 充足状況と理由が同じ要求を、要求文書ごと、または件数で 1 行にまとめる形を認め、生成側も合わせる。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「推奨 Frontmatter 項目」の `based_on`。生成が母集団の要求文書を必ず書くため、カタログが `kind: work` で `depends_on` がないと `catalog validate` が失敗する。案: カタログに載せるときは `depends_on` に母集団の要求文書を足すことを「ファイル命名・ID規則」に書く。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「生成の手段」（とコマンドリファレンスの設定例）。生成の設定を `docs/` に置くと、schema の宣言がないため `validate:schema` が失敗する。案: 設定例の先頭に `# specdojo-schema: none reason=&lt;reason&gt;` を足すか、設定の schema を用意する。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-sample`。要求 4 件の例なので、大きさの指標の基準にすると、要求が多い実際の文書は上限を超えやすい。案: 生成のビューは文字数の比較から外すか、表の行を除いて比べる。

## 4. 進め方と型の適用

対象文書は手で書き直さず、`specdojo trace specs` と生成の設定から作り直した。plan では recipe は `_MISSING_` である。手で直した箇所は、`catalog validate` を通すために `based_on` を空に戻した 1 か所だけである。 判断が要る指摘などの扱いは次のとおり。 - F006: ギャップの章の要求ごとの行は生成コマンドの固定出力であり、rulebook も要求項目ごとの充足状況と理由を求めるため、1 行にまとめていない。 - F007: 説明は削ってまとめたが、F003・F004 に従って母集団を増やしたため、文書は前より長くなった。扱いは判断が要る指摘として申し送る。 - F010・F012: 生成の設定ファイルを納品物として置いて対応した。前回の試行の「納品物に含めない」「配置先が未決」という申し送りはこれで置き換える。このファイルは `targets` に載っていない新規ファイルのため、`handoff` に確認事項を残している。 次のアクションと型の気づきは、executor の申し送りに記載したとおりである。
