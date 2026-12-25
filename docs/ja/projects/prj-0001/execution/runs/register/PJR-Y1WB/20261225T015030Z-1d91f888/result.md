---
specdojo:
  id: prj-0001:xer-pjr-y1wb-20261225t015030z-1d91f888
  type: exec-result
  task_id: PJR-Y1WB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Y1WB/20261225T015030Z-1d91f888/plan.md
  started_at: "2026-12-25T01:50:39.653Z"
  completed_at: "2026-12-25T02:03:49.465Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 非推奨の課題ログ・決定記録への参照をプロジェクト登録簿の項目に改め、bps の型の補充の例を「販売可能数が補充基準（発注点）を下回った」にそろえた。検索で見つかった同じ種類の残りも含め、sample 13・rulebook 24・recipe 4 の 41 組（日英 82 ファイル）と docs/en/translated-from.yaml、個票の作業内容と対応結果を更新した。古い翻訳は 0 件。status・実装・保護された設定・CHANGELOG.md・非推奨の文書は変えていない。

## 2. 変更ファイル

- `cli:docs/en/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/recipes/`: 4 件（変更 4 件）
- `cli:docs/en/specdojo/rulebooks/`: 24 件（変更 24 件）
- `cli:docs/en/specdojo/samples/`: 13 件（変更 13 件）
- `cli:docs/ja/specdojo/recipes/`: 4 件（変更 4 件）
- `cli:docs/ja/specdojo/rulebooks/`: 24 件（変更 24 件）
- `cli:docs/ja/specdojo/samples/`: 13 件（変更 13 件）

## 3. 申し送り

- 指定の 4 完成例と bps の型 2 件のほか、検索で見つかった同じ種類の残り（`dec-*` を記録先にする非機能要件の型など）も完了条件に従って直したため、変更は 41 組に広がった
- sysd-index・nfr-index の見出しや一覧の略称 DEC は、型の決まりの変更になるため残した。改めるかは別に判断が要る
- docs:build と採点は統合の後にオーケストレーターが確かめる
- 未実行の作業用スクリプト tmp/y1wb/edit.py が project worktree に残っている（削除に承認が要るため。commit 対象外）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Y1WB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Y1WB` | `cli`      | `feature/regrade-1225-fixes` | `exec/prj-0001-PJR-Y1WB` | merged    | not applicable | `a73616f67152c700906871411d4039375710683c` | 2026-12-25T02:04:32.940Z |
| `prj-0001:PJR-Y1WB` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-Y1WB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T02:04:32.940Z |

<!-- markdownlint-enable MD013 -->
