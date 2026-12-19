---
specdojo:
  id: prj-0001:xer-pjr-6cey-20261219t144536z-728934c8
  type: exec-result
  task_id: PJR-6CEY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6CEY/20261219T144536Z-728934c8/plan.md
  started_at: "2026-12-19T14:45:44.584Z"
  completed_at: "2026-12-19T14:51:30.676Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- ダッシュボードの全体計画ガントチャートの節・図の生成・出力一覧の 1 件・図専用の関数を外し、古い図を消す処理を足した。テストと command-reference を直し、個票の対応結果に CHANGELOG 文案を書いた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/dashboard/dashboard-timeline.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:tests/src/dashboard/dashboard.test.ts`: 変更
- `cli:tests/src/dashboard/epic-plan.test.ts`: 変更
- `cli:tests/src/register/track-domains.test.ts`: 変更

## 3. 申し送り

- 統合の後、オーケストレーターが直した版の specdojo で引数なしの `specdojo build` を流し、続けて `specdojo-docs-site build .` が通ることを確かめる（個票の完了条件）。
- `CHANGELOG.md` は変えていない。個票の対応結果「CHANGELOG に書く事項」の文案（変更: ダッシュボードの全体計画ガントチャートを外した。epic の期間は epic の表、track ごとの予定は schedule のガントで見る。`dashboard` は experimental）を 0.19.1 の変更履歴に使う。
- 個票の「3. 影響範囲」と「6. 関連ドキュメント」の `_TODO_` は残っている（完了条件の範囲外のため未記入）。
- `cli:tests/src/register/track-domains.test.ts` のテスト名 `dashboard writes the epic Gantt and catalog-scaffold ...` は内容と合わなくなったが、直していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6CEY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6CEY` | `cli`      | `feature/prj-0001/dashboard-remove-gantt` | `exec/prj-0001-PJR-6CEY` | merged    | not applicable | `3b2a180b1b525f47a98d5956d52ddb8ab0169cba` | 2026-12-19T15:00:04.815Z |
| `prj-0001:PJR-6CEY` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-6CEY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-19T15:00:04.815Z |

<!-- markdownlint-enable MD013 -->
