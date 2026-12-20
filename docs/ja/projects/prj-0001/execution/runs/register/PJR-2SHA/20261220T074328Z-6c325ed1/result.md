---
specdojo:
  id: prj-0001:xer-pjr-2sha-20261220t074328z-6c325ed1
  type: exec-result
  task_id: PJR-2SHA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2SHA/20261220T074328Z-6c325ed1/plan.md
  started_at: "2026-12-20T07:43:42.126Z"
  completed_at: "2026-12-20T08:17:51.804Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- grade 詳細 YAML のテスト期待値を方針に合わせて修正。CLI 内の相対パスと利用者側の公開 URL をそれぞれ検証する。実装とデータ YAML は変更していない。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/dct.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:packages/docs-lint/src/validate-yaml-schema.ts`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/result.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/kata/command.ts`: 変更
- `cli:src/kata/yaml-schema-modeline.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/schedule/schedule.ts`: 変更
- `cli:src/schedule/strategy-generate.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/grade/grade.test.ts`: 変更
- `cli:tests/src/grade/triggers.test.ts`: 変更
- `cli:tests/src/init/init.test.ts`: 変更
- `cli:tests/src/register/events-schema-modeline.test.ts`: 変更
- `cli:tests/src/schedule/command.test.ts`: 変更
- `cli:packages/docs-site/.vitepress/schema-assets.ts`: 追加
- `cli:src/migrations/migrate-schema-modelines.ts`: 追加
- `cli:src/shared/schema-modeline.ts`: 追加
- `cli:templates/notices/yaml-modeline-schema-url-0-19.yaml`: 追加
- `cli:tests/packages/docs-site/schema-assets.test.ts`: 追加
- `cli:tests/src/catalog/schema-paths.test.ts`: 追加
- `cli:tests/src/shared/schema-modeline.test.ts`: 追加

## 3. 申し送り

- CLI の unit・docs テストを含む指定済み検査は親 runner が再実行する。今回の executor は親検証との重複実行を避け、テスト期待値の修正・追加と整形・個票検査を完了した。
- result に、前回確認済みの写し 2,675 件の schema 検査成功、不適合 0 件・schema 未解決 0 件、移行差分は modeline のみ、再実行の変更 0 件を記載する。今回のテスト修正も個票に記録済み。
- npm と stable サイトを同時公開した後に schema URL の取得を確認する。利用者リポジトリの実ファイル移行はオーケストレーターが承認済みの順序で行う。CHANGELOG の文案は個票に記載済み。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2SHA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2SHA` | `cli`      | `feature/prj-0001/yaml-modeline-schema-url` | `exec/prj-0001-PJR-2SHA` | merged    | not applicable | `573585c36b45e25d540820e0a94905bae7addcc4` | 2026-12-20T08:26:01.214Z |
| `prj-0001:PJR-2SHA` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-2SHA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T08:26:01.214Z |

<!-- markdownlint-enable MD013 -->
