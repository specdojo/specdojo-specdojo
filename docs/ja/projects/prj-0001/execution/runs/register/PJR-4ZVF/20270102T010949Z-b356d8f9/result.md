---
specdojo:
  id: prj-0001:xer-pjr-4zvf-20270102t010949z-b356d8f9
  type: exec-result
  task_id: PJR-4ZVF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4ZVF/20270102T010949Z-b356d8f9/plan.md
  started_at: "2027-01-02T01:10:04.010Z"
  completed_at: "2027-01-02T01:37:15.449Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `tasks` の無い `state.json` で `renderActiveEpicsSection` が例外になる問題を直した。同じ読み方のほかの箇所はコードを読んで確かめ、変更不要だった。前の試行の変更はそのまま使っている。直した後のテストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:src/dashboard/action-required.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/dashboard/exec-records.ts`: 変更
- `cli:src/dashboard/messages/en.ts`: 変更
- `cli:src/dashboard/messages/ja.ts`: 変更
- `cli:src/dashboard/shared.ts`: 変更
- `cli:src/dashboard/timeline-build.ts`: 変更
- `cli:src/register/item.ts`: 変更
- `cli:src/shared/run-records.ts`: 変更
- `cli:src/shared/schedule-index.ts`: 変更
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 変更
- `cli:src/dashboard/register-source.ts`: 追加

## 3. 申し送り

- 実行中の epic の節は、`ready.json`・`state.json`・schedule が読めないとき、今までどおり次のタスクや進捗を「なし」または完了 0 件と表示する。欠落は要対応の節に出る。この節にも出すかは、別の項目で決める。
- 動作確認用に作った一時ファイル `cli:tmp/check-4zvf.ts` は、実行も削除も権限で拒否された。中身を `export {};` だけにして残している。`tmp/` 配下なので commit の対象外。task worktree の片付けと一緒に消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4ZVF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4ZVF` | `cli`      | `feature/business-flow-decisions` | `feature/dashboard-show-unreadable-records` | merged    | not applicable | `be33bb70887892421431c2d873c076f259990355` | 2027-01-02T01:37:45.839Z |
| `prj-0001:PJR-4ZVF` | `vscode`   | `develop`                         | `feature/dashboard-show-unreadable-records` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T01:37:45.839Z |

<!-- markdownlint-enable MD013 -->
