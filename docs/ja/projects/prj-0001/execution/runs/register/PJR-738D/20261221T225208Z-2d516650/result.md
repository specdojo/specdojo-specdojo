---
specdojo:
  id: prj-0001:xer-pjr-738d-20261221t225208z-2d516650
  type: exec-result
  task_id: PJR-738D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-738D/20261221T225208Z-2d516650/plan.md
  started_at: "2026-12-21T22:52:18.461Z"
  completed_at: "2026-12-21T23:21:06.234Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で失敗した `cli:lint-ts` の誤り 1 件を直した。`cli:tests/src/schedule/schedule-locale.test.ts` で型にしか使わない `collectApproachFacts` を `import type` にし、新しく足したファイルを含めた ESLint がエラー 0 件で通った。個票の作業内容と対応結果に追記した。schedule と grade の固定の文の表への移行、英語の表、テスト、参照文書は前回の実行で終えている。今回は typecheck と単体テストを流しておらず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/schedule/schedule.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/command-apply.ts`: 変更
- `cli:src/grade/core.ts`: 変更
- `cli:src/grade/markdown.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/previous-findings.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/grade/size-metrics.ts`: 変更
- `cli:src/schedule/approach.ts`: 変更
- `cli:src/schedule/build.ts`: 変更
- `cli:src/schedule/schedule.ts`: 変更
- `cli:src/schedule/strategy-generate-document.ts`: 変更
- `cli:src/schedule/strategy-generate-scope.ts`: 変更
- `cli:src/schedule/strategy-generate.ts`: 変更
- `cli:src/schedule/strategy-profiles.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/grade/messages/en.ts`: 追加
- `cli:src/grade/messages/index.ts`: 追加
- `cli:src/grade/messages/ja.ts`: 追加
- `cli:src/schedule/messages/en.ts`: 追加
- `cli:src/schedule/messages/index.ts`: 追加
- `cli:src/schedule/messages/ja.ts`: 追加
- `cli:tests/fixtures/grade-locale/en-findings.snap`: 追加
- `cli:tests/fixtures/grade-locale/en-kata.snap`: 追加
- `cli:tests/fixtures/grade-locale/en-run.snap`: 追加
- `cli:tests/fixtures/grade-locale/ja-findings.snap`: 追加
- `cli:tests/fixtures/grade-locale/ja-kata.snap`: 追加
- `cli:tests/fixtures/grade-locale/ja-run.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-files.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-messages-approach.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-messages-document.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-messages-generation.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-messages-scope.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-profiles.snap`: 追加
- `cli:tests/fixtures/schedule-locale/en-screen.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-files.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-messages-approach.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-messages-document.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-messages-generation.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-messages-scope.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-profiles.snap`: 追加
- `cli:tests/fixtures/schedule-locale/ja-screen.snap`: 追加
- `cli:tests/src/grade/grade-locale.test.ts`: 追加
- `cli:tests/src/schedule/schedule-locale.test.ts`: 追加

## 3. 申し送り

- 作業用のファイル `tmp/pjr-738d/migrate-schedule.mjs`（project の worktree の中、一度も実行していない）が残っている。前回の実行で `rm` に承認が要り、消せなかった。commit の対象外だが、フォルダ `tmp/pjr-738d/` ごと削除してほしい。
- 2 つのフォルダの外では `cli:src/exec/schedule/schedule.ts` を変えた。track が手で直されたかの判定で、完了済みの task の名前の言語の違いを手直しとみなさないため。
- 英語の設定では、CLI が付ける指摘に訳文がないため、採点の記録の `message_ja` にも英語の文が入る。訳文がないときに `message` を写す今までの動きのままで、項目の形は変わらない。
- 採点者への plan は日本語の指示のままのため、英語の設定でも採点者が書く指摘の言語は変わらない（PJR-BRCG）。
- `cli:src/init/init.ts` は成果物カタログの題名を日本語の形でだけ読む。範囲の外のため変えていない。
- 言語の設定の名前は、PJR-E83H の確認が終わるまで `output_locale` のままとした。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script がない）
- 適用外の検証: `npm test`（親の検証が流す）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-738D` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-738D` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-738D` | merged    | not applicable | `be17d4d3a1484f78583efc41584979b3ed0cf814` | 2026-12-21T23:22:06.324Z |
| `prj-0001:PJR-738D` | `vscode`   | `develop`              | `exec/prj-0001-PJR-738D` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T23:22:06.324Z |

<!-- markdownlint-enable MD013 -->
