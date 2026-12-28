---
specdojo:
  id: prj-0001:xer-pjr-kqaa-20261228t193506z-869b7651
  type: exec-result
  task_id: PJR-KQAA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KQAA/20261228T193506Z-869b7651/plan.md
  started_at: "2026-12-28T19:35:20.778Z"
  completed_at: "2026-12-28T20:30:14.026Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 競合した個票の統合で知らない欄が個票に入るようにし、宣言したリポジトリに実在するパスを枝の名前とみなさないようにした。関連する単体テスト181件と、worktree-ops・change-scope の統合テスト93件が成功した。個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:src/register/event-merge.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更
- `cli:tests/src/register/events-unknown-fields.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 競合した個票の統合で未知の欄を保持し、別リポジトリに実在するパスを枝名として除外しない。
- 統合先の個票に同名の欄がない未知の欄は、記帳の文字列だけでは値の型や削除の意味を特定できないため、推測せず exec 側の個票を維持する。
- 全件のテストと lint は親の検証で確かめる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KQAA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                     | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KQAA` | `cli`      | `hotfix/0.22.4`    | `feature/unknown-field-merge-and-ref-path-gaps` | merged    | not applicable | `70fc63b603060946fe7c3ea583f763b58b310482` | 2026-12-28T20:30:41.837Z |
| `prj-0001:PJR-KQAA` | `vscode`   | `develop`          | `feature/unknown-field-merge-and-ref-path-gaps` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T20:30:41.837Z |

<!-- markdownlint-enable MD013 -->
