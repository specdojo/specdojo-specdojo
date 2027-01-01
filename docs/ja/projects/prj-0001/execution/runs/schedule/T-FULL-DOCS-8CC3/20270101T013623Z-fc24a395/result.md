---
specdojo:
  id: prj-0001:xer-t-full-docs-8cc3-20270101t013623z-fc24a395
  type: exec-result
  task_id: T-FULL-DOCS-8CC3
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-8CC3/20270101T013623Z-fc24a395/plan.md
  started_at: "2027-01-01T01:36:37.446Z"
  completed_at: "2027-01-01T01:54:31.833Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-consistency.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md` の採点の指摘 13 件のうち 12 件に対応した。
- F002（`based_on` の追加）は直していない。本書が直接突き合わせる ID はカタログの `depends_on` の範囲外で、足すと `catalog validate` がエラーになるため、判断が要る指摘として申し送る。
- F013 は「確かめ方の一覧」の表から `_TODO_` を除いた。実際に未整備・未決の事項の目印は、「メモ / 将来課題」と「人の確認の記録」の担当欄に残した。
- SAC の妥当性、I/F の両立性、互換を破る変更の判断担当は未決のままで、`QE` が案を出し `PO` が決めるという扱いを `_ASSUMPTION_` で仮置きした。`PO` の確認が要る。
- runner の検査のうち適用されたもの（CLI リポジトリの `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` と、project 側の `lint:md:changed`・`lint:fm:changed`）はすべて passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-consistency.md`: 採点の指摘に沿って修正した（28 行追加、25 行削除）。トレースは `specdojo test-docs generate` の診断と `cbt-report.json` で合否を決める形にした。後方互換は、コマンドの形、記録の移行、schema と event の 3 行に分けた。両立性は、契約一覧との循環した照合をやめ、SpecDojo 側の別の正本と I/F 仕様を突き合わせる形に直した。未決の項目が残る行は、行全体を未確認とすると明記した。

## 3. 申し送り

- 参照範囲の確認: executor は指摘の照合のため、plan で宣言されていない正本と実装も読み取り専用で参照した（`cbt-test-code`、I/F 仕様、CLI コマンドリファレンス、Schema 版管理標準、`sf-task-execution`、`sysd-cross-cutting-policy`、`ci.yml`、テストコードなど）。plan は宣言外の参照を認めていないため、これらを根拠にした記述はレビューで確かめる。
- 判断が要る指摘 F002（vp-pm-dependency-risk）: 本書が直接突き合わせる正本を `based_on` に足すには、`dct-test-specs.yaml` の `cbt-consistency` の `depends_on` を先に広げる必要がある。今の推移閉包は `cbt-policy`・`cbt-contracts` だけで、ほかの ID を書くと `catalog validate` がエラーになる。候補は `bac-task-completion`、`sac-security-safety`、`nfr-security-safety`、`sf-task-execution`、`sysd-cross-cutting-policy`、`ifx-cmd-ai-provider-cli`、`ifx-cmd-git-cli`、`ifx-cmd-github-cli`、`cbt-test-code`。
- F001 の確認: SAC の妥当性、I/F の両立性、互換を破る変更を許す判断の担当は未決のまま残した。`QE` が案を出し `PO` がその行の関門を最初に判定する前に決める、と `_ASSUMPTION_` で仮置きした。`PO` の確認が要る。
- F009 の確認: 突き合わせる項目に未決が 1 件でも残る行は、行全体を未確認とし関門を通さないと明記した。テスト方針と契約一覧の「未決は合格に数えない」「受入の保留を続ける」に沿った読み方である。Git CLI の再試行の行は `error_handling.retry.max_attempts` が `_UNDECIDED_` のため、今は未確認になる。
- F013 の残り: 確かめ方の一覧の表からは `_TODO_` を除いた。`ci` でのトレースの実行、schema の差分検査の自動化、相手の約束の比較元、判断担当、公開の条件にし始める版は実際に未整備・未決のため、「メモ / 将来課題」と「人の確認の記録」の担当欄に目印を残した。
- 次の作業（`DEV`・`QE`）: `kind: cbt-report` の設定の作成と、`test-docs` の `collect`・`stamp`・`generate` の `ci` への追加。schema の互換を破る差分を自動で見分ける検査の用意。人が行うテストの記録を `records/manual-tests/` と登録簿の個票のどちらに置くかの決定。
- ほかの文書の気づき: `cbt-policy` と `cbt-contracts` に、作成済みの `cbt-test-code`・`cbt-smoke` などを未作成とする記述が残る。本タスクの対象外のため変えていない。
- 型の気づき 1: `specdojo:cbt-consistency-rulebook` の「確かめ方の一覧の列」の「手段」の許可値に、コマンドの形のスナップショットの比較や記録の移行のテストのような、既存の自動テストで確かめる後方互換に合う値がない。今回は `schema の差分検査`・`schema 検証` を当てた。直し方の案: 手段に `互換のテスト` を足すか、既存の値に含めてよい範囲を書く。
- 型の気づき 2: `specdojo:cbt-consistency-rulebook` の「推奨 Frontmatter 項目」は突き合わせる正本も `based_on` に求めるが、カタログの `depends_on` の範囲外は書けない。直し方の案: カタログの `depends_on` に突き合わせる正本を宣言することを、rulebook か `dct-test-specs-template.yaml` に書く。
- 型の気づき 3: `specdojo:cbt-consistency-rulebook` は、契約一覧の正本がその I/F 仕様の項目自身であるとき、契約一覧との照合が要約と出どころの照合になることに触れていない。直し方の案: 「突き合わせる契約」の列に、2 つの正本は互いに独立した文書とし、契約一覧の行を片側に使わない（詳細化を除く）と書き足す。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ 配下だけで、docs/ja/projects/ 配下の成果物を変更していないため）

## 4. 進め方と型の適用

指摘ごとの扱いは次のとおり。F001・F003〜F013 は対応し、F002 は未対応とした。F002 の理由は、`cbt-consistency` の `depends_on` の推移閉包が `cbt-policy` と `cbt-contracts` だけで、ほかの ID を `based_on` に書くと `catalog validate` がエラーになることである。次のアクションは、`dct-test-specs.yaml` の `depends_on` を広げるかどうかの判断である。F013 は表の `_TODO_` を除いたが、`ci` でのトレースの実行、schema の差分検査の自動化、相手の約束の比較元、判断担当、公開の条件にし始める版は未整備・未決のため、目印を残した。型については、`specdojo:cbt-consistency-rulebook` に関する気づき 3 件（手段の許可値、`based_on` とカタログの `depends_on` の関係、独立した 2 つの正本の扱い）が executor の申し送りにあり、型は変更していない。recipe と sample の使い分けは evidence に記録がない。参照範囲については、executor が plan の宣言外の正本と実装も読み取り専用で参照した。新しく参照した wikilink の ID は、実在する文書にあることを executor が確かめた。
