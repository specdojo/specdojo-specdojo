---
specdojo:
  id: prj-0001:xer-pjr-m6vj-20261215t150916z-96a48a42
  type: exec-result
  task_id: PJR-M6VJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M6VJ/20261215T150916Z-96a48a42/plan.md
  started_at: "2026-12-15T15:10:34.894Z"
  completed_at: "2026-12-15T15:31:59.618Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-6FRM の段 1 を cli の `src/test-docs/` に実装した。設定の `kind` の振り分け、CBT 向けの設定、契約一覧・母集団・道筋の表の読み取り、収集一覧と実行の記録の schema と読み手、共通部品の切り出し、終了コード 2 を含む。sample の全行、誤りの場所、E2・E9 のテストを書いた。テスト・型検査・ESLint は executor では流しておらず、コードも未実行のため、動作の確認は親の検証による。変更は cli の `src/test-docs/`、`tests/src/test-docs/`、`docs/specdojo/schemas/v1/test-inventory.schema.yaml`、`docs/specdojo/schemas/v1/test-run.schema.yaml`、`vitest.docs.config.ts` と、project の PJR-M6VJ の個票。worktree には途中までの実装があり、それに足して仕上げた。

## 2. 変更ファイル

- `cli:src/test-docs/analyze.ts`: 変更
- `cli:src/test-docs/command.ts`: 変更
- `cli:src/test-docs/config.ts`: 変更
- `cli:src/test-docs/markdown.ts`: 変更
- `cli:src/test-docs/reports.ts`: 変更
- `cli:src/test-docs/requirements.ts`: 変更
- `cli:src/test-docs/tags.ts`: 変更
- `cli:vitest.docs.config.ts`: 変更
- `cli:docs/specdojo/schemas/v1/test-inventory.schema.yaml`: 追加
- `cli:docs/specdojo/schemas/v1/test-run.schema.yaml`: 追加
- `cli:src/test-docs/cbt/config.ts`: 追加
- `cli:src/test-docs/cbt/contracts.ts`: 追加
- `cli:src/test-docs/cbt/errors.ts`: 追加
- `cli:src/test-docs/cbt/inventory.ts`: 追加
- `cli:src/test-docs/cbt/json-input.ts`: 追加
- `cli:src/test-docs/cbt/load.ts`: 追加
- `cli:src/test-docs/cbt/placement.ts`: 追加
- `cli:src/test-docs/cbt/run-record.ts`: 追加
- `cli:src/test-docs/cbt/smoke.ts`: 追加
- `cli:src/test-docs/cbt/table.ts`: 追加
- `cli:src/test-docs/cbt/types.ts`: 追加
- `cli:src/test-docs/config-kind.ts`: 追加
- `cli:src/test-docs/paths.ts`: 追加
- `cli:tests/src/test-docs/cbt/config.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/documents.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/json-inputs.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/samples.test.ts`: 追加
- `cli:tests/src/test-docs/command.test.ts`: 追加
- `cli:tests/src/test-docs/report-details.test.ts`: 追加

## 3. 申し送り

- 段 3: 母集団の表の文書 ID は `specdojo.id` の全体で持つ。tag の短縮 ID とは、要求文書の `fullId` と `docId` で結ぶ。母集団にも外すにもない項目（検討漏れ）の診断の種別は設計にないため、足すかを決める。
- 段 3: 置き場が入れ子の行に同じ契約名があるときの `ambiguous-contract` は、テストと結ぶときに判定する。
- 段 4: 実行の記録は schema と読み手だけを作った。`suites` の名前・環境との突き合わせ、導通テストでの `deployed_version` の必須、SHA-256 の確認は段 4 で行う。
- 段 4 の前に決めること: 人が行うテストの記録（K-01）の対象の版と結果は、型に機械で読む書式がないため設定と schema で表せない。読むなら `cbt-test-code` の型で「実施ごとの結果」の表の列を決める。決めるまでは記録のファイルの有無だけを示し、合格に数えない。
- 照合の外の置き場（K-07）は設定の `internal_tests` で表す。テストの実装の文書にある同じ置き場の行とは突き合わせない。
- 設計の「`requirements` は旧形式と同じ項目」は、K-08 で母集団の正本が契約一覧の表に移ったため、`path`・`id`・`item_pattern` だけに変えた。
- 今の `test-docs generate` は、CBT 向けの設定では入力を読んだ後、レポートをまだ作れないと示して終了コード 2 で止まる。段 5 で出力に置き換え、コマンドリファレンスと CHANGELOG に載せる。
- 後始末: executor が誤って project の worktree に `tmp/ticket-placeholder.txt`（空行だけ）を作った。完了条件の「試行のファイルを作らない」に反する。削除は権限で止まった。commit には入らないため、worktree を片付けるときに消す。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの `package.json` に `validate:history-links` の script がない）
- rate limit後に agy-opus-executor から opus-executor へ切り替え、2026-12-15T15:19:02.800Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-M6VJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-M6VJ` | `cli`      | `feature/test-docs-cbt` | `exec/prj-0001-PJR-M6VJ` | merged    | not applicable | `6133af694f87e2804c1671aaa7e8c3b3ea114cab` | 2026-12-15T15:39:20.963Z |
| `prj-0001:PJR-M6VJ` | `vscode`   | `develop`               | `exec/prj-0001-PJR-M6VJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T15:39:20.963Z |

<!-- markdownlint-enable MD013 -->
