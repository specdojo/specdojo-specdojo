---
specdojo:
  id: prj-0001:xer-pjr-b3qg-20261229t073420z-a2808fac
  type: exec-result
  task_id: PJR-B3QG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B3QG/20261229T073420Z-a2808fac/plan.md
  started_at: "2026-12-29T07:50:01.642Z"
  completed_at: "2026-12-29T09:19:02.479Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で止まった `cli:tests/src/grade/selection-union.integration.test.ts` の型エラーを直した。job に `command` が無いときは job 名を示す例外で失敗する確かめを入れ、`!` や `as` は使っていない。ほかの変更（`grade list` と `grade run` の `--any`・`--exhausted`・`--limit`、日英のコマンドリファレンス、個票の対応結果）は残した。型の検査とテストは指示どおり executor では流しておらず、親の検証で確かめる。直したファイルの整形は Prettier で確かめた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:src/grade/command-plan.ts`: 変更
- `cli:src/grade/command-run.ts`: 変更
- `cli:src/grade/command-shared.ts`: 変更
- `cli:src/grade/core.ts`: 変更
- `cli:src/grade/pipeline-state.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/grade/target-discovery.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/grade/selection-union.integration.test.ts`: 追加

## 3. 申し送り

- 0.23.0 をこのリポジトリに入れた後に、個票の対応結果「job の YAML の差し替えの案」で `job-grade-kata.yaml`・`job-grade-deliverable.yaml`・`job-night-approved-register.yaml` を差し替える。選択は `grade list` と `grade run` に同じ `--any` の指定を渡す形にし、agent の別名は `claude-expert-review-executor` を `opus-review-executor`、`claude-reporter` を `sonnet-reporter`、`codex-executor` を `luna-executor` に直す。入力は変えないため routine の直しは要らない。
- job の差し替えに合わせて、Job 定義標準の「調べるリポジトリと checkpoint」にある、`grade list` のパスをそのまま `--path` に渡す決まりを日英で見直す。
- 0.23.0 の変更履歴（`cli:CHANGELOG.md`）に、`grade list` と `grade run` の `--any`・`--exhausted`・`--limit` の追加を書く。この run では変更していない。
- `grade run --limit 0` は今まで入力エラーだったが、job の入力 `limit` の既定値 0 をそのまま渡せるよう上限なしとして受けるようにした。`grade list` の `--limit` と `--kata` の併用は、`grade run` が `--kata` に `--limit` を適用しない今の動きと食い違わないよう入力エラーにした。
- 再開後の型エラーの修正は executor では型の検査を流していない。親の検証の `cli:typecheck` と `cli:test-integration` の結果で確かめる。
- 作業用の `tmp/edit.py` が project の worktree に残っている。`tmp/` は commit の対象外である。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B3QG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B3QG` | `cli`      | `feature/next-0230` | `feature/grade-selection-options` | merged    | not applicable | `1f0976ea344b670fb022e6a7a9c343c04f09d00d` | 2026-12-29T09:19:33.122Z |
| `prj-0001:PJR-B3QG` | `vscode`   | `develop`           | `feature/grade-selection-options` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T09:19:33.122Z |

<!-- markdownlint-enable MD013 -->
