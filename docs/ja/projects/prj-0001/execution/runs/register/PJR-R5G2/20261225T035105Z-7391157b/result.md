---
specdojo:
  id: prj-0001:xer-pjr-r5g2-20261225t035105z-7391157b
  type: exec-result
  task_id: PJR-R5G2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R5G2/20261225T035105Z-7391157b/plan.md
  started_at: "2026-12-25T03:51:18.204Z"
  completed_at: "2026-12-25T04:02:03.526Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- ダッシュボードの「Grade」の集計から、記録の `target` に関係なく、型の置き場（rulebooks・recipes・samples・templates）にある非推奨の文書の結果を外した。置き場の外の非推奨の成果物は集計に残る。置き場の判定は `gradeKataDirectory` として切り出し、`grade` と共用した。変更ファイル: cli:src/grade/targets.ts、cli:src/dashboard/dashboard.ts、cli:tests/src/dashboard/dashboard-locale.test.ts、cli:docs/ja/specdojo/references/command-reference-deliverables.md、cli:docs/en/specdojo/references/command-reference-deliverables.md、個票 pjr-r5g2-dashboard-exclude-deprecated-kata.md。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/grade/targets.ts`: 変更
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 変更

## 3. 申し送り

- prj-0001 の実物の採点の結果では、直した版のダッシュボードを作って確かめていない（開発版の実行に承認が要ったため）。統合の後に `build --only dashboard --project prj-0001` を流し、`atc-index-sample`・`atc-sample`・`imp-test-sample` が「Grade」の章に出ないことと、外した件数の行を確かめる。検索での突き合わせによる見込みは 43 件（`target` が `kata` と `deliverable` の合計）。
- 再現するテスト: 2 回目は、`target` が `deliverable` の非推奨の型（4 つの置き場）が外れるテストを足し、直す前に落ちて直した後に通った。置き場の外の非推奨のガイドが残ることの確認も足した（直す前から通る）。
- 型の置き場は、`grade` が型として扱う rulebooks・recipes・samples・templates の 4 つとした。guides・standards の非推奨の文書は成果物として集計に残る。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」に区分「変更」で文案を書いた。`CHANGELOG.md` は変えていない。
- `docs:build` は、統合の後にオーケストレーターが確かめる。
- 確認用に作った `tmp/r5g2-check.ts` は、削除に承認が要ったため project の worktree に残っている（commit の対象外）。不要なので削除してよい。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-R5G2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-R5G2` | `cli`      | `feature/after-1225-small-2` | `exec/prj-0001-PJR-R5G2` | merged    | not applicable | `49ea9a8fb4535bdbf419d7322e293075a417206c` | 2026-12-25T04:02:47.358Z |
| `prj-0001:PJR-R5G2` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-R5G2` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T04:02:47.358Z |

<!-- markdownlint-enable MD013 -->
