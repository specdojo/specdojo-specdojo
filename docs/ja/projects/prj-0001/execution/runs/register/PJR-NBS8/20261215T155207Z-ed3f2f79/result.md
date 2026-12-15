---
specdojo:
  id: prj-0001:xer-pjr-nbs8-20261215t155207z-ed3f2f79
  type: exec-result
  task_id: PJR-NBS8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NBS8/20261215T155207Z-ed3f2f79/plan.md
  started_at: "2026-12-15T15:53:22.167Z"
  completed_at: "2026-12-15T16:19:19.138Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- CHANGELOG を変更前に戻して文案を個票へ移動。再開判定から parallel を除外し、並列数の増加・減少・省略による再開と評価役変更の拒否をテスト化。コマンドリファレンスに説明を追記した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/exec/stop-command.ts`: 変更
- `cli:src/grade/command-run.ts`: 変更
- `cli:src/grade/interruption.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/shared/agent-plan.ts`: 変更
- `cli:tests/src/grade/interruption.test.ts`: 変更
- `cli:tests/src/grade/run-worktree.integration.test.ts`: 変更
- `cli:tests/src/grade/run.test.ts`: 変更
- `cli:src/exec/grade-agent.ts`: 追加
- `cli:tests/src/exec/grade-agent.test.ts`: 追加
- `cli:tests/src/grade/run-parallel.test.ts`: 追加

## 3. 申し送り

- 親検証のテスト・型検査・lint は指示どおり executor 内では実行していない。追加した回帰テストを含め、親 runner で検証する。result は編集していない。
- 実 agent CLI による混在評価は未実施。必要に応じて利用者側で実際の nickname を指定し、同時実行数と停止・再開を確認する。利用枠を消費するため、この確認事項は個票の対応結果にも記録している。
- 対象 `cli:CHANGELOG.md` は未変更: 再開指示に従い追加行を取り除き、変更前の内容へ戻した。文案と区分（追加）は個票の対応結果へ移した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NBS8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NBS8` | `cli`      | `feature/grade-parallel` | `exec/prj-0001-PJR-NBS8` | merged    | not applicable | `a52cd3212095954a418dfe24d5c0a4930764ffdd` | 2026-12-15T16:26:42.842Z |
| `prj-0001:PJR-NBS8` | `vscode`   | `develop`                | `exec/prj-0001-PJR-NBS8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T16:26:42.842Z |

<!-- markdownlint-enable MD013 -->
