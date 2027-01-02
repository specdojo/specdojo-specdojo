---
specdojo:
  id: prj-0001:xer-pjr-4zvf-20270102t010949z-b356d8f9
  type: exec-result
  task_id: PJR-4ZVF
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4ZVF/20270102T010949Z-b356d8f9/plan.md
  started_at: "2027-01-02T01:10:04.010Z"
  completed_at: "2027-01-02T01:26:37.661Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 要対応の元になる記録があるのに読めない、または解釈できないとき、ダッシュボードの要対応の節にパスと理由を示し、ほかの記録の表示と生成を続ける変更を加えた。記録がまだ無いときは、従来どおり「ありません」と表示する。対象は、個票、登録簿の一覧と event、schedule、`ready.json`、`state.json`、カタログ、実行記録の置き場。
- ただし、親の検証の `npm run test:unit`（cli）は失敗した。実行した 385 テストファイルのうち 1 件、テストでは 8794 件のうち 1 件が失敗している。完了条件の達成は、この失敗が解消するまで確認できていない。
- 失敗したのは `cli:tests/src/dashboard/dashboard-locale.test.ts` の「reports state.json with no tasks」。`state.json` に `tasks` が無いと、`cli:src/dashboard/dashboard.ts` の `renderActiveEpicsSection`（481 行目）で TypeError が起き、ダッシュボードの生成が止まる。
- 親の検証では、cli の `lint:ts`（エラー 0 件、警告 68 件）、`typecheck`、`test:integration`（関連テストのみ）、`validate:schema` と、変更分の Markdown と frontmatter の lint が通った。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 今回の変更を 1 行追記した。
- `cli:src/dashboard/action-required.ts`: 要対応の一覧を作るときに、読めない記録を空として扱わず、パスと理由を示して続けるようにする変更の対象。
- `cli:src/dashboard/dashboard.ts`: 読めない記録の欠落をダッシュボードに示す変更の対象。`tasks` の無い `state.json` では、`renderActiveEpicsSection` で TypeError が残っている。
- `cli:src/dashboard/exec-records.ts`: ダッシュボードの読み取りまわりの変更に含まれる。このファイル単独の変更内容は evidence に示されていない。
- `cli:src/dashboard/messages/en.ts`: 読めない記録を示すための英語の文を追加した。
- `cli:src/dashboard/messages/ja.ts`: 読めない記録を示すための日本語の文を追加した。
- `cli:src/dashboard/shared.ts`: ダッシュボードの欠落表示の変更に含まれる。このファイル単独の変更内容は evidence に示されていない。
- `cli:src/dashboard/timeline-build.ts`: ダッシュボードの欠落表示の変更に含まれる。このファイル単独の変更内容は evidence に示されていない。
- `cli:src/register/item.ts`: 個票の読み取りで、既定の動きは変えず、ダッシュボードが指定したときだけ読めないものを知らせて続けられるようにした。
- `cli:src/shared/run-records.ts`: 実行記録の読み取りで、既定の動きは変えず、ダッシュボードが指定したときだけ読めないものを知らせて続けられるようにした。
- `cli:src/shared/schedule-index.ts`: schedule の読み取りで、既定の動きは変えず、ダッシュボードが指定したときだけ読めないものを知らせて続けられるようにした。
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 読めない要対応の記録を扱うテストを追加した。親の検証では「reports state.json with no tasks」が失敗した。
- `cli:src/dashboard/register-source.ts`: 新規ファイル。中身の説明は evidence に示されていない。

## 3. 申し送り

- `tasks` の無い `state.json` でも生成が続くように `cli:src/dashboard/dashboard.ts` の `renderActiveEpicsSection` を直し、`npm run test:unit` を再実行して通ることを確かめる必要がある。詳しい出力は `docs/ja/projects/prj-0001/execution/runs/register/PJR-4ZVF/20270102T010949Z-b356d8f9/parent-validation-attempt-1-cli_test-unit.log` にある。
- 追加したテスト（`cli:tests/src/dashboard/dashboard-locale.test.ts`）は executor では実行していない。`cli:test-unit` などの親の検証の結果で確かめる。
- 実行中の epic の節は、`ready.json`・`state.json`・schedule が読めないとき、今までどおり次のタスクや進捗を「なし」と表示する。欠落は要対応の節だけに出る。この節にも出すかは、別の項目で決める。
- `catalog-scaffold.md` は、カタログ・strategy・登録簿が読めないとき、コマンドを失敗させずに「検出していない」と理由を示すようにした。トラックの循環など、読めた内容の誤りは今までどおり失敗にする。
- 作業用の `tmp/edit.py` は削除が許可されなかったため、中身を空にして残した。`tmp/` は commit の対象外。

## 4. 進め方

要対応の一覧の元になる記録の読み取りで、読めないものを空として扱わず、パスと理由を表示して残りの処理を続ける。ほかのコマンドも使う schedule・個票・実行記録の読み取りは既定の動きを変えず、ダッシュボードが指定したときだけ動きを変える。`catalog-scaffold.md` は、カタログなどを読めないときは一覧を作らず理由だけを示す。読めた分だけで作ると、読めないカタログを未作成と案内してしまうため。
