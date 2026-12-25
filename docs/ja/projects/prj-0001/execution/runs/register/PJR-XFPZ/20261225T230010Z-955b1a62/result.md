---
specdojo:
  id: prj-0001:xer-pjr-xfpz-20261225t230010z-955b1a62
  type: exec-result
  task_id: PJR-XFPZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XFPZ/20261225T230010Z-955b1a62/plan.md
  started_at: "2026-12-25T23:00:51.808Z"
  completed_at: "2026-12-25T23:21:17.394Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- schedule の review の開始時と完了の記録の前に、runner が対象の内容のハッシュを比べるようにした。変わっていれば完了を記録せず、verdict を `changed-during-review` に書き換えて blocked にし、理由と次の操作を残す。複数の対象とプロダクトのリポジトリも扱う。テストと日英のガイドを更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/review-guide.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: 変更
- `cli:docs/specdojo/schemas/v1/pipeline-state.schema.yaml`: 変更
- `cli:src/exec/pipeline-state.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:tests/src/exec/kata-review-stage.integration.test.ts`: 変更
- `cli:tests/src/exec/pipeline-state.test.ts`: 変更
- `cli:src/exec/review-subject.ts`: 追加
- `cli:tests/src/exec/review-subject.test.ts`: 追加
- `cli:tests/src/exec/run/review-subject-recheck.test.ts`: 追加

## 3. 申し送り

- CHANGELOG の文案（不具合修正）: schedule の review の間に対象の文書が変わったとき、runner が内容のハッシュで見つけ、完了を記録せず `changed-during-review` として止めるようにしました。続けるには `exec release` の後に review を最初から実行します（PJR-XFPZ）。
- 保護された設定の変更は要らない。
- 判断: 対象が変わった block には `pipeline_stage` を付けず、`exec resume` で続けられないようにした。exec branch に変更前の内容が残り、古い内容で合格しうるため。
- 判断: 登録簿の post-review は対象に含めていない。job run の review には、出力の変更を検出する既存の処理がある。
- 残る制約: pipeline を使わない review を、統合先が変わった後に同じ worktree で再開した場合、再開より前の変化は見つけられない。
- 英語版のレビューガイドと exec運用ガイドの `source_hash` を今回の日本語版に更新した。更新前の英語版が日本語版の最新に合っていたかは、ハッシュでは確かめていない。
- 作業用の `tmp/xfpz-edit.py` は削除が許可されず worktree に残っている。未使用で commit の対象外のため、worktree の撤去で消してよい。
- executor は親検証に含まれる `npm run typecheck`（cli）を途中で 1 回実行した。その後にもテストを変えたため、親 runner の結果を正とする。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XFPZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XFPZ` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-XFPZ` | merged    | not applicable | `2cd318c292f0eee401afd5d881cae73fdcf90b93` | 2026-12-25T23:21:58.901Z |
| `prj-0001:PJR-XFPZ` | `vscode`   | `develop`               | `exec/prj-0001-PJR-XFPZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T23:21:58.901Z |

<!-- markdownlint-enable MD013 -->
