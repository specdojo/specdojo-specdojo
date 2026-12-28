---
specdojo:
  id: prj-0001:xer-pjr-2fqz-20261228t041639z-8e85ed9f
  type: exec-result
  task_id: PJR-2FQZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2FQZ/20261228T041639Z-8e85ed9f/plan.md
  started_at: "2026-12-28T04:16:52.168Z"
  completed_at: "2026-12-28T05:49:26.169Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で失敗した 4 点を直した。未使用の import を削除し、再開時は統合先の照合をブランチの存在検査より先に行い、列名は列が 2 つ以上の予約だけに表示し、コマンドの形のスナップショットへ追加分を反映した。npm run build は成功した。関わるテストは executor では実行できず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/queue-command.ts`: 変更
- `cli:src/exec/queue.ts`: 変更
- `cli:src/exec/run/register-command.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:tests/src/exec/register-resume-from-integration-repos.integration.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/exec/queue-command.integration.test.ts`: 追加
- `cli:tests/src/exec/queue-lanes.test.ts`: 追加

## 3. 申し送り

- 関わるテストファイルだけの実行は、vitest の起動に承認が要るため executor ではできていない。親の cli:test-unit・cli:test-integration・cli:lint-ts の結果で確かめる。
- `cli:tests/src/shared/command-shape.snapshot.json` は -u で作り直せず、前回の親検証ログの差分（追加だけ）を手で反映した。
- 使い捨てリポジトリでの実行エンジンの確認は、前の試行で行ったもの。その後の直し（統合先の既定値の渡し方、空いている列への追加、今回の 4 点）の後には再確認していない。
- CHANGELOG に書く事項は、個票の対応結果の同名の小節に Added と Fixed の文案がある。`CHANGELOG.md` は変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に validate:history-links script が無い（Missing script で終了））
- 人の確認が必要: `npm --prefix ../cli exec -- prettier --check src/exec tests/src/exec tests/src/shared/command-shape.snapshot.json`（executor の環境では実行に承認が要る。cli の変更ファイルの整形を commit の hook か手元で確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2FQZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2FQZ` | `cli`      | `feature/next-0230` | `feature/exec-queue-defaults-and-lanes` | merged    | not applicable | `ad92aa9a3c0ab7422eb2b9bb1272a6bc90cbb0ed` | 2026-12-28T05:49:58.748Z |
| `prj-0001:PJR-2FQZ` | `vscode`   | `develop`           | `feature/exec-queue-defaults-and-lanes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T05:49:58.748Z |

<!-- markdownlint-enable MD013 -->
