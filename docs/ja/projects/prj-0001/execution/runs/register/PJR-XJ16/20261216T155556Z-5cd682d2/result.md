---
specdojo:
  id: prj-0001:xer-pjr-xj16-20261216t155556z-5cd682d2
  type: exec-result
  task_id: PJR-XJ16
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XJ16/20261216T155556Z-5cd682d2/plan.md
  started_at: "2026-12-16T15:56:06.032Z"
  completed_at: "2026-12-16T16:34:27.995Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示に従い、既存の実装と個票（PJR-XJ16）の対応結果・作業内容を完了条件および先行段（PJR-6FRM・PJR-M6VJ・PJR-DZ5Q・PJR-ANCB・PJR-FSSB）の申し送りと突き合わせて確認した。実装および個票の対応結果（実施内容、設計に足したこと、型と案内の見直し、CHANGELOG の文案、残課題と申し送り）に書き漏れがないことを確認し、Prettier・markdownlint・catalog validate の通過を確かめて完了とする。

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

- コマンドリファレンスの GitHub Actions の例は、実際の CI で流していない。
- テスト名は収集一覧のまま出力に載る。表駆動のテストの名前に具体値を書けば出力にも入るため、コマンドリファレンスに注意を書いた。
- `run-error` は、ファイルが分からなければどの行の `all_passed` も変えない。既定では検査が失敗になるが、`--fail-on` で外したときは診断も読む必要がある。
- `missing-attempt` は、1 回目に始まらなかったジョブを 2 回目で初めて流したときにも出る。記録だけでは紛失と見分けられない。
- 案内の版（0.21.0 以降）は段 5 を 0.19.0 で出す前提。出す版が変われば `command.ts`・コマンドリファレンス・個票の CHANGELOG の文案を直す。
- 作業内容の No 3（差分を読み、実物の入力で確かめて develop へ入れる）はオーケストレーターの担当のため `open` のまま。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない。）
- rate limit後に opus-executor から carbon-executor へ切り替え、2026-12-16T16:26:15.393Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XJ16` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XJ16` | `cli`      | `feature/test-docs-cbt-report` | `exec/prj-0001-PJR-XJ16` | merged    | not applicable | `baa6ecc812a226d61032a3acdfbfdd531b4764cc` | 2026-12-16T16:42:11.345Z |
| `prj-0001:PJR-XJ16` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-XJ16` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T16:42:11.345Z |

<!-- markdownlint-enable MD013 -->
