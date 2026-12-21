---
specdojo:
  id: prj-0001:xer-pjr-738d-20261221t225208z-2d516650
  type: exec-result
  task_id: PJR-738D
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-738D/20261221T225208Z-2d516650/plan.md
  started_at: "2026-12-21T22:52:18.461Z"
  completed_at: "2026-12-21T23:12:48.727Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- `cli:src/schedule/` と `cli:src/grade/` の利用者に見える日本語の固定の文を言語ごとの表へ移し、英語の表を追加した。言語は設定の `output_locale` で切り替わる。
- executor の報告では、日本語の出力は変更前の実装で作った期待値 (schedule 8 件、grade 4 件) と一致した。agent への指示の文は日本語のまま残し、表から外したものは個票の対応結果に記載した。
- 親の検証の `lint-ts` (cli) が失敗した。`tests/src/schedule/schedule-locale.test.ts` の 17 行目で、型としてしか使わない `collectApproachFacts` の import が `@typescript-eslint/consistent-type-imports` のエラー 1 件になっている (ほかに警告 52 件)。
- 親の検証の typecheck (cli)、test-unit、test-integration、test-docs、validate-schema、lint-md-changed、lint-fm-changed、lint-mermaid (cli)、lint-d2 (cli) は通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 参照文書の更新。executor は `schedule` が作る文書と画面の言語対応に合わせて参照文書 3 件を更新したと報告している。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 参照文書の更新。executor は `grade` の言語対応に合わせて参照文書 3 件を更新したと報告している。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 参照文書の更新。言語の切り替えに使う `output_locale` に関わる設定リファレンス。
- `cli:src/exec/schedule/schedule.ts`: track が手で直されたかの判定で、完了済みの task の名前の言語の違いを手直しとみなさないようにした。
- `cli:src/grade/apply.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/command-apply.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/core.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/markdown.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/plan.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。採点者への指示の文は日本語のまま残している。
- `cli:src/grade/previous-findings.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/run.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/grade/size-metrics.ts`: grade の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/approach.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/build.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/schedule.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/strategy-generate-document.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/strategy-generate-scope.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/strategy-generate.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:src/schedule/strategy-profiles.ts`: schedule の固定の日本語の文を言語ごとの表を使う形へ移す変更の対象。
- `cli:tools/check-japanese-literals.mjs`: 日本語の固定の文の検査の対象に `src/schedule/` と `src/grade/` を追加した。
- `cli:src/grade/messages/en.ts`: 新規。grade の英語の文の表。
- `cli:src/grade/messages/index.ts`: 新規。grade の言語ごとの表をまとめる入口。
- `cli:src/grade/messages/ja.ts`: 新規。grade の日本語の文の表。
- `cli:src/schedule/messages/en.ts`: 新規。schedule の英語の文の表。
- `cli:src/schedule/messages/index.ts`: 新規。schedule の言語ごとの表をまとめる入口。
- `cli:src/schedule/messages/ja.ts`: 新規。schedule の日本語の文の表。
- `cli:tests/fixtures/grade-locale/en-findings.snap`: 新規。grade の指摘の英語出力の期待値。
- `cli:tests/fixtures/grade-locale/en-kata.snap`: 新規。grade の型 (kata) の英語出力の期待値。
- `cli:tests/fixtures/grade-locale/en-run.snap`: 新規。grade の実行の英語出力の期待値。
- `cli:tests/fixtures/grade-locale/ja-findings.snap`: 新規。grade の指摘の日本語出力の期待値。
- `cli:tests/fixtures/grade-locale/ja-kata.snap`: 新規。grade の型 (kata) の日本語出力の期待値。
- `cli:tests/fixtures/grade-locale/ja-run.snap`: 新規。grade の実行の日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-files.snap`: 新規。schedule の生成ファイルの英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-messages-approach.snap`: 新規。schedule の approach のメッセージの英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-messages-document.snap`: 新規。schedule の文書生成のメッセージの英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-messages-generation.snap`: 新規。schedule の生成のメッセージの英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-messages-scope.snap`: 新規。schedule の scope のメッセージの英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-profiles.snap`: 新規。schedule の profile の英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/en-screen.snap`: 新規。schedule の画面の英語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-files.snap`: 新規。schedule の生成ファイルの日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-messages-approach.snap`: 新規。schedule の approach のメッセージの日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-messages-document.snap`: 新規。schedule の文書生成のメッセージの日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-messages-generation.snap`: 新規。schedule の生成のメッセージの日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-messages-scope.snap`: 新規。schedule の scope のメッセージの日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-profiles.snap`: 新規。schedule の profile の日本語出力の期待値。
- `cli:tests/fixtures/schedule-locale/ja-screen.snap`: 新規。schedule の画面の日本語出力の期待値。
- `cli:tests/src/grade/grade-locale.test.ts`: 新規。grade の言語ごとの出力を確かめるテスト。
- `cli:tests/src/schedule/schedule-locale.test.ts`: 新規。schedule の言語ごとの出力を確かめるテスト。親の `lint-ts` で 17 行目の import にエラーが出ている。

## 3. 申し送り

- 親の検証の `lint-ts` (cli) が失敗しているため、`cli:tests/src/schedule/schedule-locale.test.ts` の 17 行目の `collectApproachFacts` の import を型の import に直し、`npm run lint:ts` を再実行する必要がある。
- 作業用のファイル `tmp/pjr-738d/migrate-schedule.mjs`（project の worktree の中、一度も実行していない）が残っている。`rm` に承認が要り、executor では消せなかった。`git status` には出ないが、フォルダ `tmp/pjr-738d/` ごと削除してほしい。
- 変更後の typecheck と eslint は親の検証の一覧にあるため、executor では流していない。結果は親の検証で確かめてほしい。
- `history-links` の検査は承認が要り、executor では流せなかった。個票に Markdown リンク・外部 URL・`_TODO_` が無いことは `grep` で確かめた。
- 2 つのフォルダの外では `cli:src/exec/schedule/schedule.ts` を変えた。track が手で直されたかの判定で、完了済みの task の名前の言語の違いを手直しとみなさないため。
- 英語の設定では、CLI が付ける指摘に訳文がないため、採点の記録の `message_ja` にも英語の文が入る。訳文がないときに `message` を写す今までの動きのままで、項目の形は変わらない。
- 採点者への plan は日本語の指示のままのため、英語の設定でも採点者が書く指摘の言語は変わらない（PJR-BRCG）。
- `cli:src/init/init.ts` は成果物カタログの題名を日本語の形でだけ読む。範囲の外のため変えていない。
- 言語の設定の名前は、PJR-E83H の確認が終わるまで `output_locale` のままとした。
- 適用外の検証: `npm test`（親の検証が流す）

## 4. 進め方

利用者に見える固定の日本語の文を schedule と grade の言語ごとの表へ分け、設定の `output_locale` で英語を選べるようにした。日本語の出力は変更前の実装で作った期待値と照合し、agent への指示の文は日本語のまま残した。
