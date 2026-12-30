---
specdojo:
  id: prj-0001:xer-pjr-wtpw-20261230t063039z-70577923
  type: exec-result
  task_id: PJR-WTPW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WTPW/20261230T063039Z-70577923/plan.md
  started_at: "2026-12-30T06:30:51.510Z"
  completed_at: "2026-12-30T07:47:46.712Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- register-wait-index.integration.test.ts の「records the stop without the untracked run logs」の 2 件を直した。hook の整形後も最初の commit と違う JSON を書き、evidence.json だけが commit に載ることを確かめる。このファイルの 8 件は通った。今回は cli:src とほかのテストを変えていない。個票の検証の記述も実績に合わせた。統合テスト全体は親の検証で確かめる。

## 2. 変更ファイル

- `cli:./`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/guides/`: 5 件（変更 5 件）
- `cli:docs/en/specdojo/references/`: 3 件（変更 3 件）
- `cli:docs/ja/product/010-business-specs/020-data-model/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/guides/`: 5 件（変更 5 件）
- `cli:docs/ja/specdojo/references/`: 3 件（変更 3 件）
- `cli:src/exec/`: 9 件（変更 8 件、追加 1 件）
- `cli:src/exec/run/`: 6 件（変更 6 件）
- `cli:src/git/`: 1 件（変更 1 件）
- `cli:src/shared/`: 3 件（変更 3 件）
- `cli:templates/notices/`: 1 件（追加 1 件）
- `cli:tests/fixtures/shared-locale/`: 1 件（変更 1 件）
- `cli:tests/src/exec/`: 13 件（変更 12 件、追加 1 件）
- `cli:tests/src/notice/`: 1 件（変更 1 件）
- `cli:tests/src/shared/`: 1 件（変更 1 件）

## 3. 申し送り

- CHANGELOG の文案（変更）: 実行のログ（`*.log`）と検証の計測（`parent-validation-metrics.jsonl`）を commit に含めないようにしました。作業ツリーを消す前に、統合先の同じ場所へ写します。写せないときは警告を出し、統合は続けます。
- CHANGELOG の文案（移行の注意）: すでに Git で追跡しているログは、自動では管理から外れません。`specdojo config init` で `.gitignore` を更新し、plan/result ライフサイクルガイドの「ログと計測を Git の管理から外す」の手順で外してください。手元のファイルは残ります。
- 仮定: 入れる版は 0.24.0 とした。変わるときは、お知らせのファイル名と `min`、ガイドの版の記載、お知らせのテストを直す。
- prj-0001 自身の `.gitignore` の更新と、追跡中のログを管理から外す作業は、この項目では行っていない。
- 手元に残るログを日数で消す処理は、この項目に含めていない。
- 明示したパスで `git add` を呼ぶほかの箇所（`cli:src/grade/commit.ts`・`cli:src/routine/sync.ts` など）は、コードを読んで確かめた。未追跡のログのパスは渡らないか、stage で除かれる。箇所ごとの結果は個票の対応結果の表にある。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い（Missing script で終了））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WTPW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WTPW` | `cli`      | `feature/lighten-run-records` | `feature/keep-run-logs-out-of-git` | merged    | not applicable | `9b588e322c3ef7f487124b5893c05a6bddc2afbd` | 2026-12-30T07:48:15.402Z |
| `prj-0001:PJR-WTPW` | `vscode`   | `develop`                     | `feature/keep-run-logs-out-of-git` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T07:48:15.402Z |

<!-- markdownlint-enable MD013 -->
