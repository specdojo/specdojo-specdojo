---
specdojo:
  id: prj-0001:xer-pjr-h908-20261231t080819z-c3158b8b
  type: exec-result
  task_id: PJR-H908
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H908/20261231T080819Z-c3158b8b/plan.md
  started_at: "2026-12-31T08:08:30.641Z"
  completed_at: "2026-12-31T08:32:18.855Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npm run validate:history-links"
---

# Edit Result

## 1. 実施内容

- すでにある設定に project を足す `project add` と、統合ブランチ・作業ツリー・ロール定義・人の名簿・登録簿を用意する `project prepare` を specdojo-cli に実装した。
- 単体テストと結合テスト、日本語版と英語版のガイド・標準・リファレンスを書いた。個票の対応結果には、決めた内容と理由、CHANGELOG に書く事項を記載した。
- executor は `npm run build` の成功を確認した。親 runner の検査では、適用対象の `typecheck`、`lint:ts`（エラー 0、警告 67）、単体テストと結合テストの全件実行、文書のテスト、スキーマ検証、変更分の Markdown・frontmatter の検査などが通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: project の追加と用意のコマンドに合わせて、英語版のブランチ運用ガイドを更新した。
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: project の追加と用意のコマンドに合わせて、英語版のクイックスタートガイドを更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: `project add` と `project prepare` の追加に合わせて、英語版のセットアップ系コマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 今回の実装に合わせて、英語版の設定リファレンスを更新した。
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 今回の実装に合わせて、英語版の Git ブランチ標準を更新した。
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: project の追加と用意のコマンドに合わせて、日本語版のブランチ運用ガイドを更新した。
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: project の追加と用意のコマンドに合わせて、日本語版のクイックスタートガイドを更新した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: `project add` と `project prepare` の追加に合わせて、日本語版のセットアップ系コマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 今回の実装に合わせて、日本語版の設定リファレンスを更新した。
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 今回の実装に合わせて、日本語版の Git ブランチ標準を更新した。
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 今回の実装に合わせて、`specdojo-config` のスキーマを更新した。
- `cli:src/commands/cli-program.ts`: project の追加と用意の機能に伴い、CLI のコマンド定義側を変更した。
- `cli:src/init/init.ts`: project の追加と用意の実装に伴い、初期化処理を変更した。
- `cli:src/project/command.ts`: `project add` と `project prepare` の実装に伴い、project のコマンド処理を変更した。
- `cli:src/shared/local-user-config.ts`: 今回の実装に伴い、ローカル利用者設定の処理を変更した。
- `cli:src/shared/specdojo-config.ts`: 今回の実装に伴い、specdojo の設定を扱う処理を変更した。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンド構成のスナップショットを更新した。
- `cli:tests/src/shared/local-user-config.test.ts`: ローカル利用者設定のテストを更新した。
- `cli:src/init/project-files.ts`: 新規ファイル。初期化まわりの project 用ファイルを扱うソースを追加した。
- `cli:src/project/add.ts`: 新規ファイル。すでにある設定に project を足す `project add` の実装を追加した。
- `cli:src/project/messages/en.ts`: 新規ファイル。project コマンドの英語のメッセージ定義を追加した。
- `cli:src/project/messages/index.ts`: 新規ファイル。project コマンドのメッセージ定義の入口を追加した。
- `cli:src/project/messages/ja.ts`: 新規ファイル。project コマンドの日本語のメッセージ定義を追加した。
- `cli:src/project/prepare.ts`: 新規ファイル。統合ブランチ・作業ツリー・ロール定義・人の名簿・登録簿を用意する `project prepare` の実装を追加した。
- `cli:tests/src/project/add.test.ts`: 新規ファイル。`project add` のテストを追加した。
- `cli:tests/src/project/project-setup.integration.test.ts`: 新規ファイル。project の追加と用意の結合テストを追加した。

## 3. 申し送り

- executor が使い捨ての手順で出力を確認した後に、案内の文を 3 か所直している。直した文の表示は目で確認されていない。
- executor が未実行としたリポジトリのテスト・eslint・テストの型の検査は、親 runner の `test:unit`、`test:integration`、`lint:ts`、`typecheck` が成功している。
- オーケストレーターの本文と skill（`specdojo-onboarding` など）は、まだ 2 つのコマンドを案内しない。案内するかは PJR-T9Q7 の続きで決める。
- CHANGELOG に書く事項は、個票の対応結果に記載されている。
- 適用外の検証: `npm run validate:history-links`（理由なし）

## 4. 進め方

個票の入力に従い、PJR-T9Q7 の「決定」と「設計の案」を前提として、project を足す操作と用意の操作を `project add` と `project prepare` の 2 つのコマンドとして実装し、テストと日本語版・英語版の文書を合わせて更新した。
