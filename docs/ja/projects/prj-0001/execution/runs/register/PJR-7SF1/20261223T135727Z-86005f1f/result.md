---
specdojo:
  id: prj-0001:xer-pjr-7sf1-20261223t135727z-86005f1f
  type: exec-result
  task_id: PJR-7SF1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7SF1/20261223T135727Z-86005f1f/plan.md
  started_at: "2026-12-23T14:00:12.211Z"
  completed_at: "2026-12-23T17:25:14.594Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示の直しを終えた。notice の統合テストの準備で英語の雛形も写すようにし、command-reference-setup の日英の段落を指示の文に合わせ、英語版 2 件の `source_hash` を計算し直した（`date` も 2026-12-24 に更新）。個票の対応結果に、テストが落ちた原因と直し方を足した。本体のコードは変えていない。今回確かめたのは変更した 5 ファイルの整形、日本語の原文のハッシュ、カタログの検査。直した統合テストは実行しておらず、親の検証で確かめる。前回までの実装とほかのテストは今回読み直していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/commands/init.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/notice/notice.ts`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/input.ts`: 変更
- `cli:src/register/ticket-headings.ts`: 変更
- `cli:src/shared/output-locale.ts`: 変更
- `cli:tests/src/init/init-locale.test.ts`: 変更
- `cli:tests/src/init/init.test.ts`: 変更
- `cli:tests/src/notice/notice.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/orchestrator-locale.test.ts`: 変更
- `cli:tests/src/register/template-locale.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更

## 3. 申し送り

- 対話の `init` は provider とニックネームだけを聞き、言語を聞かない。英語にするには `--kata-locale en` が要る。言語の質問を足すかどうかは indie の判断が要る。
- 前の試行で作った `tmp/edit-7sf1.py`（project 側の worktree、未実行）が残っている。今回は削除を試していない。commit の対象外だが、削除が要る。
- `register close` が本文を検査するのは作業内容の表だけで、決定内容と承認の章を検査する処理は `cli:src` に見つからなかった。検査は足していない。
- CHANGELOG に書く事項: `output_locale: en` のとき新しい個票を英語の雛形から作る（すでにある個票は変わらない）。`init --kata-locale en` が `output_locale` も `en` にし、別に決めるための `init --output-locale` を追加した。個票の章をすべての種類で日本語と英語のどちらの名前でも指せる。雛形を日本語版だけ取り出してある利用リポジトリでは、`en` でもその日本語版を使う。
- 英語の README と Quick Start を直す案は、個票の「README と Quick Start を直す案」に書いた。文書は直していない。個票を作る入口の一覧と、`template-locale.test.ts` を直した理由も個票の対応結果にある。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7SF1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7SF1` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-7SF1` | merged    | not applicable | `a74846a9ca7743213e09e1bd02ffeb9967c1a627` | 2026-12-23T17:26:27.840Z |
| `prj-0001:PJR-7SF1` | `vscode`   | `develop`              | `exec/prj-0001-PJR-7SF1` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T17:26:27.840Z |

<!-- markdownlint-enable MD013 -->
