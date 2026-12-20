---
specdojo:
  id: prj-0001:xer-pjr-2sha-20261220t074328z-6c325ed1
  type: exec-result
  task_id: PJR-2SHA
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2SHA/20261220T074328Z-6c325ed1/plan.md
  started_at: "2026-12-20T07:43:42.126Z"
  completed_at: "2026-12-20T08:07:59.940Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 写し2,675件のYAML modelineをURL化し、schema検査は全件成功、不適合0件、schema未解決0件。移行差分はmodelineのみで、再実行による変更は0件でした。
- schemaの制約を緩和し、v1を維持しました。親runnerのunitテストとdocsテストでは失敗があり、`tests/src/grade/grade.test.ts`でschema URLを含む出力の期待値が不一致でした。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: schema URLの公開とnpmリリースを同時に行う運用を記載。
- `cli:docs/ja/specdojo/references/command-reference.md`: YAML modelineの移行コマンドと挙動を説明。
- `cli:docs/specdojo/schemas/v1/dct.schema.yaml`: `base_path`で`&lt;repo&gt;:&lt;path&gt;`形式を許可。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: `source_hashes`で`authoring-standard`を許可。
- `cli:packages/docs-lint/src/validate-yaml-schema.ts`: YAML modeline schema参照の検査を更新。
- `cli:packages/docs-site/.vitepress/config.mts`: 公開サイトでschema資産を配信する設定を追加。
- `cli:src/devcontainer/scaffold.ts`: 生成する利用者向けYAMLのmodelineをschema URLに対応。
- `cli:src/grade/apply.ts`: grade関連の生成YAMLで共有modeline処理を利用。
- `cli:src/grade/result.ts`: grade結果YAMLのmodeline生成を更新。
- `cli:src/init/init.ts`: 初期化で生成するYAMLのmodelineを更新。
- `cli:src/kata/command.ts`: kata生成物のschema modeline処理を更新。
- `cli:src/kata/yaml-schema-modeline.ts`: 利用者向けYAMLのmodelineにschema URLを設定。
- `cli:src/register/events.ts`: registerイベントのYAML modeline処理を更新。
- `cli:src/schedule/schedule.ts`: schedule関連YAMLのmodeline生成を更新。
- `cli:src/schedule/strategy-generate.ts`: strategy生成YAMLのmodeline処理を更新。
- `cli:tests/src/devcontainer/scaffold.test.ts`: devcontainer生成物のmodelineを検証。
- `cli:tests/src/grade/grade.test.ts`: grade生成物のschema URL modelineを検証。親runnerでは期待値不一致の失敗あり。
- `cli:tests/src/grade/triggers.test.ts`: grade schema制約に関するテストを更新。
- `cli:tests/src/init/init.test.ts`: 初期化生成物のmodelineを検証。
- `cli:tests/src/register/events-schema-modeline.test.ts`: registerイベントのschema modelineを検証。
- `cli:tests/src/schedule/command.test.ts`: schedule生成物のmodelineを検証。
- `cli:packages/docs-site/.vitepress/schema-assets.ts`: 公開するschema資産の処理を追加。
- `cli:src/migrations/migrate-schema-modelines.ts`: 既存YAMLのschema modelineを移行する処理を追加。
- `cli:src/shared/schema-modeline.ts`: schema modelineの共通処理を追加。
- `cli:templates/notices/yaml-modeline-schema-url-0-19.yaml`: schema URL化を案内する移行noticeを追加。
- `cli:tests/packages/docs-site/schema-assets.test.ts`: schema資産処理のテストを追加。
- `cli:tests/src/catalog/schema-paths.test.ts`: schemaパスの回帰テストを追加。
- `cli:tests/src/shared/schema-modeline.test.ts`: 共通modeline処理のテストを追加。

## 3. 申し送り

- result に、写し 2,675 件の schema 検査成功、不適合 0 件・schema 未解決 0 件、移行差分は modeline のみ、再実行の変更 0 件と記載する。schema は制約の緩和のため v1 を維持した。
- 追加した回帰テスト、CLI の型検査・lint・unit / integration / docs テスト等は指定された親 runner の検証に委ねる。
- npm と stable サイトを同時公開した後、schema URL の取得を確認する。利用者リポジトリの実ファイル移行は、オーケストレーターが dry-run と利用者の承認を経て行う。CHANGELOG の文案は個票に記載済み。

## 4. 進め方

CLIが生成する利用者向けYAMLのmodelineをschema URLへ切り替え、既存ファイルの移行処理と公開schema資産の配信を追加しました。schema制約と回帰テストも更新しました。
