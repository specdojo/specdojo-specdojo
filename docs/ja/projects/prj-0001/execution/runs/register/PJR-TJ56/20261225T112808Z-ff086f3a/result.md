---
specdojo:
  id: prj-0001:xer-pjr-tj56-20261225t112808z-ff086f3a
  type: exec-result
  task_id: PJR-TJ56
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TJ56/20261225T112808Z-ff086f3a/plan.md
  started_at: "2026-12-25T11:28:18.225Z"
  completed_at: "2026-12-25T11:40:35.854Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 統合の段で止まり、どのリポジトリも統合していない register の run を、`--resume --resume-from executor` で executor からやり直せるようにした。統合済み・一部統合済み・merge 済み・merge の途中の場合は、register の遷移の前に理由と次の操作を示して断る。判定は schedule と共通にし、回帰テストと日英の文書をそろえた。型検査・lint・テストは親の検証に委ね、足したテストは executor では未実行。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/register-resume.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/register-command.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:tests/src/exec/register-resume-register-sync.integration.test.ts`: 変更
- `cli:tests/src/exec/register-resume.test.ts`: 変更
- `cli:src/exec/run/integration-resume.ts`: 追加
- `cli:tests/src/exec/register-resume-from-integration.integration.test.ts`: 追加

## 3. 申し送り

- 足した単体テストと統合テストは、親の検証の対象のため executor では一度も実行していない。親の検証の結果で確かめる。
- 実際の run での確かめ（統合の段で止まった register の run を `--resume-from executor` で戻す）と `docs:build` は、統合の後にオーケストレーターが行う。
- 残課題: merge で止まった run では、前の試行の成果が exec ブランチに commit 済みで、再開後の「累積の差分」（未 commit の変更）に出ない。再開した executor が変えなかった対象は、理由付きの `unchanged` と報告しないと未完了として止まる。schedule でも同じ既存の決まりのため、変えていない。
- CHANGELOG に書く事項（Fixed）: `exec run --register &lt;ID&gt; --worktree --resume --resume-from executor` が、統合の段で止まってどのリポジトリも統合していない run を受け付けるようにした。worktree の成果を保ったまま executor からやり直す。統合済み・一部統合済みの run と、worktree が merge の途中の run は、次の操作を示して断る。
- 判断が要るもの: なし。保護された設定の変更: なし。
- 作業用の `tmp/edit.py`（使わなかった編集スクリプト）が、削除に承認が要るため project の worktree に残っている。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script がない。）
- 人の確認が必要: `統合の段で止まった register の run を実際の agent で executor から再開する`（実際の agent の起動が要るため、統合の後にオーケストレーターが確かめる。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TJ56` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TJ56` | `cli`      | `feature/fixes-1225-impl` | `exec/prj-0001-PJR-TJ56` | merged    | not applicable | `204ee77d400e0be92e81d19204b7ac6a517d315d` | 2026-12-25T11:41:22.447Z |
| `prj-0001:PJR-TJ56` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-TJ56` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T11:41:22.447Z |

<!-- markdownlint-enable MD013 -->
