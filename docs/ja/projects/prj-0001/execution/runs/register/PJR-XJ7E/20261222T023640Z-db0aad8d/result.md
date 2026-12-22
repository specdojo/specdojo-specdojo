---
specdojo:
  id: prj-0001:xer-pjr-xj7e-20261222t023640z-db0aad8d
  type: exec-result
  task_id: PJR-XJ7E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XJ7E/20261222T023640Z-db0aad8d/plan.md
  started_at: "2026-12-22T02:36:49.556Z"
  completed_at: "2026-12-22T02:48:18.154Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cli:src/shared/` に残っていた利用者に見える日本語の固定の文を `cli:src/shared/messages/` の日英の表へ移し、`output_locale` で選べるようにした。`cli:src/commands/` と `cli:src/migrations/` には対象の文がなかった。日本語の固定の文の検査の対象を `cli:src/` の全体にした。日本語の出力が変更前の期待値と一致すること、英語の出力に日本語が残らないことをテストで固定した。`--help` はどの設定でも英語のため変えていない。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/routine/routine.ts`: 変更
- `cli:src/shared/build-if-stale.ts`: 変更
- `cli:src/shared/dist-freshness.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:src/shared/local-config.ts`: 変更
- `cli:src/shared/package-paths.ts`: 変更
- `cli:src/shared/plan-conventions.ts`: 変更
- `cli:src/shared/plan-templates.ts`: 変更
- `cli:src/shared/register-sync-removal.ts`: 変更
- `cli:src/shared/specdojo-config-commands.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/shared/specdojo-gitattributes.ts`: 変更
- `cli:src/shared/specdojo-gitignore.ts`: 変更
- `cli:src/shared/text.ts`: 変更
- `cli:src/shared/viewpoints-scaffold.ts`: 変更
- `cli:src/specdojo.ts`: 変更
- `cli:tests/src/init/init-locale.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config-command.test.ts`: 変更
- `cli:tests/src/shared/specdojo-gitattributes.test.ts`: 変更
- `cli:tests/src/shared/specdojo-gitignore.test.ts`: 変更
- `cli:tests/tools/check-japanese-literals.test.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/shared/messages/en.ts`: 追加
- `cli:src/shared/messages/index.ts`: 追加
- `cli:src/shared/messages/ja.ts`: 追加
- `cli:tests/fixtures/shared-locale/ja-config.snap`: 追加
- `cli:tests/fixtures/shared-locale/ja-dist-freshness.snap`: 追加
- `cli:tests/fixtures/shared-locale/ja-register-sync.snap`: 追加
- `cli:tests/src/shared/shared-locale.test.ts`: 追加

## 3. 申し送り

- `--help` の言語: 今の実装ではどの設定でも英語で、切り替える仕組みがないため変えていない。`register update` の説明にだけ、個票の章と列の日本語の名前が出る（個票を日本語の雛形から作るため）。
- 検査から外したもの: agent への指示の文（`cli:src/shared/plan-templates.ts`、`cli:src/shared/package-paths.ts` の埋め込みの見出しと案内）、plan の読み戻しの目印（`cli:src/shared/plan-conventions.ts` の `共通規約 sha256:`）、読み取りだけに使う語と記号（`cli:src/shared/git.ts`、`cli:src/shared/text.ts`）。理由は個票の対応結果に書いた。
- `register_sync` の移行の手順のガイドは日本語版だけのため、英語の案内は日本語の節だと断って同じ URL を示す。英語版のガイドができたら案内を直す。
- `cli:templates/` から写すファイルのコメントは `cli:src/` の外のため、日本語のまま残した。
- 設定の名前 `output_locale` は PJR-E83H の結論を待つ。変わる場合は、設定を読む所と説明の文書を直す。
- CHANGELOG に書く事項（追加）: 設定の `output_locale` を `en` にすると、`dist` の build が古いときの表示、`init`・`config init` が `.gitignore`・`.gitattributes` に足すコメント、`config scaffold --viewpoints` が書く題名、廃止した `register_sync` のエラーの案内も英語で書く。設定していない場合の出力は変わらない（PJR-XJ7E）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XJ7E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XJ7E` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-XJ7E` | merged    | not applicable | `195d40c1c03ed43824e249ae476ff8b10624ef77` | 2026-12-22T02:48:57.197Z |
| `prj-0001:PJR-XJ7E` | `vscode`   | `develop`              | `exec/prj-0001-PJR-XJ7E` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T02:48:57.197Z |

<!-- markdownlint-enable MD013 -->
