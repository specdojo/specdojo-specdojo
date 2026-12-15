---
specdojo:
  id: prj-0001:xer-pjr-nbs8-20261215t155207z-ed3f2f79
  type: exec-result
  task_id: PJR-NBS8
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NBS8/20261215T155207Z-ed3f2f79/plan.md
  started_at: "2026-12-15T15:53:22.167Z"
  completed_at: "2026-12-15T16:10:37.134Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- grade run において、複数の評価役（provider）を並列に実行し、結果の書き込みのみを直列に行う機能を実装しました。
- CLI の実行・中断制御、provider 枠管理、および回帰テストを追加しました。
- コマンドリファレンス、CHANGELOG、および個票を更新しました。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: Unreleased セクションに PJR-NBS8 としての変更内容を追加しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: grade run の枠指定方法、上限待機、直列書き込み、停止と再開、および fallback の範囲に関する記述を追加しました。
- `cli:src/commands/cli-program.ts`: CLI コマンドの登録処理を更新しました。
- `cli:src/exec/stop-command.ts`: 実行停止コマンドのロジックを更新しました。
- `cli:src/grade/command-run.ts`: grade run コマンドの引数処理と実行ロジックを更新しました。
- `cli:src/grade/interruption.ts`: 実行中断に関する制御ロジックを実装しました。
- `cli:src/grade/run.ts`: 並列実行と直列書き込みを組み合わせた grade run のコアロジックを実装しました。
- `cli:src/shared/agent-plan.ts`: エージェントの実行計画に関するデータ構造を更新しました。
- `cli:tests/src/grade/interruption.test.ts`: 実行中断に関するテストを追加しました。
- `cli:tests/src/grade/run-worktree.integration.test.ts`: worktree を利用した統合テストを追加しました。
- `cli:tests/src/grade/run.test.ts`: grade run の基本動作に関するテストを追加しました。
- `cli:src/exec/grade-agent.ts`: grade 実行用エージェントのロジックを実装しました。
- `cli:tests/src/exec/grade-agent.test.ts`: grade エージェントのユニットテストを追加しました。
- `cli:tests/src/grade/run-parallel.test.ts`: 並列実行に関するテストを追加しました。

## 3. 申し送り

- 実 agent CLI による混在評価は起動していない。実環境で確認する場合は、利用枠を消費するため利用者側で個票の指定例を実際の nickname に置き換え、停止・再開と実行数を確認する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がない。）

## 4. 進め方

1. `cli:src/grade/run.ts` を中心に、複数の provider を並列に走らせつつ、結果の書き込み（`grade`）のみを直列に行う仕組みを実装しました。 2. 実行の中断と再開を適切に制御できるよう、`cli:src/grade/interruption.ts` を作成しました。 3. 実装した機能の妥当性を確認するため、`cli:tests/src/grade/run-parallel.test.ts` や `cli:tests/src/exec/grade-agent.test.ts` などのテストコードを追加しました。 4. 最後に、`cli:docs/ja/specdojo/references/command-reference.md` および `cli:CHANGELOG.md` を更新し、個票 `docs/ja/projects/prj-0001/controls/project-register/pbnr-nbs8-grade-parallel-graders.md` を完了状態に更新しました。
