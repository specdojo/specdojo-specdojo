---
specdojo:
  id: prj-0001:xer-pjr-7tjr-20261226t065420z-4ccf23fe
  type: exec-result
  task_id: PJR-7TJR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7TJR/20261226T065420Z-4ccf23fe/plan.md
  started_at: "2026-12-26T06:54:31.322Z"
  completed_at: "2026-12-26T07:25:41.721Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示のとおり、cli の src/exec/finalize-gate.ts の APPROVED の正規表現の直前に i18n-exempt の印を足した。ほかの実装は変えていない。check-japanese-literals と finalize-gate の 2 つのテスト（3 ファイル 48 件）が成功した。個票の検証の節に再開後の直しを追記した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/review-guide.md`: 変更
- `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`: 変更
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: 変更
- `cli:docs/ja/specdojo/recipes/exec-human-finalize-recipe.md`: 変更
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/review-completion.ts`: 変更
- `cli:src/exec/review-result-decision.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:tests/src/exec/kata-review-stage.integration.test.ts`: 変更
- `cli:tests/src/exec/review-completion.test.ts`: 変更
- `cli:tests/src/exec/review-result-decision.test.ts`: 変更
- `cli:src/exec/finalize-gate.ts`: 追加
- `cli:tests/src/exec/complete-finalize-gate.test.ts`: 追加
- `cli:tests/src/exec/finalize-gate.test.ts`: 追加

## 3. 申し送り

- cli の `tmp/` に 1 回目の試行の調査用ファイル `debug-later.ts` と `debug-later.test.ts` が残っている（commit とテストの対象外）。人が消す。
- 英語版 4 件の翻訳元ハッシュが直す前の日本語版と一致していたかは未確認。`specdojo index stale-translations` で親か人が確かめる。
- worktree で実行する経路（`src/exec/run/schedule-task.ts`）は実際の `exec run --worktree` では試していない。PJR-S3VZ の 2 回目の試行で確かめる。
- CHANGELOG に書く事項（区分 Changed の 2 件）は個票の対応結果「CHANGELOG に書く事項」にある。保護された設定の変更は要らない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い（npm が script 不在のエラーを返した））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7TJR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7TJR` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-7TJR` | merged    | not applicable | `276ea127ff041afde2f3fe9ea9b4aefb60f2c001` | 2026-12-26T07:26:25.082Z |
| `prj-0001:PJR-7TJR` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-7TJR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T07:26:25.082Z |

<!-- markdownlint-enable MD013 -->
