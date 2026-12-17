---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-pnn9-20261217t002836z-c62c3c25
  type: exec-result
  task_id: T-DOC-GRADE-1216-PNN9
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-PNN9/20261217T002836Z-c62c3c25/plan.md
  started_at: "2026-12-17T00:28:51.078Z"
  completed_at: "2026-12-17T00:31:48.513Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/job-definition-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新である。executor は次の確認を行った。 - `specdojo grade list --target deliverable --path cli:docs/ja/specdojo/standards/job-definition-standard.md --changed-only`: 最初と終了直前の 2 回とも出力なし。 - 同じ対象の `--dependency-changed`: 2 回とも出力なし。 - 同じ対象の `--incomplete`: 出力なし（評価パイプラインは完了済み）。 - `sha256sum` による確認: 今の版は今回の評価の `content_hash` と一致し、直す前の版（`node_modules/specdojo` の同じ文書）は旧採点の `content_hash` と一致した。 grade の `verdict` は `pass`、`score` は 90。finding は blocker 0 件、major 0 件、minor 9 件、note 0 件である。

## 2. 判断根拠

- 評価結果は最新だが、`done_criteria` は DC-001 だけが充足し、DC-002・DC-003・DC-004 が未充足である。grade が `pass` でも完了条件を満たさないため、`incomplete` とする。
- DC-002（今の実装・schema・正本と食い違わないこと）は未充足。F001 は記述例の grade Job に `partial_exit_code: 2` がない点、F007 は template 値を参照できる場所の範囲が実装と合わない点、F008 は `--reporter-by` の条件が実装と合わない点である。
- DC-003（本文と参照先だけで作業や判断を終えられること）は未充足。F002 は `task.steps` の Job における analysis の制約がない点、F004 は記述例で部分成功を扱えず analysis が動かない点である。
- DC-004（同じ説明を 2 か所に持たないこと）は未充足。F003 のとおり、同じ禁止の言い直しが残っている。
- 直す前の版との比較では、旧 F001〜F015 に当たる変更はすべて差分にあった。`--executor-by` の条件、dry-run の表示範囲、64 KiB の上限、`checkpoint.advance_on` の既定は、実装・schema と合っていた。
- 決まりの意味の変更と、判断に要る情報の欠落は見つからなかった。外した制約は `job.schema.yaml` に、`--carry-from` の動作は `command-reference` にある。
- 残った指摘の分類は、判断が要るもの 0 件、誤検出 0 件、直し漏れ 9 件（F001〜F009）である。F007・F009 は今回の修正で加わった記述、F003 は前の言い直しの残りである。F001・F002・F004・F005・F008 は前からの記述に今回初めて付いた指摘で、F006 はほかの指摘を直せば解消するまとめの指摘である。
- executor によると、前段の evidence では変更は対象文書 1 件だけで、適用された検査はすべて `passed` だった。今回の review では変更ファイルはない。
- 今回の親 runner の検査では、project と cli の `npm run lint:md:changed` と `npm run lint:fm:changed`、cli の `npm run validate:schema` が `passed` だった。`lint:md:changed` と `lint:fm:changed` の対象となる変更ファイルはなかった。ほかの検査は、変更の種類が適用条件に当たらず `not_applicable` だった。
- 確認できなかった範囲は次のとおりである。cli リポジトリの Git 履歴と作業ツリーの状態は確認していない（`git -C` に承認が必要なため。変更範囲は前段の evidence で確認した）。`sysd-job-execution` の「定義形式」は本文を読んでいない。この範囲を除いても DC-002〜DC-004 の未充足は変わらないため、verdict は `incomplete` とする。

## 3. 未充足事項・改善指示

- F001・F004（DC-002・DC-003）: 記述例の grade Job に `partial_exit_code: 2` を加える。`grade run` は完了と失敗が混在すると終了コード 2 を返すため、今の例では Run が `failed` になり analysis が動かない。実際の `job-grade-kata.yaml` は宣言済みである。
- F007（DC-002）: template 値の表の「`task`」を、展開される項目の列挙に直す。対象は `task.description`、`task.command`、`task.precondition.command`、`task.steps[]` の `command` と `completion.path` / `completion.field`、`task.analysis.description` である。
- F008（DC-002）: `--reporter-by` は `task.analysis` のない command Job では使えないことを書く。`task.review` を宣言した Job でも子の実行で失敗するため、その場合は `task.review.agent.reporter` で指名すると書く。
- F002（DC-003）: `task.steps` の Job では、analysis reporter に渡る stdout は各段の状態などの JSON だけで、段のコマンドの出力は渡らないことを書く。
- F009・F005: `noop` の初出に 1 文の説明を添える。`job validate` が検出しない範囲（未知のキーなど）か、`job.schema.yaml` での検証方法を書く。
- F003（DC-004）: 「手順を `task.description` へ書かない」「result を書かない agent を reporter なしで指名しない」「順序を Job の分割で表さない」を、それぞれ規範本体の 1 か所にまとめる。判定基準の表と禁止事項は、参照、違反時の結果、例だけにする。F006 はほかの指摘を直せば解消する。
- 参照元の更新候補: `command-reference` の `job` の節は、`--executor-by` / `--reporter-by` が常に Job の指名より優先すると書いており、実装と標準の条件に食い違う。前段は `sysd-job-execution` の「定義形式」も同じと申し送っているが、今回は本文を確かめていない。
- 実装の判断候補: `task.review` を宣言した Job では、`jobChildArgs` が `--executor-by` を子プロセスへ渡さず、警告なく無視される。意図した動作かを決め、意図しない場合は渡すかエラーにする。

## 4. approach に応じた確認

fully-guided として確認した。rulebook・recipe・sample は `_MISSING_` で、その扱いは前段の result に記録がある。直す前の版との比較と、実装・schema との突き合わせにより、旧指摘に当たる磨き込みが行われたことを確かめた。残る finding は DC-002〜DC-004 に直結するため、完了を妨げると判断した。

## 5. decision

- verdict: incomplete
