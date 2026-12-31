---
specdojo:
  id: prj-0001:xer-pjr-4qft-20261231t073850z-a605c8af
  type: exec-result
  task_id: PJR-4QFT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4QFT/20261231T073850Z-a605c8af/plan.md
  started_at: "2026-12-31T07:38:59.505Z"
  completed_at: "2026-12-31T08:01:36.509Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- --project を省いたとき、`SPECDOJO_PROJECT` と `current_project` の間で今のブランチの名前から project を選ぶようにした。選ぶ処理は cli/src/shared/project-selection.ts に集約し、--project を受ける各コマンドを置き換えた。単体テストと実物の Git を使う結合テストを追加し、設定リファレンス・コマンドリファレンス・ガイドを日英の両方で更新した。個票に決定と理由、別の選び方が残る箇所、CHANGELOG の文案、保護された設定の文案を記載した。build は成功。追加したテストは executor では実行しておらず、ビルドした CLI の実行による動作確認もしていないため、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/`: 4 件（変更 4 件）
- `cli:docs/en/specdojo/references/`: 5 件（変更 5 件）
- `cli:docs/ja/product/040-system-design/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/guides/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/references/`: 5 件（変更 5 件）
- `cli:docs/specdojo/schemas/v1/`: 1 件（変更 1 件）
- `cli:src/build/`: 1 件（変更 1 件）
- `cli:src/catalog/`: 1 件（変更 1 件）
- `cli:src/dashboard/`: 2 件（変更 2 件）
- `cli:src/deliverable/`: 1 件（変更 1 件）
- `cli:src/exec/`: 7 件（変更 7 件）
- `cli:src/exec/run/`: 1 件（変更 1 件）
- `cli:src/git/`: 3 件（変更 3 件）
- `cli:src/grade/`: 2 件（変更 2 件）
- `cli:src/init/`: 1 件（変更 1 件）
- `cli:src/job/`: 1 件（変更 1 件）
- `cli:src/kata/`: 1 件（変更 1 件）
- `cli:src/migrations/`: 4 件（変更 4 件）
- `cli:src/notice/`: 1 件（変更 1 件）
- `cli:src/orchestrator/`: 3 件（変更 3 件）
- `cli:src/project/`: 1 件（変更 1 件）
- `cli:src/register/`: 2 件（変更 2 件）
- `cli:src/routine/`: 1 件（変更 1 件）
- `cli:src/schedule/`: 1 件（変更 1 件）
- `cli:src/shared/`: 8 件（変更 7 件、追加 1 件）
- `cli:src/trace/`: 2 件（変更 2 件）
- `cli:src/watch/`: 1 件（変更 1 件）
- `cli:tests/src/shared/`: 3 件（変更 2 件、追加 1 件）
- `cli:tools/grade/`: 2 件（変更 2 件）

## 3. 申し送り

- 保護された設定のため未変更: cli/.agents/specdojo-orchestrator.agent.md の「プロジェクトの解決順序」で、2. 環境変数 `SPECDOJO_PROJECT` と `current_project` の間に「3. 今のブランチの名前（`integration_branch` との一致、または `project/&lt;id&gt;/`・`feature/&lt;id&gt;/`・`exec/&lt;id&gt;-` で始まる名前。複数の project が共有する統合ブランチからは決めない）」を足し、以降の番号を繰り下げる。冒頭の「通常は `current_project` を使う。」は「project のブランチで作業していれば、その project が選ばれる。」に直す。そこから作る各 provider の写しと template も作り直す。全文の文案は個票の「保護された設定の文案」にある。
- CHANGELOG.md は未変更。文案（移行の注意 1 件、変更 2 件）は個票の「CHANGELOG に書く事項」にある。
- 作業用の project/tmp/edit.py が、削除の許可が下りず残っている。Git の管理外で commit には入らない。手で削除してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4QFT` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                 | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------- | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4QFT` | `cli`      | `feature/select-project-by-branch` | `feature/project-from-branch` | merged    | not applicable | `7061eedad3d285e9012a2a691aa6bd4839141d71` | 2026-12-31T08:02:08.177Z |
| `prj-0001:PJR-4QFT` | `vscode`   | `develop`                          | `feature/project-from-branch` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T08:02:08.177Z |

<!-- markdownlint-enable MD013 -->
