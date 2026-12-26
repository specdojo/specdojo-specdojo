---
specdojo:
  id: prj-0001:xer-pjr-nm1q-20261226t072822z-da52ab7d
  type: exec-result
  task_id: PJR-NM1Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NM1Q/20261226T072822Z-da52ab7d/plan.md
  started_at: "2026-12-26T07:28:33.882Z"
  completed_at: "2026-12-26T08:05:02.833Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた ESLint のエラー 1 件を、`cli:tests/src/exec/run/spawn-complete.test.ts` の型の読み込みを先頭の `import type` に直して解消した。今回の変更はこのファイルだけ。`exec complete` の担当の照合、人のタスクの代行に理由を求める動き、テスト、日英の文書、BAC-09、個票は前回の実行の内容のまま。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/exec/run/mode-shared.ts`: 変更
- `cli:src/register/owner-mismatch.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/exec/completion-owner.ts`: 追加
- `cli:tests/src/exec/completion-owner.test.ts`: 追加
- `cli:tests/src/exec/run/spawn-complete.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（追加）: `exec complete` は、`--by` の主体が担当のロールを名簿で持たないとき、警告を出します。記録は止めません。意図した記録では `--allow-owner-mismatch` を付けると、警告を出さず、event に残します（PJR-NM1Q）。
- CHANGELOG に書く事項（変更）: `execution: human` のタスクを agent または予約 actor の名前で `exec complete` するときは、`--msg` の理由が必須になりました。理由が無ければ記録せずに終了コード 1 で止まります（PJR-NM1Q）。
- 確認してほしい判断: BAC-09 は決定（案 B）に合わせて C-09〜C-11 を足し、確認状況を「確認済み」にした。人が行うタスクの着手（`exec claim`）は決定の範囲に無いため照合していない。
- 保護された設定の変更は不要。
- project の worktree の `tmp/nm1q-docs.py` は、前回の実行が残した未使用の作業用ファイル。commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NM1Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NM1Q` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-NM1Q` | merged    | not applicable | `171cb405b52993400ca993055d3c5edbf7763da0` | 2026-12-26T08:05:46.342Z |
| `prj-0001:PJR-NM1Q` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-NM1Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T08:05:46.342Z |

<!-- markdownlint-enable MD013 -->
