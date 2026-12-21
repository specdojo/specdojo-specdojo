---
specdojo:
  id: prj-0001:xer-pjr-g8nx-20261221t232537z-7aa47d60
  type: exec-result
  task_id: PJR-G8NX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G8NX/20261221T232537Z-7aa47d60/plan.md
  started_at: "2026-12-21T23:25:46.131Z"
  completed_at: "2026-12-21T23:49:00.432Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象の15フォルダとspecdojo.tsの日本語の固定の文を言語ごとの表へ移し、`output_locale:` enで英語になるようにした（範囲外の文を除く）。計画の題・章・列とinitのカタログ題名は両言語で読む。対象はすべて日本語の固定の文の検査に入れた。日本語の出力は変更前の実装で作った期待値と一致。個票と説明の文書を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/commands/coordinator.ts`: 変更
- `cli:src/coordinator/approval.ts`: 変更
- `cli:src/coordinator/dashboard.ts`: 変更
- `cli:src/coordinator/grant.ts`: 変更
- `cli:src/coordinator/plan-runner.ts`: 変更
- `cli:src/coordinator/plan.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/job/job.ts`: 変更
- `cli:src/notice/command.ts`: 変更
- `cli:src/notice/notice.ts`: 変更
- `cli:src/register/ticket-headings.ts`: 変更
- `cli:src/review/grade.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/src/coordinator/plan.integration.test.ts`: 変更
- `cli:tests/src/notice/notice.integration.test.ts`: 変更
- `cli:tests/src/notice/notice.test.ts`: 変更
- `cli:tests/src/review/grade.test.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/coordinator/messages/en.ts`: 追加
- `cli:src/coordinator/messages/index.ts`: 追加
- `cli:src/coordinator/messages/ja.ts`: 追加
- `cli:src/init/messages/en.ts`: 追加
- `cli:src/init/messages/index.ts`: 追加
- `cli:src/init/messages/ja.ts`: 追加
- `cli:src/notice/messages/en.ts`: 追加
- `cli:src/notice/messages/index.ts`: 追加
- `cli:src/notice/messages/ja.ts`: 追加
- `cli:src/review/messages/en.ts`: 追加
- `cli:src/review/messages/index.ts`: 追加
- `cli:src/review/messages/ja.ts`: 追加
- `cli:tests/fixtures/coordinator-locale/en.snap`: 追加
- `cli:tests/fixtures/coordinator-locale/ja.snap`: 追加
- `cli:tests/fixtures/init-locale/ja-dct-index.snap`: 追加
- `cli:tests/fixtures/init-locale/ja-pm-members.snap`: 追加
- `cli:tests/fixtures/notice-locale/en.snap`: 追加
- `cli:tests/fixtures/notice-locale/ja.snap`: 追加
- `cli:tests/src/coordinator/coordinator-locale.test.ts`: 追加
- `cli:tests/src/init/init-locale.test.ts`: 追加
- `cli:tests/src/notice/notice-locale.test.ts`: 追加

## 3. 申し送り

- 範囲外として日本語のまま残した文: review planに載せる評価結果の要約、Jobのplanとreview planの文と名前、移行のお知らせの本文、yes/noで受けるはい・いいえ（入力のみ）
- initが書くカタログ索引の領域の表示名は、`dct-*-template.yaml`が日本語版だけのため英語の設定でも日本語になる
- 新規のinitでは設定がまだ無く文書は日本語になる。英語で始めるには`output_locale`を書いた設定（projectsは空）を置いてconfig init --projectを流す。initへの言語指定の追加はPJR-E83Hの後に判断する
- 英語の設定では、日本語のreview planの『実行していない』の理由の部分だけが英語になる
- 英語で起票した計画は、この変更より前の版のCLIでは計画と認識されない
- cli:src/orchestrator・cli:src/devcontainer・cli:src/execなどには日本語の固定の文が残る（対象外）
- CHANGELOGに書く文案は個票の対応結果にある。CHANGELOG.mdは変えていない
- 誤って作ったtmp/g8nx-edit.test.tsは削除が許可されず残っている（git statusに出ず、commit対象外）
- 適用外の検証: `npm --prefix ../cli run test`（親の検証が流す）
- 適用外の検証: `npm run validate:history-links`（executorでは実行の許可が得られないため）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-G8NX` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-G8NX` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-G8NX` | merged    | not applicable | `18239e14ef4fa24e503c6e76295035bde1871fcf` | 2026-12-21T23:49:39.935Z |
| `prj-0001:PJR-G8NX` | `vscode`   | `develop`              | `exec/prj-0001-PJR-G8NX` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T23:49:39.935Z |

<!-- markdownlint-enable MD013 -->
