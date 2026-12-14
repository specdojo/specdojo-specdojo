---
specdojo:
  id: prj-0001:xer-pjr-r9mt-20261214t141450z-51210997
  type: exec-result
  task_id: PJR-R9MT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R9MT/20261214T141450Z-51210997/plan.md
  started_at: "2026-12-14T14:14:58.827Z"
  completed_at: "2026-12-14T14:40:12.182Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `register changes` コマンド・監視の部品・カーソル・ドキュメント・テストは前回の実行で完了済み。再開の指示に従い作業は変えず、executor が流した新しい単体・結合テストの結果だけを記録して complete とする。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/coordinator/collect.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:src/register/changes-command.ts`: 追加
- `cli:src/register/changes-cursor.ts`: 追加
- `cli:src/register/changes.ts`: 追加
- `cli:tests/src/register/changes.integration.test.ts`: 追加
- `cli:tests/src/register/changes.test.ts`: 追加

## 3. 申し送り

- 親の検証は runner の結果を正とする。通ったら個票の作業内容の 5 行目を `done` にする。
- `_ASSUMPTION_:` 受信箱に来た他の project からの新しい起票は「新規」と「受信箱」の両方で 1 件ずつ数える。1 件にまとめるかは 2 段目の `orchestrator attach` で決める。
- カーソルを `src/register/changes-cursor.ts` に分けたのは、`register.ts` との循環 import を避けるため。
- 後続: `orchestrator attach` は書き込みをしない `checkRegisterChanges` を `--interval` ごとに呼び、子プロセスの環境変数 `SPECDOJO_REGISTER_CHANGES_CURSOR` に `registerChangesCursorPath(rootDir, projectId)` を渡す。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-R9MT` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-R9MT` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-R9MT` | merged    | not applicable | `ae7dc4fe60b651b781b51c49e9067f225bce6aea` | 2026-12-14T14:47:45.872Z |
| `prj-0001:PJR-R9MT` | `vscode`   | `develop`             | `exec/prj-0001-PJR-R9MT` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T14:47:45.872Z |

<!-- markdownlint-enable MD013 -->
