---
specdojo:
  id: prj-0001:xer-pjr-h908-20261231t080819z-c3158b8b
  type: exec-result
  task_id: PJR-H908
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H908/20261231T080819Z-c3158b8b/plan.md
  started_at: "2026-12-31T08:08:30.641Z"
  completed_at: "2026-12-31T08:43:06.859Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- すでにある設定に project を足す project add と、統合ブランチ・作業ツリー・ロール定義・人の名簿・登録簿を用意する project prepare は、前回の実装のまま変えていない。再開した回では、直した案内の文を、前に見ていなかったほかの案内とあわせて一時のリポジトリで日本語と英語の両方で表示し、値の抜けや崩れが無いことを確かめた。直した 3 か所のうち 2 か所（ニックネームの食い違い、sync の案内）は前回のログとの比較で特定でき、残る 1 か所は特定できなかった。register branch-push の案内は、実装を読んで動きと合うことを確かめた（コマンドは実行していない）。今回の変更は個票の記述の更新だけである。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/project/command.ts`: 変更
- `cli:src/shared/local-user-config.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/shared/local-user-config.test.ts`: 変更
- `cli:src/init/project-files.ts`: 追加
- `cli:src/project/add.ts`: 追加
- `cli:src/project/messages/en.ts`: 追加
- `cli:src/project/messages/index.ts`: 追加
- `cli:src/project/messages/ja.ts`: 追加
- `cli:src/project/prepare.ts`: 追加
- `cli:tests/src/project/add.test.ts`: 追加
- `cli:tests/src/project/project-setup.integration.test.ts`: 追加

## 3. 申し送り

- 保護された設定の変更は要らない。
- オーケストレーターの本文と onboarding の skill は、まだ `project add` と `project prepare` を案内しない。案内するかは PJR-T9Q7 の続きで決める。
- 使い捨てのファイルは削除に承認が要り、残っている。どれも commit の対象外: project の `tmp/show-messages.mjs`・`tmp/flow.log`・`tmp/refactor.py`、cli の `tmp/flow.scratch.ts`・`tmp/scratch.config.ts`。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H908` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H908` | `cli`      | `feature/onboarding-coordinator` | `feature/project-add-prepare` | merged    | not applicable | `a428f4fed9b0ec23378139d0a12970da2c961eb2` | 2026-12-31T08:43:35.540Z |
| `prj-0001:PJR-H908` | `vscode`   | `develop`                        | `feature/project-add-prepare` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T08:43:35.540Z |

<!-- markdownlint-enable MD013 -->
