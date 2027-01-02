---
specdojo:
  id: prj-0001:xer-pjr-e29h-20270102t025840z-0478170a
  type: exec-result
  task_id: PJR-E29H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-E29H/20270102T025840Z-0478170a/plan.md
  started_at: "2027-01-02T02:58:49.536Z"
  completed_at: "2027-01-02T03:05:51.197Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-4CHX の指摘 F-01〜F-19 を `specdojo-cli` の状態定義 5 文書とコード定義 3 文書に反映し、個票に指摘ごとの対応表を書いた。J-01〜J-03 は決めずに残し、文書と型の `status`、`ready` の文書、`src/`、schema は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-exec-mode.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-register-type.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-routine-action-kind.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更

## 3. 申し送り

- PJR-4CHX の J-01（登録操作が個票の `status` を変える動きの位置づけ）と J-02（再開した個票の `status` を戻すか）は、`stsd-deliverable` と `stsd-register-entry` に `_UNDECIDED_` で残した。決める人は PO、決める時機はこの 2 文書を `ready` にする前。決まったら両文書の当面の扱いと未決を直す。
- J-03（`stsd-register-entry` の `M-01` の起票）は決めずに残した。
- F-19 の照合（どの遷移にテストが無いか）は別の項目で行う。本文は未照合の遷移があると分かる形に直した。
- 対象外の `cdsd-execution` の `based_on` にも、F-06 と同じく実在しない `prj-0001:bdd-*` の ID が 7 件ある。この項目では直していない。
- 作業用の空ファイル `tmp/e29h.py` が worktree に残っている（削除のコマンドが許可されなかった）。`tmp/` は commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-E29H` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-E29H` | `cli`      | `feature/acceptance-checks` | `feature/fix-data-model-1` | merged    | not applicable | `91494df13f1ae6dc68c79f073bd16ad41c393145` | 2027-01-02T03:06:27.077Z |
| `prj-0001:PJR-E29H` | `vscode`   | `develop`                   | `feature/fix-data-model-1` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T03:06:27.077Z |

<!-- markdownlint-enable MD013 -->
