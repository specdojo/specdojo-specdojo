---
specdojo:
  id: prj-0001:xer-pjr-ac7b-20261225t223834z-ae60378d
  type: exec-result
  task_id: PJR-AC7B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AC7B/20261225T223834Z-ae60378d/plan.md
  started_at: "2026-12-25T22:38:45.955Z"
  completed_at: "2026-12-25T22:57:08.344Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `--resume-from executor` は、変更の無いプロダクトと `branch-only` のプロダクトを統合済みに数えず、未統合の run を executor からやり直せるようにした。実際に取り込み済みのプロダクトがある run は、記録が `pending` のままでも Git の状態で確かめて断る。統合テスト、日英のガイド、個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:src/exec/pipeline-state.ts`: 変更
- `cli:src/exec/register-resume.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/integration-resume.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:tests/src/exec/pipeline-state.test.ts`: 変更
- `cli:tests/src/exec/register-resume.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-repos.integration.test.ts`: 追加
- `cli:tests/src/exec/register-resume-from-integration-repos.integration.test.ts`: 追加

## 3. 申し送り

- 残課題: プロダクトの merge の直後に落ちた run を `--resume` で完了すると、再開前の取り込みで exec branch が統合先まで早送りされ、merge 済みのプロダクトが `unchanged` と記録される。取り込んだ内容は失われないが、記録と trace は実際と食い違う。統合だけの再開の動きを変えない完了条件があるため扱わなかった。別の項目で対応するかを判断する。
- 判断の理由: 上の早送りの後も executor へ戻すのを断れるよう、exec branch の reflog に残る以前の先端で統合済みかを見分けた。reflog を無効にしたリポジトリでは、この場合だけ見分けられない。
- CHANGELOG に書く事項（区分: Fixed）: `repos` を宣言した project で、変更の無いプロダクトや `branch-only` のプロダクトがあると、何も統合していない run でも `--resume-from executor` が断られる不具合を直した。プロダクトの merge の直後に止まった run は、記録が `pending` のままでも Git の状態で確かめて断る。
- 保護された設定の変更: なし。
- 作業用の `tmp/ac7b.py`、`tmp/it.log`、`tmp/ut.log` は、削除コマンドが承認待ちになったため project の worktree の `tmp/` に残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が存在しない（実行すると Missing script になる）。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AC7B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AC7B` | `cli`      | `feature/day-1226-code` | `exec/prj-0001-PJR-AC7B` | merged    | not applicable | `8efdc962a207eaad0f15a11cc27a6dad1906fd30` | 2026-12-25T22:57:52.161Z |
| `prj-0001:PJR-AC7B` | `vscode`   | `develop`               | `exec/prj-0001-PJR-AC7B` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T22:57:52.161Z |

<!-- markdownlint-enable MD013 -->
