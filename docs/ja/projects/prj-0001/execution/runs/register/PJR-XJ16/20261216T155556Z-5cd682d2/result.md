---
specdojo:
  id: prj-0001:xer-pjr-xj16-20261216t155556z-5cd682d2
  type: exec-result
  task_id: PJR-XJ16
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XJ16/20261216T155556Z-5cd682d2/plan.md
  started_at: "2026-12-16T15:56:06.032Z"
  completed_at: "2026-12-16T16:23:50.105Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: specdojo test-docs generate の手動実行"
---

# Edit Result

## 1. 実施内容

- test-docs の CBT 派生レポートの段 5 を実装しました。
- cbt-report.json と cbt-report.md の出力、JSON schema、`--check`・`--fail-on`・終了コード、`missing-attempt` と `run-error`、旧形式の非推奨の案内、E1〜E10 のテスト、コマンドリファレンス、および個票の対応結果を整備しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:src/test-docs/cbt/evaluate.ts`: 変更
- `cli:src/test-docs/cbt/load.ts`: 変更
- `cli:src/test-docs/cbt/match.ts`: 変更
- `cli:src/test-docs/cbt/repository-state.ts`: 変更
- `cli:src/test-docs/cbt/results.ts`: 変更
- `cli:src/test-docs/cbt/run-report.ts`: 変更
- `cli:src/test-docs/cbt/runs.ts`: 変更
- `cli:src/test-docs/cbt/types.ts`: 変更
- `cli:src/test-docs/command.ts`: 変更
- `cli:tests/src/test-docs/cbt/match.test.ts`: 変更
- `cli:tests/src/test-docs/cbt/results.test.ts`: 変更
- `cli:tests/src/test-docs/cbt/samples.test.ts`: 変更
- `cli:tests/src/test-docs/command.test.ts`: 変更
- `cli:docs/specdojo/schemas/v1/cbt-report.schema.yaml`: 追加
- `cli:src/test-docs/cbt/generate.ts`: 追加
- `cli:src/test-docs/cbt/report-markdown.ts`: 追加
- `cli:src/test-docs/cbt/report.ts`: 追加
- `cli:tests/src/test-docs/cbt/generate.integration.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/generate.test.ts`: 追加

## 3. 申し送り

- executor の環境では CLI とテストを流せなかった。実物の vitest を使う通しのテストも、親の検証で初めて流れる。
- コマンドリファレンスの GitHub Actions の例は、実際の CI で流していない。
- テスト名は収集一覧のまま出力に載る。表駆動のテストの名前に具体値を書けば出力にも入るため、コマンドリファレンスに注意を書いた。
- `run-error` は、ファイルが分からなければどの行の `all_passed` も変えない。既定では検査が失敗になるが、`--fail-on` で外したときは診断も読む必要がある。
- `missing-attempt` は、1 回目に始まらなかったジョブを 2 回目で初めて流したときにも出る。記録だけでは紛失と見分けられない。
- 案内の版（0.21.0 以降）は段 5 を 0.19.0 で出す前提。出す版が変われば `command.ts`・コマンドリファレンス・個票の CHANGELOG の文案を直す。
- 作業内容の No 3（差分を読み、実物の入力で確かめて develop へ入れる）はオーケストレーターの担当のため open のまま。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script がない。）

## 4. 進め方

CBT 向け派生レポートの出力機能を実装するため、`src/test-docs/cbt/` 配下の各種ロジックおよび生成プロセスを実装・更新しました。また、関連するドキュメント（コマンドリファメント、成果物リファレンス）の更新と、テストコードの拡充を行いました。
