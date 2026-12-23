---
specdojo:
  id: prj-0001:xer-pjr-3fvp-20261223t130613z-bb5791eb
  type: exec-result
  task_id: PJR-3FVP
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3FVP/20261223T130613Z-bb5791eb/plan.md
  started_at: "2026-12-23T13:06:56.886Z"
  completed_at: "2026-12-23T13:46:34.087Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-integration"
---

# Edit Result

## 1. 実施内容

- `output_locale` が en のとき、登録簿の項目の plan・result・review を英語の雛形から作るようにした（執行者の報告）。雛形が無いものは日本語で作り、標準エラー出力で知らせる。
- runner は設定に依らず、日本語と英語の両方の文書を読み取るようにした。見出しの対応の表は `cli:src/shared/document-headings.ts` に置いた。
- 英語の雛形 7 件と観点の英語版を追加し、テストと日英のリファレンスを更新した。個票の作業内容・対応結果・関連ドキュメントも記入した。
- 親の検証では `typecheck`、`lint:ts`、`test:unit`、`validate:schema` と Markdown・図の検査が成功した。一方、cli の `test:docs` と `test:integration` は失敗している。執行者は完了（complete）と報告したが、この 2 件は未解消である。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 本タスクで変更された。変更内容の内訳は執行者の報告に記載がない。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 出力言語への対応に合わせて、英語版の exec のコマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 出力言語への対応に合わせて、英語版の setup のコマンドリファレンスを更新した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 出力言語への対応に合わせて、英語版の設定リファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 出力言語への対応に合わせて、日本語版の exec のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 出力言語への対応に合わせて、日本語版の setup のコマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 出力言語への対応に合わせて、日本語版の設定リファレンスを更新した。
- `cli:src/exec/messages/en.ts`: exec の英語メッセージ定義を変更した。個別の変更内容は報告に記載がない。
- `cli:src/exec/messages/index.ts`: exec のメッセージ定義の入口を変更した。個別の変更内容は報告に記載がない。
- `cli:src/exec/messages/ja.ts`: exec の日本語メッセージ定義を変更した。個別の変更内容は報告に記載がない。
- `cli:src/exec/plans-core.ts`: 出力言語対応の作業で plan 関連の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/plans-generation.ts`: 出力言語対応の作業で plan 生成の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/plans-kata-findings.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/plans-planning.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/plans-storage.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/register.ts`: 出力言語対応の作業で登録簿の exec 処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/reporter.ts`: 出力言語対応の作業で reporter の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/result-reporter-body.ts`: 出力言語対応の作業で result 本文の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/results.ts`: 出力言語対応の作業で result の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/review-kata.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/review-result-decision.ts`: 出力言語対応の作業で review result の判定処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/agent.ts`: 出力言語対応の作業で agent 起動まわりを変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/change-scope.ts`: 出力言語対応の作業で変更範囲の判定を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/job.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/register-post-review.ts`: 出力言語対応の作業で post-review の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/resume-notes.ts`: 出力言語対応の作業で再開時のメモの処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/run/schedule-prepare.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/exec/watch-diagnosis.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/job/job.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/register/deliverable-target.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/register/input.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/review/grade.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/shared/messages/en.ts`: 共通の英語メッセージ定義を変更した。個別の内訳は報告に記載がない。
- `cli:src/shared/messages/ja.ts`: 共通の日本語メッセージ定義を変更した。個別の内訳は報告に記載がない。
- `cli:src/shared/package-paths.ts`: 出力言語対応の作業で変更した。個別の内訳は報告に記載がない。
- `cli:src/shared/plan-templates.ts`: 出力言語対応の作業で plan の雛形の処理を変更した。個別の内訳は報告に記載がない。
- `cli:src/shared/template-resolution.ts`: 出力言語対応の作業で雛形の解決処理を変更した。個別の内訳は報告に記載がない。
- `cli:tests/repo/package-distribution.integration.test.ts`: 出力言語対応に合わせて、配布物の結合テストを更新した。
- `cli:tests/src/exec/exec-run-locale.integration.test.ts`: 出力言語対応に合わせて、`exec run` の言語の結合テストを更新した。
- `cli:tests/src/exec/reporter.test.ts`: 出力言語対応に合わせて、reporter のテストを更新した。
- `cli:tests/src/exec/review-result-decision.test.ts`: 出力言語対応に合わせて、review result の判定のテストを更新した。
- `cli:tests/src/exec/run/change-scope.test.ts`: 出力言語対応に合わせて、変更範囲の判定のテストを更新した。
- `cli:tests/src/exec/run/run.test.ts`: 出力言語対応に合わせて、`exec run` のテストを更新した。
- `cli:tools/check-japanese-literals.mjs`: 日本語リテラルの検査ツールを変更した。個別の内容は報告に記載がなく、この検査は実行されていない。
- `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`: レビュー観点の英語版を追加した。
- `cli:docs/en/specdojo/exec-templates/xep-common-conventions-template.md`: 英語の雛形（xep の共通規約）を追加した。
- `cli:docs/en/specdojo/exec-templates/xep-register-investigate-template.md`: 英語の雛形（登録簿の調査用の edit plan）を追加した。
- `cli:docs/en/specdojo/exec-templates/xep-register-template.md`: 英語の雛形（登録簿の edit plan）を追加した。
- `cli:docs/en/specdojo/exec-templates/xer-template.md`: 英語の雛形（xer）を追加した。
- `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`: 英語の雛形（xp の共通規約）を追加した。
- `cli:docs/en/specdojo/exec-templates/xrp-register-post-run-template.md`: 英語の雛形（登録簿の実行後の review plan）を追加した。
- `cli:docs/en/specdojo/exec-templates/xrr-template.md`: 英語の雛形（xrr）を追加した。
- `cli:src/exec/run/change-scope-english.ts`: 新規追加。変更範囲の判定の英語対応にあたるモジュールで、詳細は報告に記載がない。
- `cli:src/review/viewpoints-locale.ts`: 新規追加。レビュー観点の言語対応にあたるモジュールで、詳細は報告に記載がない。
- `cli:src/shared/document-headings.ts`: 日本語と英語の見出しの対応の表を新規に追加した。
- `cli:tests/src/exec/plan-output-locale.test.ts`: plan の出力言語のテストを新規に追加した。
- `cli:tests/src/review/viewpoints-locale.test.ts`: レビュー観点の言語のテストを新規に追加した。
- `cli:tests/src/shared/document-headings.test.ts`: 見出しの対応のテストを新規に追加した。

## 3. 申し送り

- 親の検証で cli の `test:docs` が失敗した。`tests/docs/specdojo/translations.test.ts` が、翻訳と原文のリンクの不一致を検出している。出力には `docs/en/specdojo/rulebooks/clis-rulebook.md` と `command-reference-exec` の章へのリンクが含まれる。修正して再実行する必要がある。
- 親の検証で cli の `test:integration`（関連テストのみ）が失敗した。`tests/src/exec/` 配下のテストで、result の申し送りに `Target paths:` の行（対象は `package.json`）を期待する検証が通っていない。出力は途中が省略されているため、`parent-validation-attempt-1-cli_test-integration.log` で原因と他の失敗の有無を確認すること。
- 執行者が未実行とした検査のうち、型検査、ESLint、単体テストは親の検証で成功した。日本語リテラルの検査（`cli:tools/check-japanese-literals.mjs`）の実行結果は、親の検証に含まれていない。
- 未実行の検査: cli の型検査・ESLint・単体テスト・結合テスト・文書の検査を執行者は一度も流していない。親の検証で確かめること。日本語リテラルの検査（cli:tools/check-japanese-literals.mjs）も許可されず流せていないので、オーケストレーターが確かめること。
- 個票の Markdown リンクの検査: project には `validate:history-links` のスクリプトが無く、流せなかった。個票は wikilink とインラインコードだけで書いた。
- 消せなかった一時ファイル: cli/tmp/probe.ts（執行者が作成。コメントと空の export だけ。tmp は gitignore 済み）。削除してよい。
- 保護された設定の変更案: cli:lefthook.yml の test の glob が `docs/ja/specdojo/exec-templates/**` だけで英語版を含まない。`docs/en/specdojo/exec-templates/**` を足すことを提案する。執行者は変えていない。
- 残りの exec-templates の英訳は次の項目で行う。英訳の見出しは cli:src/shared/document-headings.ts の表に従い、新しい見出しは先に表へ足す。
- `output_locale:` en でも日本語のまま残るもの: 採点の指示、templates の下の agent の定義、オーケストレーターへの合図、catalog plan prompt、strategy-profiles の説明文、register add --input が足す入力の章の見出し。kata list は日本語版の exec-templates だけを並べる。
- CHANGELOG に書く事項の文案は、個票の対応結果の「CHANGELOG に書く事項」にある。CHANGELOG.md は変えていない。

## 4. 進め方

`output_locale` が en のときは英語の雛形を選び、雛形が無いものは日本語で作って知らせる方式にした。runner は設定に依らず日本語と英語の両方の見出しと文を読み取り、見出しの対応は `cli:src/shared/document-headings.ts` の表にまとめた。
