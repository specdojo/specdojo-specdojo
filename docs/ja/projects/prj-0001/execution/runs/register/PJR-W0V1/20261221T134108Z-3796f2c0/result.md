---
specdojo:
  id: prj-0001:xer-pjr-w0v1-20261221t134108z-3796f2c0
  type: exec-result
  task_id: PJR-W0V1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-W0V1/20261221T134108Z-3796f2c0/plan.md
  started_at: "2026-12-21T13:41:30.093Z"
  completed_at: "2026-12-21T14:01:00.221Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 設定 `output_locale`（`ja`・`en`、既定は `ja`）と言語ごとの文の表の仕組みを作り、`cli:src/dashboard/` の日本語の文字列をすべて表へ移して英語の表を作った。日本語の出力は変更前の実装で作った期待値と一致し、英語の出力には日本語の固定の文が残らないことをテストで確かめた。日本語の文字列が移行済みのフォルダに戻ると落ちる検査を `test:unit` に入れ、次の人の手順を `cli:CONTRIBUTING.md` に書いた。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/dashboard/action-required.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/dashboard/exec-records.ts`: 変更
- `cli:src/dashboard/routines.ts`: 変更
- `cli:src/dashboard/shared.ts`: 変更
- `cli:src/dashboard/timeline-build.ts`: 変更
- `cli:src/dashboard/trace-stale.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/dashboard/dashboard.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config.test.ts`: 変更
- `cli:src/dashboard/messages/en.ts`: 追加
- `cli:src/dashboard/messages/index.ts`: 追加
- `cli:src/dashboard/messages/ja.ts`: 追加
- `cli:src/shared/messages.ts`: 追加
- `cli:src/shared/output-locale.ts`: 追加
- `cli:tests/fixtures/dashboard-locale/en-empty-catalog-scaffold.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/en-empty-dashboard.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/en-empty-exec-records.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/en-full-catalog-scaffold.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/en-full-dashboard.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/en-full-exec-records.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-empty-catalog-scaffold.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-empty-dashboard.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-empty-exec-records.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-full-catalog-scaffold.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-full-dashboard.md.snap`: 追加
- `cli:tests/fixtures/dashboard-locale/ja-full-exec-records.md.snap`: 追加
- `cli:tests/helpers/dashboard-locale-fixture.ts`: 追加
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 追加
- `cli:tests/src/shared/message-catalogs.test.ts`: 追加
- `cli:tests/tools/check-japanese-literals.test.ts`: 追加
- `cli:tools/check-japanese-literals.d.mts`: 追加
- `cli:tools/check-japanese-literals.mjs`: 追加

## 3. 申し送り

- indie の確かめ: 設定のキーの名前 `output_locale` と、環境変数・オプションを足さず、設定が無いときは `kata_locale` に関わらず `ja` とする判断。比べた案と理由は個票の「言語の選び方の比較」にある。
- `node tools/check-japanese-literals.mjs` を直接動かしてフォルダごとの件数を見ることは、executor の実行権限では確かめられなかった（数える関数は単体テストで確認済み）。cli のルートで流して確かめる。
- 実際の prj-0001 のデータで英語の `dashboard build` は流していない。英語の確認は ASCII だけのテスト用の project で行った。
- `init` は `output_locale` を質問も書き込みもしない。英語になる範囲がまだ `dashboard` だけのため、`docs`・`trace` などを移した後に決める。
- 文書サイトのサイドバーの表示名（`cli:packages/docs-site/`）と統括の dashboard（`cli:src/coordinator/dashboard.ts`）は、対象のフォルダの外のため日本語のまま残した。
- CHANGELOG に書く事項（追加）: 設定の最上位に `output_locale`（experimental、`ja` か `en`、既定は `ja`）を足しました。`en` にすると、`specdojo build --only dashboard` が作るダッシュボード・実行記録一覧・未作成カタログの一覧の見出し・表の列・説明の文を英語で書きます。ほかの文は今は日本語のままです。`kata_locale` の意味と、設定していない場合の出力は変わりません（PJR-W0V1）。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-W0V1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-W0V1` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-W0V1` | merged    | not applicable | `27db67a40902fd651edaa8a106eaa7f9c4019351` | 2026-12-21T14:10:57.520Z |
| `prj-0001:PJR-W0V1` | `vscode`   | `develop`              | `exec/prj-0001-PJR-W0V1` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T14:10:57.520Z |

<!-- markdownlint-enable MD013 -->
