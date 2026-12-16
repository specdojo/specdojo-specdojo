---
specdojo:
  id: prj-0001:xer-pjr-wwvv-20261216t120547z-188c2045
  type: exec-result
  task_id: PJR-WWVV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WWVV/20261216T120547Z-188c2045/plan.md
  started_at: "2026-12-16T12:05:55.507Z"
  completed_at: "2026-12-16T12:17:54.566Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- orchestrator attach の register の確認を子プロセスへ分け、カーソルの commit から変わった個票と event だけを読むようにした。確認の重複の防止、TUI 終了時の即時終了、起動失敗時の通知だけの停止、差分と全読みの一致を見るテストを追加し、guide・CHANGELOG・個票を更新した。変更は cli:src/orchestrator/attach.ts、cli:src/orchestrator/attach-watch.ts（新規）、cli:src/orchestrator/attach-watch-process.ts（新規）、cli:src/register/changes.ts、cli:src/register/ref-snapshot.ts、cli:tests/src/orchestrator/attach.test.ts、cli:tests/src/register/changes.test.ts、cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md、cli:CHANGELOG.md と個票。型検査と単体テストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:src/register/changes.ts`: 変更
- `cli:src/register/ref-snapshot.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:tests/src/register/changes.test.ts`: 変更
- `cli:src/orchestrator/attach-watch-process.ts`: 追加
- `cli:src/orchestrator/attach-watch.ts`: 追加

## 3. 申し送り

- 型検査と単体テスト（追加したテストを含む）は executor では一度も流していない。親の検証の結果で確かめる。
- prj-0001 の登録簿での実測（未読の変化がある状態で、文字の中継の遅れが 100 ミリ秒以内、1 回の確認が 3 秒以内）は、run の後にオーケストレーターが行う。個票の作業 3 は open のまま残した。
- カーソルの無い初回と、カーソルの commit が無い・履歴がつながらないときは全部を読むため、確認の時間は短くならない。別のプロセスで動くため、中継は止まらない作りにしている。
- 作業用の tmp/edit.py が project の worktree に残っている。削除のコマンドが許可されなかったため。git の無視の対象で、commit には入らない。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が定義されていない（実行すると Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WWVV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WWVV` | `cli`      | `feature/attach-watch-relay` | `exec/prj-0001-PJR-WWVV` | merged    | not applicable | `e45bf4b7d0f56a1a04e6951b6c27457c35e17be0` | 2026-12-16T12:25:23.726Z |
| `prj-0001:PJR-WWVV` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-WWVV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T12:25:23.726Z |

<!-- markdownlint-enable MD013 -->
