---
specdojo:
  id: prj-0001:xer-pjr-ax5x-20270101t155101z-16b7a0b7
  type: exec-result
  task_id: PJR-AX5X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AX5X/20270101T155101Z-16b7a0b7/plan.md
  started_at: "2027-01-01T15:51:12.882Z"
  completed_at: "2027-01-01T15:57:56.710Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `bps-routine-required` に実行サイクルからの戻りの受け口 `T-02` を足し、`S-01` から直す流れに入ると書いた。`br-actor-assignment` に register の再開で前回の担当の記録がない場合の規則（`R-07`・`E-11`）と、直接指定の in-place 実行の規則（`R-10`・`E-12`）、判定例 22〜37 を足した。`R-03`・`R-07`・`R-08` を `src/` と照らし、違いと不足を直した。根拠の `src/` のファイルと照合結果は個票の対応結果にある。`status` は変えていない。根拠はコードの読みで、実際の run は動かしていない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-required.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md`: 変更

## 3. 申し送り

- 照合結果: `R-03` は schedule では実装と合い、job は違っていたため直した（2 段になる条件、`--by` の扱い、使われない指名）。`R-07` は指名の優先順と事後レビューが合い、自動選択で起動コマンドを組み立てられない候補がある場合の失敗条件を `R-06`・`E-01` に足した。`R-08` は指名の優先順が合い、`task.analysis` のない command の job に `--reporter-by` を指定すると失敗することを `E-09` に足した。
- 根拠の主なファイル: register の再開は `src/exec/run/register-resume.ts`・`src/exec/run/register-mode.ts`・`src/exec/register-resume.ts`、直接指定の in-place 実行は `src/exec/run/in-place.ts`・`src/exec/plans-storage.ts`・`src/exec/run/agent.ts`。どちらの規則も実装から一意に決まり、新しい未決はない。
- `br-actor-assignment` の「メモ / 将来課題」の 4 点（D-03・D-04）は決めずに残した。この 4 点が決まるまで同書は `ready` にできない。N-02 とほかの D の未決も変えていない。
- 確かめてほしい点: job では、2 段にならない場合の `--executor-by` / `--reporter-by` と、統合前に review する job の `--executor-by` が、エラーも表示もなく無視される（`src/exec/run/job.ts` の `runJobModeUnchecked`・`jobChildArgs`）。文書は今の動きのまま書いた。意図した動きでなければ、別の項目で実装を直す。
- 作業用のファイル `tmp/ax5x/edit.py` が project の worktree に残っている。実行も削除も権限で断られたため、そのままにした。`tmp/` 配下なので commit の対象には入らない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AX5X` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | --------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AX5X` | `cli`      | `develop`          | `feature/fix-recheck-leftovers-routine-actor` | merged    | not applicable | `1db19fda65070cf0a94b42aee54924b22155877e` | 2027-01-01T15:58:31.428Z |
| `prj-0001:PJR-AX5X` | `vscode`   | `develop`          | `feature/fix-recheck-leftovers-routine-actor` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T15:58:31.428Z |

<!-- markdownlint-enable MD013 -->
