---
specdojo:
  id: prj-0001:xer-pjr-qszq-20261228t130920z-efd1124a
  type: exec-result
  task_id: PJR-QSZQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QSZQ/20261228T130920Z-efd1124a/plan.md
  started_at: "2026-12-28T13:11:39.106Z"
  completed_at: "2026-12-28T13:42:17.978Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 読み取り専用の 2 件の並行を確かめるテストを、偽の agent がもう 1 件の開始を待ち合わせる形（上限 90 秒）に直した。直した後の対象の 2 件は通り、製品の側を順に流すよう一時的に変えると理由の分かる形で落ちることを確かめ、製品のコードは元に戻した。負荷をかけた状態での実行は試していない。変更ファイルは `cli:tests/src/exec/register-read-only.integration.test.ts` と個票。

## 2. 変更ファイル

- `cli:tests/src/exec/register-read-only.integration.test.ts`: 変更

## 3. 申し送り

- 同じ作り（別のプロセスを決まった時間だけ待たせ、重なることを期待する）のテストがほかに 3 件ある。`cli:tests/src/exec/resource-limits.integration.test.ts` の「does not apply the cap to an explicitly named executor」と「runs both executors at once when the cap is omitted」（どちらも待ちは 4 秒）、`cli:tests/src/exec/queue-command.integration.test.ts` の「runs lane argv through real children …」（待ちは 0.1 秒で `peak` が 2 を期待）。この項目の範囲の外のため変えていない。同じ待ち合わせの形に直すかを決める。待ちが最も短い `queue-command.integration.test.ts` を先にするのがよい。
- 製品の側を順に流すよう変えたときの確かめ: `cli:src/exec/run/change-scope.ts` の `scopeOverlap` を読み取り専用でも重なりありと返すよう一時的に変え、「run side by side when they are read-only」が `PJR-CC22 alone` を理由に落ちた。変更は元に戻し、差分に残っていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QSZQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QSZQ` | `cli`      | `feature/next-0230` | `feature/read-only-parallel-test-race` | merged    | not applicable | `291fb70e5bbec190a1a1b819aef6b182eb473a69` | 2026-12-28T13:42:47.273Z |
| `prj-0001:PJR-QSZQ` | `vscode`   | `develop`           | `feature/read-only-parallel-test-race` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T13:42:47.273Z |

<!-- markdownlint-enable MD013 -->
