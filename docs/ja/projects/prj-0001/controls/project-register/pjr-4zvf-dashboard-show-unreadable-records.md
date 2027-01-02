---
specdojo:
  id: prj-0001:pjr-4zvf-dashboard-show-unreadable-records
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T00:26:58Z"
  completed_at: "2027-01-02T01:47:15Z"
  conclusion: 要対応の元になる記録を読めないとき、ダッシュボードに欠落を示すようにした
  derived_from:
    - PJR-M6XM
---

# PJR-4ZVF 要対応の元になる記録を読めないとき、ダッシュボードに欠落を示す

## 1. 概要

要対応の一覧を作るときに記録を読めないと、空の一覧として表示し、該当なしと見分けられない。読めなかったことを表示に示す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/dashboard/action-required.ts などの catch で、読めない記録を空として扱っている
- 業務の文書（bps-reporting-monitoring-detection・cdfd-schedule）は別の項目が直すので、ここでは変えない

## 3. 完了条件

- 要対応の元になる記録がある（ファイルやフォルダが存在する）のに読めない・解釈できないとき、ダッシュボードの該当の節に、読めなかった記録のパスが出る。「該当なし」とは表示しない。
- 記録がまだ無い（ファイルやフォルダが存在しない）ときは、今までどおり該当なしと表示し、欠落とは示さない。
- 読めない記録が 1 件あっても、ほかの記録の表示と生成は続く。
- 表示は日本語と英語の両方にある。上の 3 つをテストで確かめている。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                        |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------------------- |
| 1   | 読めない場合と無い場合を分けて表示する | DEV  | done | 読めない記録のパスと理由を、要対応の節に出す                |
| 2   | テストを足す                           | DEV  | done | `dashboard-locale.test.ts` に追加。実行は親の検証で確かめる |

## 5. 対応結果

実施内容:

- 要対応の節（「人の対応が要るもの」）で、元になる記録があるのに読めないとき、「ありません」の代わりに、そのパスと理由を出す。対象は、個票、`pjr-index.md`、登録簿の event、schedule、`ready.json`、`state.json`、カタログ、実行記録の置き場。文は日本語と英語の両方にある。
- 記録がまだ無いときは、今までどおり「ありません」と表示する。
- waiting の項目の event、開けない個票、実行記録の置き場が読めないと、ダッシュボードの生成が止まっていた。読めないものを示して、ほかの記録の表示と生成を続けるようにした。
- `tasks` の無い `state.json` では、実行中の epic の節の進捗の集計でも生成が止まっていた。完了の数を 0 として続けるようにした。同じ読み方をするほかの箇所（集計の節、要対応の節、`ready.json`、routine の状態）は、例外にならないことをコードで確かめた。
- 読めない個票の表示を、ファイル名だけからパスに変えた。項目として読み取れない空の個票も、読めない個票に数える。
- カタログや strategy が読めないと、同時に作る `catalog-scaffold.md` の所で生成が失敗していた。読めないカタログを「未作成」と案内しないよう、一覧を作らずに理由を示し、生成は続ける。

成果物: `cli:src/dashboard/`（`action-required.ts`・`dashboard.ts`・`exec-records.ts`・`register-source.ts`・`shared.ts`・`timeline-build.ts`・`messages/`）、`cli:src/register/item.ts`、`cli:src/shared/run-records.ts`、`cli:src/shared/schedule-index.ts`、`cli:tests/src/dashboard/dashboard-locale.test.ts`、`cli:CHANGELOG.md`。

残課題:

- 実行中の epic の節は、`ready.json`・`state.json`・schedule が読めないとき、今までどおり次のタスクや進捗を「なし」と表示する。欠落は要対応の節だけに出る。この節にも出すかは、別の項目で決める。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。無い場合と読めない場合の見分け・「ありません」を出さない処理・`tasks` の無い `state.json`・読めない個票・実行記録・カタログの 7 か所を 1 つずつ外すと、対応するテストが落ちた。
- 読めない個票を飛ばすのはダッシュボードだけで、ほかのコマンドは今までどおりエラーにする。
- 変更は cli の `feature/business-flow-decisions` にある。全テストは `develop` へ取り込む前に流す。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-m6xm-business-flow-decisions-2|PJR-M6XM]]（J-05）
- 案の全文: [[prj-0001:pjr-v8pm-fable-recheck-business-flow-4|PJR-V8PM]]
- 業務の定め: [[bps-reporting-monitoring-detection]]
