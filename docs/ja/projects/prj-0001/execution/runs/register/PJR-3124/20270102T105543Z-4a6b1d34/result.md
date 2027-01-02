---
specdojo:
  id: prj-0001:xer-pjr-3124-20270102t105543z-4a6b1d34
  type: exec-result
  task_id: PJR-3124
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3124/20270102T105543Z-4a6b1d34/plan.md
  started_at: "2027-01-02T10:55:55.319Z"
  completed_at: "2027-01-02T11:20:35.749Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: 変更前後の build の出力の全件比較"
---

# Edit Result

## 1. 実施内容

- 文書サイトの dev で、文書の追加・削除や表示名・ID の変更の後、画面のリロードだけでサイドバー・上のメニュー・`[[id]]` のリンクが最新になるようにした。
- 変更をまとめてから、サイドバー・上のメニュー・索引・入口のページを作り直し、次のリロードで渡す。実行の記録の増加と本文だけの変更では作り直さない。作り直しに失敗した場合は前の内容を保ち、起動し直しの案内は設定のファイルが変わったときだけ出す。
- dev では表示中の文書の Frontmatter から ID を読むため、`doc-index.json` が無いときや古いときもリンクがつながる。build は今までどおり索引だけを使う。
- VitePress が `.md` の増減 1 件ごとに全ページを探し直して応答が止まる問題は、探し直しを 1 回にまとめて対処した。D2 の図が無い文書の変化では、画面を読み直させない。
- 同時に流した build に統括用の入口のページが混ざる問題は、dev がほかの処理の書き換えたページに触れないようにして直した。
- executor の測定では、文書 5,000 件の仮の構成で 1 件の追加の反映が 511・477・487 ms、500 件の連続追加が 615 ms、その間の最も遅い応答が 142 ms だった。
- 親 runner の検証のうち適用されたものはすべて合格した。`test:unit` と `test:integration` は、テストの基盤の変更（`tests/helpers/docs-site-dev-server.ts`）により全件を実行した。`lint:ts` はエラー 0 件、警告 69 件だった。
- README、ガイド（日英）、技術スタック定義、CHANGELOG、個票を更新した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: dev のリロードでメニューとリンクが最新になる変更に合わせて更新した。
- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 今回の dev の反映の変更に合わせて、英語版のガイドを更新した。
- `cli:docs/en/specdojo/guides/docs-editing-guide.md`: 今回の dev の反映の変更に合わせて、英語版のガイドを更新した。
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site.md`: 今回の変更に合わせて、文書サイトの技術スタック定義を更新した。
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 今回の dev の反映の変更に合わせて、日本語版のガイドを更新した。
- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 今回の dev の反映の変更に合わせて、日本語版のガイドを更新した。
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/coordinator-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/d2-auto-generate.ts`: 変更
- `cli:packages/docs-site/.vitepress/default-index-pages.ts`: 変更
- `cli:packages/docs-site/.vitepress/docs-mount.ts`: 変更
- `cli:packages/docs-site/.vitepress/exec-record-paths.ts`: 変更
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: 変更
- `cli:packages/docs-site/.vitepress/product-repos.ts`: 変更
- `cli:packages/docs-site/.vitepress/section-entry-pages.ts`: 変更
- `cli:packages/docs-site/.vitepress/staging-sources.ts`: 変更
- `cli:packages/docs-site/README.md`: 今回の dev の反映の変更に合わせて README を更新した。
- `cli:tests/packages/docs-site/coordinator-site.integration.test.ts`: 変更
- `cli:tests/packages/docs-site/staging-sources.test.ts`: 変更
- `cli:packages/docs-site/.vitepress/displayed-docs.ts`: 新規ファイル。dev で表示中の文書の情報を扱う処理に対応する。
- `cli:packages/docs-site/.vitepress/navigation-refresh.ts`: 新規ファイル。dev で文書の変化をまとめてから、メニューや索引などを作り直す処理に対応する。
- `cli:tests/helpers/docs-site-dev-server.ts`: 新規ファイル。文書サイトの dev サーバーを使うテスト用の補助。
- `cli:tests/packages/docs-site/navigation-refresh.integration.test.ts`: 新規ファイル。dev でのメニューとリンクの作り直しに対する結合テスト。
- `cli:tests/packages/docs-site/navigation-refresh.test.ts`: 新規ファイル。作り直しの処理に対する単体テスト。

## 3. 申し送り

- executor の報告には、`config.mts` などの一部の既存ソースと既存テストについて、ファイルごとの変更内容の記載がない。詳細は差分で確認する。
- cli の tmp/bench/ と tmp/bench-sidebar.mjs（測定用の使い捨てファイル、.gitignore 済み）は、rm に承認が必要で executor が削除できなかった。orchestrator が削除する。
- 変更前後の build の出力を全件では比べていない。表示中の文書から ID を読む処理は dev に限り、build は既存の結合テストで確かめた。
- 起動し直しが残るもの: 設定の変更、起動時に見つからなかったリポジトリ、ローカル検索の索引。ページの探し直しのまとめは VitePress 1.6.4 の内部の関数に依存し、見つからないときは今までの動きに戻る。

## 4. 進め方

設定の変更として VitePress のサーバー全体を作り直す方法は、写しと走査をやり直し、画面の接続も切れるため採らなかった。代わりに、dev で文書の変化をまとめてからメニュー・索引・入口のページを作り直し、次のリロードで渡す方式にした。
