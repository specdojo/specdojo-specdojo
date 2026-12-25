---
specdojo:
  id: prj-0001:xer-pjr-r5g2-20261225t033706z-646b7cee
  type: exec-result
  task_id: PJR-R5G2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R5G2/20261225T033706Z-646b7cee/plan.md
  started_at: "2026-12-25T03:37:20.212Z"
  completed_at: "2026-12-25T03:45:55.577Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- ダッシュボードの「Grade」の集計から、いま `status: deprecated` の型の結果を外し、外した件数だけを 1 行で表示するようにした。判定は `grade` の `isDeprecatedDocument` を共用する。テスト 4 件と日英の文書を足し、個票に結果を書いた。prj-0001 の実物の採点の結果での表示は確かめていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/dashboard/messages/en.ts`: 変更
- `cli:src/dashboard/messages/ja.ts`: 変更
- `cli:src/grade/target-discovery.ts`: 変更
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 変更

## 3. 申し送り

- 統合の後に `build --only dashboard --project prj-0001` を流し、`atc-index-sample`・`atc-sample`・`imp-test-sample` が「Grade」の章に出ないことと、外した件数の行が出ることを確かめる。executor の環境では開発版の実行に承認が要り、実物の採点の結果では確かめていない。
- `docs:build` は統合の後にオーケストレーターが確かめる。
- CHANGELOG に書く事項（区分: 変更）: ダッシュボードの「Grade」の集計（verdict 別件数・要再確認・点の低い 5 件・全体の表）から、非推奨（`status: deprecated`）の型の結果を外し、外した件数だけを表示するようにしました。保存済みの採点の結果は変わりません（PJR-R5G2）。
- 使い捨ての確認用スクリプト `tmp/r5g2-check.mts` が project の worktree に残っている（削除に承認が要ったため）。`tmp/` は commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）
- 人の確認が必要: `specdojo build --only dashboard --project prj-0001`（統合の後に実物の採点の結果で、非推奨の型が「Grade」の章に出ないことと、外した件数の行を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-R5G2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-R5G2` | `cli`      | `feature/after-1225-small` | `exec/prj-0001-PJR-R5G2` | merged    | not applicable | `dcfd8221547c6ca50b0ffd3af528a9d6121a8040` | 2026-12-25T03:46:39.926Z |
| `prj-0001:PJR-R5G2` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-R5G2` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T03:46:39.926Z |

<!-- markdownlint-enable MD013 -->
