---
specdojo:
  id: prj-0001:xer-t-full-docs-t030-20270101t060522z-9cac5845
  type: exec-result
  task_id: T-FULL-DOCS-T030
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-T030/20270101T060522Z-9cac5845/plan.md
  started_at: "2027-01-01T06:05:37.658Z"
  completed_at: "2027-01-01T06:20:40.967Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md
---

# Edit Result

## 1. 実施内容

- 生成の設定を直し、対象文書を `specdojo trace specs` で作り直した。生成の対象は要求 11 文書 78 件、仕様 8 件。
- 指摘のうち F001・F005・F007 を解消し、作成済みになっていた `bac-reporting` を母集団に加えた。
- F002（major）・F003（major）・F004（minor）・F006（minor）は、生成コマンド・rulebook・カタログの変更や判断が要るため直さず、判断が要る指摘として申し送る。
- executor の確認では、生成直後の `trace specs --check --fail-on unknown-id` は `unchanged` で、存在しない ID への参照はなかった。`unsatisfied` と `unmapped-spec` は警告として出る。
- `based_on` を空に戻した後の `catalog validate` は ERROR 0 件だった。戻す前は `based_on` に起因するエラーが 11 件出ることを確かめている。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`: 直した生成の設定から `specdojo trace specs` で作り直した。候補の追加と行の分割、生成の確認手順、`bac-reporting` の 6 件の追加が反映されている。本文は手で編集しておらず、生成後に手で変えたのは frontmatter の `based_on` を空に戻した 1 か所だけである。
- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml`: 対象文書の生成の設定を直した。`bac-catalog-planning` の対応の候補に `SF-EXEC-01`、`bac-routine` の候補に `SF-ROUT-02` を足した（F001）。「生成の確認」に、`based_on` を空にしている間の確かめ方として、生成し直して `git diff` の差が `based_on` だけなら合格とする手順を書いた（F005）。対応の候補は要求文書ごとの行に分けた（F007）。`bac-reporting` は対象外の行を削除し、母集団と候補（`SF-VIEW-01`・`bds-progress-report`）に加えた。

## 3. 申し送り

- 変更ファイル: `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.yaml`（生成の設定。`targets` には載っていないが、対象文書の生成元なのでこちらを直した）と、そこから作り直した `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`。2 ファイルとも commit に入ることを確かめる。
- 進め方と型の適用: rulebook の「手で直さず生成元を直す」に従い、本文は手で編集していない。生成の後に手で変えたのは `based_on` を空に戻した 1 か所だけ。F001 は `bac-catalog-planning` に `SF-EXEC-01`、`bac-routine` に `SF-ROUT-02` を足した。F005 は、暫定期間の確かめ方（生成し直して `git diff` の差が `based_on` だけなら合格）を「生成の確認」に書いた。F007 は候補を要求文書ごとの行に分けた。`bac-reporting` は今はあるため、対象外の行を削除して母集団（6 件）と候補（`SF-VIEW-01`・`bds-progress-report`）に加えた。
- 判断が要る指摘 F002（major、直していない）: 「ギャップ」の章の要求ごとの行は `specdojo trace specs` の固定出力で、設定では変えられない。rulebook の「本文要件」も要求項目ごとの充足状況と理由を求める。手でまとめると生成結果と食い違い、「生成した文書を手で直す」の禁止にも反する。次のアクション: rulebook と生成コマンドを、充足状況と理由が同じ要求をまとめる形に変えるかを決める。なお、指摘の「24 件」は今は 78 件である。
- 判断が要る指摘 F003（major）・F004（minor、いずれも解消していない）: 大きさの大半は生成の表で、`bac-reporting` の 6 件を加えたため表の行はさらに増えた。母集団を減らすと要求漏れの確認ができなくなるため減らしていない。次のアクション: F002 の変更、生成の表を大きさの指標から除く、分冊（`trc-requirements-to-specs-&lt;term&gt;`）のどれにするかを決める。
- 判断が要る指摘 F006（minor、直していない）: 生成コマンドは `based_on` に母集団を必ず書き、そのままでは `catalog validate` が 11 件のエラーになるため、空に戻す例外を残した。次のアクション: `QE`・`PM` が `dct-test-specs.yaml` の `trc-requirements-to-specs` の `kind` を `generated` に変えるか、`depends_on` に母集団の `bac-*` 11 件を足すかを決め、その後に生成し直して `based_on` をそのまま残す。
- 判断が要る未決事項（充足宣言の置き場）: 型付き参照を `sf-index` の一覧行に置くか、`bps-*`・`clis-*` にも書くかを、`BA`・`ARC` が型付き参照を書き始める前に決める。選択肢ごとの影響は対象文書の「トレース対象の前提」にある。
- 対象文書の「候補」は文書の単位の手がかりで、要求項目ごとの充足は確かめていない。型付き参照を書くときに `BA` が確認する。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「本文要件」のギャップの行。全件が同じ理由のとき、マトリクスと同じ内容が要求の数だけ繰り返される。案: 充足状況と理由が同じ要求を、要求文書ごと、または件数で 1 行にまとめる形を認め、`specdojo trace specs` の出力も合わせる。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「ファイル命名・ID規則」と「推奨 Frontmatter 項目」の `based_on`。カタログが `kind: work` で `depends_on` がないと、生成された `based_on` のままでは `catalog validate` が失敗する。案: `kind: work` で載せるときは `depends_on` に母集団の要求文書を足すことを書く。
- 型の気づき: ID `specdojo:trc-requirements-to-specs-sample`。要求 4 件の例なので、大きさの指標の基準にすると、要求が多い実際の文書は上限を超えやすい。案: 生成のビューは文字数の比較から外すか、表の行を除いて比べる。

## 4. 進め方と型の適用

rulebook の「手で直さず生成元を直す」に従い、`targets` に載る対象文書の本文は手で編集せず、生成元の設定を直して作り直した。生成後の例外は `based_on` を空に戻した点だけである。そのままでは `catalog validate` がエラーになるためで、この扱いに関する指摘 F006 は未解消である。F002 は、ギャップの章の要求ごとの行が `specdojo trace specs` の固定出力で設定では変えられず、rulebook の「本文要件」も要求項目ごとの充足状況と理由を求めるため、直していない。F003・F004 は、大きさの大半が生成の表であり、母集団を減らすと要求漏れを確認できなくなるため、減らしていない。`bac-reporting` の追加で表の行はさらに増えた。未解消の指摘の次のアクションと型の気づきは、申し送りに記載する。
