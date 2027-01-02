---
specdojo:
  id: prj-0001:xer-pjr-sqc0-20270102t095601z-5684b59c
  type: exec-result
  task_id: PJR-SQC0
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQC0/20270102T095601Z-5684b59c/plan.md
  started_at: "2027-01-02T09:56:11.572Z"
  completed_at: "2027-01-02T10:29:17.177Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 統括の project の文書サイトの dev で、管理する project の文書と各 repos のプロダクト文書をまとめて表示し、編集・追加・削除を起動し直さずに反映する実装を行った。`config scaffold --coordinator` による docs:dev の追加、日本語と英語の説明、CHANGELOG も用意した。
- 親 runner の検証のうち cli の test:docs と test:unit が失敗しており、未解消である。test:unit は 10726 件中 2 件が失敗し、test:docs は 667 件中 1 件が失敗した。
- 失敗の 1 つは `tests/docs/specdojo/english-docs-japanese.test.ts` で、`docs/en/specdojo/guides/coordinator-orchestrator-guide.md` の 346 行目にある「プロジェクト」「プロダクト」の日本語表記が検出された。test:docs と test:unit の両方で失敗している。
- もう 1 つは test:unit の `tests/packages/docs-site/coordinator-docs.test.ts` の wikilink 解決のテストである。相手の project に無い文書の参照は未解決 (unresolved) を期待していたが、外部リンク (external) になった。
- 親 runner の test:integration、typecheck、lint:ts（エラー 0 件、警告 69 件）、validate:schema、lint:mermaid、lint:d2、変更分の lint:md と lint:fm は成功した。
- executor は使い捨ての確認で dev と build を起動し、リンク先、編集・追加・削除の反映、build の 34 ファイルに管理する project の名前・パスが含まれないことを出力で確かめた。起動時間は 1000 件で約 4 秒、3000 件で約 11 秒、6000 件で約 22 秒、メモリは 555〜1353 MB だった。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 今回の機能の説明を追加した。統括の project の build に、同じリポジトリにある管理する project の文書が載らなくなる点も記載した。
- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 統括の文書サイトの説明を英語版ガイドに追加した。346 行目の日本語表記が検査で検出され、test:docs と test:unit が失敗している。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 英語版のセットアップのコマンドリファレンスに、今回の機能の説明を追加した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 英語版の設定リファレンスに、今回の機能の説明を追加した。
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site.md`: 文書サイトの技術仕様を更新した。具体的な変更箇所は evidence に記載がない。
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 統括の文書サイトの説明を日本語版ガイドに追加した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 日本語版のセットアップのコマンドリファレンスに、今回の機能の説明を追加した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 日本語版の設定リファレンスに、今回の機能の説明を追加した。
- `cli:packages/docs-site/.vitepress/config.mts`: 管理する project の文書を表示するための文書サイト側の変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/default-index-pages.ts`: 管理する project の文書を表示するための文書サイト側の変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 管理する project の文書を表示するための文書サイト側の変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: 管理する project の文書を表示するための文書サイト側の変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/product-repos.ts`: プロダクト文書の表示に関わる変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/project-nav.ts`: project の表示の案内（ナビゲーション）に関わる変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/README.md`: 今回の機能の説明を追加した。
- `cli:packages/docs-site/bin/specdojo-docs-site.js`: 文書サイトの起動コマンド側の変更の一部。ファイル固有の変更内容は evidence に記載がない。
- `cli:src/coordinator/messages/en.ts`: 統括の導入に関わる英語のメッセージを変更した。
- `cli:src/coordinator/messages/ja.ts`: 統括の導入に関わる日本語のメッセージを変更した。
- `cli:src/coordinator/scaffold.ts`: `config scaffold --coordinator` で、文書サイトの package があるときに docs:dev の script を追加するようにした。既存の script は変えない。
- `cli:tests/src/coordinator/scaffold.test.ts`: 統括の導入のテストを変更した。docs:dev の追加処理を含め、executor はテストを実行していない。
- `cli:packages/docs-site/.vitepress/coordinator-docs.ts`: 新規ファイル。統括が管理する project の文書の取り込みに関わる実装。
- `cli:packages/docs-site/.vitepress/coordinator-links.ts`: 新規ファイル。統括の表示でのリンク解決に関わる実装。
- `cli:packages/docs-site/.vitepress/docs-mount.ts`: 新規ファイル。文書の取り込みに関わる実装。ファイル固有の変更内容は evidence に記載がない。
- `cli:packages/docs-site/.vitepress/git-worktrees.ts`: 新規ファイル。作業ツリーの扱いに関わる実装。ファイル固有の変更内容は evidence に記載がない。
- `cli:tests/helpers/coordinator-docs-fixture.ts`: 新規ファイル。統括の文書表示のテスト用の補助コード。
- `cli:tests/packages/docs-site/coordinator-docs.test.ts`: 新規の単体テスト。親 runner の test:unit で wikilink 解決の 1 件が失敗した。
- `cli:tests/packages/docs-site/coordinator-site.integration.test.ts`: 新規の結合テスト。

## 3. 申し送り

- `docs/en/specdojo/guides/coordinator-orchestrator-guide.md` の 346 行目の日本語表記を直すか、理由のある例外として扱うかを決め、test:docs と test:unit を再実行する必要がある。
- `coordinator-docs.test.ts` の 119 行目の失敗（期待は unresolved、実際は `<https://example.com/other/docs/plan/scope.md>` への external）について、実装とテストの期待のどちらを直すかを確かめる必要がある。
- 統括の project の build には、同じリポジトリにある管理する project の文書も載らなくなる（名前を公開物に出さないため）。CHANGELOG に記載済み。
- サイドバーと [[id]] の索引を起動中に最新にする件は、後続の PJR-3124 で扱う。
- 使い捨ての cli/tmp/measure/ と project/tmp/edit-pr.mjs は、削除が権限で断られたため残っている（Git 管理外で commit の対象外）。
- packages/docs-site/package.json は保護対象のため変更していない。版を上げる場合はリリース作業で行う。

## 4. 進め方

複数リポジトリの試験用の構成で dev と build を実際に動かして確かめた。管理する project の文書は dev でだけ取り込み、公開用の build には文書・名前・パスを載せない。同じリポジトリの project は統合ブランチの作業ツリーから読み、wikilink は書いた文書の project から見て解決する。表示しない指定として `--without-managed-projects` を追加した。
