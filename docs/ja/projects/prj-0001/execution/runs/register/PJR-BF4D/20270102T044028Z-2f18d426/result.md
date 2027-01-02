---
specdojo:
  id: prj-0001:xer-pjr-bf4d-20270102t044028z-2f18d426
  type: exec-result
  task_id: PJR-BF4D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BF4D/20270102T044028Z-2f18d426/plan.md
  started_at: "2027-01-02T04:40:41.217Z"
  completed_at: "2027-01-02T04:49:37.742Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-69MN の決定 1・2・4・6 を cli の業務文書 12 件と review-guide（日本語・英語）に反映し、個票の作業内容と対応結果を更新した。決定 5 は反映済みだった。文書の status・型・schema・実装は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/review-guide.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-derived-view.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-evidence.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-operations-config.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-register-entry.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-report-record.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-schedule-track.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-sharing.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-task-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-review-verdict.md`: 変更
- `cli:docs/ja/specdojo/guides/review-guide.md`: 変更

## 3. 申し送り

- 同じ形の辞書として、完了条件に名前のない `bdd-schedule-track`（計画タスク・マイルストーンに `project_id`）と `bdd-operations-config`（人間メンバーに `project_id`、共通実行設定の中の 3 つに `file_path`）の `key_fields` も直した。
- 検証結果のキーは、executor が同じコマンドを重ねて申告した行を区別しない。実装が重複を除かないためで、`bdd-exec-evidence` にそのまま書いた。
- `br-review-verdict` では、review の担当が verdict を選ぶ順（`R-01` が先）は review plan の共通規約と同じなので変えず、runner が記録の後に調べる順を別の節に書いた。
- 作業用の `tmp/bf4d/apply.py` が project の worktree に残っている（未使用。削除のコマンドが許可されなかった）。commit の対象外なので、worktree の片付けで消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BF4D` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BF4D` | `cli`      | `feature/acceptance-checks` | `feature/apply-data-model-decisions` | merged    | not applicable | `a6ae6e2043e27d42874659e23ab8455506584879` | 2027-01-02T04:50:09.047Z |
| `prj-0001:PJR-BF4D` | `vscode`   | `develop`                   | `feature/apply-data-model-decisions` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T04:50:09.047Z |

<!-- markdownlint-enable MD013 -->
