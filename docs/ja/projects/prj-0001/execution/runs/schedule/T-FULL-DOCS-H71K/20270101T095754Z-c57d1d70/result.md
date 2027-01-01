---
specdojo:
  id: prj-0001:xer-t-full-docs-h71k-20270101t095754z-c57d1d70
  type: exec-result
  task_id: T-FULL-DOCS-H71K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-H71K/20270101T095754Z-c57d1d70/plan.md
  started_at: "2027-01-01T09:58:07.202Z"
  completed_at: "2027-01-01T10:30:04.267Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md
---

# Edit Result

## 1. 実施内容

- 生成の設定を直し、対象文書を `specdojo trace specs` で作り直した。F001・F004・F007（いずれも minor）を直した。
- `bac-multi-project` に増えていた BAC-05 を反映し、母集団の要求は 79 件になった。
- major の F005・F006 と minor の F002・F003・F008 は直していない。型・生成コマンド・カタログ・登録簿・ほかの仕様の変更や判断が要るためで、handoff に申し送る。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`: 直した生成の設定から `specdojo trace specs` で作り直した。「カタログとの整合」に各案の影響と決める時期（`_ASSUMPTION_` 付き）を書き（F001）、`bac-routine` の対応の候補に `SF-REG-01` と `SF-EXEC-01` を足した（F004）。「目的と適用範囲」には、本書だけでは対応のない要求を特定できないことと解消の条件を書いた（F007）。`bac-multi-project` の BAC-05 が反映された。「生成の確認」から `--fail-on none` を付けない場合の補足を削った。生成後の手の変更は、既存の例外どおり `based_on` を空に戻した 1 か所だけである。
- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml`: 対象文書の生成元である生成の設定を直した。`targets` には載っていないが、本文を手で直さず生成し直すために変更した。F001・F004・F007 の修正を反映している。

## 3. 申し送り

- commit の確認: 対象文書の `.md` と生成の設定の `.yaml` の 2 ファイルが、どちらも commit に入ることを確かめる。
- 変更ファイル: `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml`（生成の設定。`targets` には載っていないが、対象文書の生成元なのでこちらを直した）と、そこから作り直した `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`。2 ファイルとも commit に入ることを確かめる。
- 進め方と型の適用: rulebook の「手で直さず生成元を直す」に従い、本文は手で編集していない。生成後に手で変えたのは、既存の例外どおり `based_on` を空に戻した 1 か所だけ。F001 は「カタログとの整合」に各案の影響と決める時期を書いた。影響は rulebook の `kind: generated` の指定と、cli の `src/catalog/build-references.ts`（`based_on` の検査は `kind: work` だけ）、`src/grade/targets.ts`（`kind: generated` は採点の対象外）で確かめた。F004 は `sf-index` の注記と `bac-routine` の BAC-04・BAC-05 を照合し、`SF-REG-01` と `SF-EXEC-01` を候補に足した。F007 は、本書だけでは対応のない要求を特定できないことと解消の条件を「目的と適用範囲」に書いた。「生成の確認」からは、`--fail-on none` を付けない場合の補足を削った。sample は形式の確認だけに使い、値は転記していない。
- 判断が要る指摘 F005（major、直していない）: 「ギャップ」の章の要求ごとの行は `src/trace/specs-render.ts` の固定出力で、設定では変えられない。rulebook の「本文要件」も要求項目ごとの充足状況と理由を求める。手でまとめると「生成した文書を手で直す」の禁止に反し、再生成で消える。次のアクション: 充足状況と理由が同じ要求をまとめる形に、rulebook と `specdojo trace specs` の出力を変えるかを決める。指摘の「24 件」は今は 79 件である。
- 判断が要る指摘 F006（major、直していない）: 大きさの大半は 79 件の要求を並べる生成の表で、設定の文を削っても上限には収まらない。母集団を減らすと要求漏れを確認できなくなるため減らしていない。次のアクション: F005 の変更、生成の表を大きさの指標から除く、分冊（`trc-requirements-to-specs-&lt;term&gt;`）のどれにするかを決める。
- F002（minor、直していない）: 型付き参照の追記、充足宣言の置き場、カタログとの整合を追う登録簿の項目が要る。executor は起票しない。次のアクション: `PM` が起票し、その ID を生成の設定の「ギャップの管理」に書いて生成し直す。
- F003（minor、直していない）: 要求項目ごとの対応を示すには、ほかの仕様の文書に `relations.satisfies` と `@req:` を書く必要があり、本タスクでは変えられない。次のアクション: `BA`・`ARC` が充足宣言の置き場を決めた後、仕様に書いて生成し直す。それまで DC-001 は未充足である。
- 判断が要る指摘 F008（minor、直していない）: 生成された `based_on` のままでは、カタログが `kind: work` で `depends_on` がないため `catalog validate` が失敗する。次のアクション: `QE`・`PM` が `dct-test-specs.yaml` の `trc-requirements-to-specs` の `kind` を `generated` に変えるか、`depends_on` に母集団の `bac-*` 11 件を足すかを決め、その後に生成し直して `based_on` をそのまま残す。rulebook の指定は `kind: generated` である。
- 確認が要る仮置き: 「カタログとの整合」を決める時期（型付き参照を書き始める前）は executor の案で、本文に `_ASSUMPTION_` を付けた。`QE`・`PM` が確かめる。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「本文要件」のギャップの行。全件が同じ理由のとき、マトリクスと同じ内容が要求の数だけ繰り返される。案: 充足状況と理由が同じ要求を、要求文書ごと、または件数で 1 行にまとめる形を認め、`specdojo trace specs` の出力も合わせる。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「ファイル命名・ID規則」と「推奨 Frontmatter 項目」の `based_on`。`kind: work` で載せたときに `catalog validate` が失敗することと、`kind: generated` にすると採点の対象から外れることが書かれていない。案: 両方を書き、`kind: work` で載せるなら `depends_on` に母集団と対応仕様を足すことを示す。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-sample`。要求 4 件の例なので、大きさの指標の基準にすると、要求が多い実際の文書は上限を超えやすい。案: 生成のビューは文字数の比較から外すか、表の行を除いて比べる。

## 4. 進め方と型の適用

rulebook の「手で直さず生成元を直す」に従い、本文は手で編集せず、生成の設定を直して作り直した。F001 の各案の影響は、rulebook の `kind: generated` の指定と、cli の `src/catalog/build-references.ts`（`based_on` の検査は `kind: work` だけ）、`src/grade/targets.ts`（`kind: generated` は採点の対象外）で確かめた。F004 は `sf-index` の注記と `bac-routine` の BAC-04・BAC-05 を照合して候補を足した。sample は形式の確認だけに使い、値は転記していない。F002・F003・F005・F006・F008 を直していない理由と次のアクション、型の気づきは handoff に示す。
