---
specdojo:
  id: prj-0001:xer-pjr-cj22-20261231t114048z-c4cf82eb
  type: exec-result
  task_id: PJR-CJ22
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CJ22/20261231T114048Z-c4cf82eb/plan.md
  started_at: "2026-12-31T11:40:56.482Z"
  completed_at: "2026-12-31T11:50:55.269Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 統括プロジェクトの question・note 起票を許可し、日英文書と権限の単体テストを更新した。保護された skill の修正文案を個票に記録した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/shared/specdojo-members.ts`: 変更
- `cli:tests/src/shared/specdojo-config.test.ts`: 変更

## 3. 申し送り

- 保護された cli:templates/coordinator/skills/coordinator-orchestrator/SKILL.md の上限の行を次の文案に差し替える: 「上限: 1 日の autopilot の付与は `coordinator.limits.daily_autopilot`（既定 10）まで。起票は 1 日 10 件、`derived_from` の連鎖は 2 段を運用上の目安とする。迷ったら少なめに選ぶ。」設定に存在しないキーとして記述しないため。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CJ22` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CJ22` | `cli`      | `feature/coordinator-ask-b` | `feature/coordinator-question-note-rejected` | merged    | not applicable | `4eaa6b5ddfbd200d35ea3dc1206df4428ee043f4` | 2026-12-31T11:51:32.028Z |
| `prj-0001:PJR-CJ22` | `vscode`   | `develop`                   | `feature/coordinator-question-note-rejected` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T11:51:32.028Z |

<!-- markdownlint-enable MD013 -->
