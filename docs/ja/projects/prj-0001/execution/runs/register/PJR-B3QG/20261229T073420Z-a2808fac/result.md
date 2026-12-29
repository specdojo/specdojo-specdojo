---
specdojo:
  id: prj-0001:xer-pjr-b3qg-20261229t073420z-a2808fac
  type: exec-result
  task_id: PJR-B3QG
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B3QG/20261229T073420Z-a2808fac/plan.md
  started_at: "2026-12-29T07:50:01.642Z"
  completed_at: "2026-12-29T08:07:29.124Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:typecheck"
---

# Edit Result

## 1. 実施内容

- `grade list` と `grade run` に、同じ選び方をする `--any`（条件の和集合）、`--exhausted`（連続失敗の上限に達した文書の報告）、`--limit`（0 は上限なし）を追加した。
- `--any` の並びは出力パスのバイト順で、今の job の shell の `LC_ALL=C sort` と同じ並びになる。`--any` を付けないときの選び方は変えていない。
- `--exhausted` で選んだ文書は件数に数え、`grade run` では評価せずに報告だけを出す。選択と報告の対象は run の記録に残し、同じ run ID の再開で変わらないようにした。
- 今の job の shell を実行して、対象・順・上限が新しいオプションと同じになることを比べる統合テストを追加した。コマンドリファレンス（日英）も直し、job の YAML の差し替え案は個票の対応結果に書いた。
- 親の検証では `cli` の `npm run typecheck` が失敗した。`test:unit`、`test:integration`、`test:docs`、`lint:ts`（エラー 0、警告 66）、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: `--any`・`--exhausted`・`--limit` の追加に合わせて、英語版の grade のコマンドリファレンスを直した。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: `--any`・`--exhausted`・`--limit` の追加に合わせて、日本語版の grade のコマンドリファレンスを直した。
- `cli:src/grade/command-plan.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/command-run.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/command-shared.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/core.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/pipeline-state.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/run.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:src/grade/target-discovery.ts`: grade の対象の選択と上限のオプション追加に伴う変更。
- `cli:tests/src/shared/command-shape.snapshot.json`: オプションの追加に合わせて、コマンドの形のスナップショットを手で直した。
- `cli:tests/src/grade/selection-union.integration.test.ts`: 今の job の shell の選択結果（対象・順・上限）と新しいオプションの結果を比べる統合テストを新規に追加した。

## 3. 申し送り

- 親の検証の `cli` の `npm run typecheck` が失敗している（exit 2）。`tests/src/grade/selection-union.integration.test.ts` の 296 行 28 列で TS2345（`string | undefined` 型の値を `string` 型の引数に渡している）が出ており、このテストの型を直して再検証する必要がある。
- 0.23.0 をこのリポジトリに入れた後に、個票の対応結果「job の YAML の差し替えの案」で `job-grade-kata.yaml`・`job-grade-deliverable.yaml`・`job-night-approved-register.yaml` を差し替える。選択は `grade list` と `grade run` に同じ `--any` の指定を渡す形にし、agent の別名は `claude-expert-review-executor` を `opus-review-executor`、`claude-reporter` を `sonnet-reporter`、`codex-executor` を `luna-executor` に直す。入力は変えないため routine の直しは要らない。
- job の差し替えに合わせて、Job 定義標準の「調べるリポジトリと checkpoint」にある、`grade list` のパスをそのまま `--path` に渡す決まりを日英で見直す。
- 0.23.0 の変更履歴（`cli:CHANGELOG.md`）に、`grade list` と `grade run` の `--any`・`--exhausted`・`--limit` の追加を書く。この run では変更していない。
- `grade run --limit 0` は今まで入力エラーだったが、job の入力 `limit` の既定値 0 をそのまま渡せるよう上限なしとして受けるようにした。`grade list` の `--limit` と `--kata` の併用は、`grade run` が `--kata` に `--limit` を適用しない今の動きと食い違わないよう入力エラーにした。
- 新しい統合テスト `cli:tests/src/grade/selection-union.integration.test.ts` と、手で直した `cli:tests/src/shared/command-shape.snapshot.json` は executor では実行していない。親の検証の `cli:test-integration`・`cli:test-unit`・`cli:typecheck` の結果で確かめる。
- 作業用の `tmp/edit.py` が project の worktree に残っている（削除のコマンドが許可されなかった）。`tmp/` は commit の対象外である。

## 4. 進め方

条件を既定で和集合に変える案は、今の AND の指定の意味が変わるため採らず、`--any` を指定したときだけ和集合にした。`grade run` は `--kata` の指定に `--limit` を適用しないため、`grade list` では結果が食い違わないよう `--limit` と `--kata` の併用を入力エラーにした。
