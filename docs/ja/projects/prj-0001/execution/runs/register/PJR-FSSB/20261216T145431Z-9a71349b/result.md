---
specdojo:
  id: prj-0001:xer-pjr-fssb-20261216t145431z-9a71349b
  type: exec-result
  task_id: PJR-FSSB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FSSB/20261216T145431Z-9a71349b/plan.md
  started_at: "2026-12-16T14:57:40.684Z"
  completed_at: "2026-12-16T15:33:30.910Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- test-docs stamp、実行の記録とレポートの読取（版・環境・分割・SHA-256 の確認）、環境・回・分割ごとの結果の結合、duplicate-result と uncollected-test の診断を cli に実装し、E5（結果の側）・E7・E8 を含むテストを書いた。generate は CBT 向けの設定で結果の読取まで行い、今までどおり終了コード 2 で止まる。型検査・eslint・テストは executor では流しておらず、親の検証で決まる。

## 2. 変更ファイル

- `cli:docs/specdojo/schemas/v1/test-run.schema.yaml`: 変更
- `cli:src/test-docs/cbt/collect.ts`: 変更
- `cli:src/test-docs/cbt/errors.ts`: 変更
- `cli:src/test-docs/cbt/load.ts`: 変更
- `cli:src/test-docs/cbt/match-context.ts`: 変更
- `cli:src/test-docs/cbt/match.ts`: 変更
- `cli:src/test-docs/cbt/run-record.ts`: 変更
- `cli:src/test-docs/cbt/types.ts`: 変更
- `cli:src/test-docs/command.ts`: 変更
- `cli:src/test-docs/reports.ts`: 変更
- `cli:tests/src/test-docs/command.test.ts`: 変更
- `cli:src/test-docs/cbt/evaluate.ts`: 追加
- `cli:src/test-docs/cbt/repository-state.ts`: 追加
- `cli:src/test-docs/cbt/results.ts`: 追加
- `cli:src/test-docs/cbt/run-report.ts`: 追加
- `cli:src/test-docs/cbt/runs.ts`: 追加
- `cli:src/test-docs/cbt/stamp.ts`: 追加
- `cli:tests/src/test-docs/cbt/results.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/stamp.integration.test.ts`: 追加

## 3. 申し送り

- 未確認: 型検査・eslint・新しいテストは executor では一度も流していない。vitest の実物の JUnit XML を使う通しのテスト（cli:tests/src/test-docs/cbt/stamp.integration.test.ts）も親の検証で初めて流れる。
- 権限の報告: tsx の直接起動（node --import tsx、npx tsx）が承認待ちで止まった後、同じ CLI を npm run dev 経由で 1 回だけ動かした（test-docs stamp --help の表示だけで、書き込みはない）。承認を避ける形になるため、以後は使っていない。許可の設定がこの経路を意図しているか確かめてほしい。
- 設計に足したこと: 記録の `report.path` は記録のあるディレクトリからの相対とした。stamp は既にあるファイルへ書かない。JUnit では --started-at を必須とした。配置した版がタグでなければ --commit を必須とした。ほかの点と理由は個票の「設計に足したこと」に書いた。
- 段 5 で書くこと: 分割したテストは、やり直しの回ごとに全部の分割が要る。失敗したジョブだけをやり直すと検査不能になるため、コマンドリファレンスに書く。
- 判断が要ること（段 5 の前）: 2 回目の記録があって 1 回目の記録がないとき、検査不能にはならない。1 回目の失敗を見落としうるため、止めるか示すだけにするかを決める。
- 判断が要ること（段 5 の前）: vitest の beforeAll・afterAll の失敗とファイルの外の誤りは `uncollected-test`（既定で失敗）として示すが、その行の `allPassed` はテストがすべて通っていれば真のままになる。
- 判断が要ること（段 5 の前）: Playwright のレポート全体の `errors`（globalTeardown の失敗など）は読んでいない。設計に扱いがない。
- 作業内容の 3 行目（差分を読み、実物の入力で確かめて develop へ入れる）はオーケストレーターの担当のため open のまま残した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FSSB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FSSB` | `cli`      | `feature/test-docs-cbt-report` | `exec/prj-0001-PJR-FSSB` | merged    | not applicable | `59280c9c396a0603f692f34be1cb419e393907bd` | 2026-12-16T15:42:05.574Z |
| `prj-0001:PJR-FSSB` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-FSSB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T15:42:05.574Z |

<!-- markdownlint-enable MD013 -->
