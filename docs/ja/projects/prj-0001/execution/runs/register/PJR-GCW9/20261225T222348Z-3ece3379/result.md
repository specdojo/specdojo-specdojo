---
specdojo:
  id: prj-0001:xer-pjr-gcw9-20261225t222348z-3ece3379
  type: exec-result
  task_id: PJR-GCW9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GCW9/20261225T222348Z-3ece3379/plan.md
  started_at: "2026-12-25T22:24:06.783Z"
  completed_at: "2026-12-25T22:47:03.376Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- I1（busy の skip に完了の印が付く）と I2（1 時間を超える実行の lock が奪われ、状態の記録が消える）を再現するテストを先に書き、直す前に落ち、直した後に通ることを確かめた。I3 は知らないキーを検証エラーにし、I7 は文書と schema の説明を実装に合わせた。ガイドとリファレンスの日英、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/routine-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/routine-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`: 変更
- `cli:src/routine/definition.ts`: 変更
- `cli:src/routine/routine.ts`: 変更
- `cli:src/routine/sync.ts`: 変更
- `cli:tests/src/routine/routine-sync.integration.test.ts`: 変更
- `cli:tests/src/routine/run-lock.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（個票の対応結果「CHANGELOG に書く事項」と同じ）。Fixed: 同期を使う project で、busy で skip した routine の回に完了の印が付き、どの clone でも流し直されなかった不具合を直した。Fixed: 1 時間を超える `routine run` の lock が奪われ、routine が並行に流れて状態の記録が消える不具合を直した。Changed: `routine validate` と routine の読み込みが、`rtn-*.yaml` の最上位・`trigger`・`policy` にあるスキーマにないキーを検証エラーにし、該当する routine は直すまで実行されない。
- 保護された設定の変更は要らない。
- 完了条件が求める「直す前に落ち、直した後に通る」の確認のため、親の検証と同じ test script の対象限定版（`tests/src/routine` の単体と `routine-sync.integration.test.ts`）を executor が流した。全件は流していない。
- I1 が起きるのは busy で skip する Job（`task.command` の command Job と agent の Job）で、`task.steps` の Job は project の lock を待つため busy の skip にならない。ガイド「due判定と実行」の「待機せず」の説明はこの違いを書いておらず、今回の範囲の外として残した。
- Windows の実機と、実際に 1 時間を超える実行では確かめていない。lock の生死の判定は `exec run` の実行ロックと同じ仕組み（heartbeat のプロセスが持ち主の PID を確かめ、lock の更新時刻を進める）である。
- `policy.overlap` は受け付けを残した（消すと既存の 13 件の定義が検証エラーになる）。非推奨にするか消すかは別の判断として残る。
- 英語の文書の `translated_from.source_hash` は日本語のファイルの `sha256sum` で計算して更新した。`specdojo index stale-translations` と、変えた文書への markdownlint の直接の実行は、sandbox の承認が得られず流していない。markdownlint は親の `lint:md:changed` で確かめる。
- eslint の `max-lines-per-function` の警告が `cli:src/routine/routine.ts` に 2 件出る（`registerRoutineCommands` とその中の run の action）。直す前の状態では測っていない。エラーは 0 件。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無く、`Missing script` で終わる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GCW9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GCW9` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-GCW9` | merged    | not applicable | `d99a908f324570b7e7ebeead03e9de931a9a7db6` | 2026-12-25T22:47:46.091Z |
| `prj-0001:PJR-GCW9` | `vscode`   | `develop`               | `exec/prj-0001-PJR-GCW9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T22:47:46.091Z |

<!-- markdownlint-enable MD013 -->
