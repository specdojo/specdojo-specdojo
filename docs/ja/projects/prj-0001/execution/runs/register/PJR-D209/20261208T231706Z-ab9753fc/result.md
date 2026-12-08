---
specdojo:
  id: prj-0001:xer-pjr-d209-20261208t231706z-ab9753fc
  type: exec-result
  task_id: PJR-D209
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-D209/20261208T231706Z-ab9753fc/plan.md
  started_at: "2026-12-08T23:17:12.635Z"
  completed_at: "2026-12-08T23:28:57.190Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- npm link の依存を npm ci の後に link 先の公開ファイル一式の実体コピーで worktree へ引き継ぐ処理（依存の突き合わせ、copy-on-write と普通の複写への戻り、ログ、設定 `run.inherit_linked_dependencies` 既定 true）を実装した。specdojo:&lt;path&gt; の絶対パスへの後戻りを、中身の比較と本文の埋め込みに替えた。単体テスト・ガイド・設定リファレンス・schema・個票の対応結果を更新した。作業内容 6（統合後の実地の run）はオーケストレーターの担当として open のまま。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/exec/worktree.ts`: 変更
- `cli:src/shared/package-paths.ts`: 変更
- `cli:src/shared/plan-conventions.ts`: 変更
- `cli:src/shared/plan-templates.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/src/exec/plan-conventions.test.ts`: 変更
- `cli:tests/src/shared/package-paths.test.ts`: 変更
- `cli:src/exec/worktree-linked-deps.ts`: 追加
- `cli:tests/src/exec/worktree-linked-deps.test.ts`: 追加

## 3. 申し送り

- 作業内容 6（オーケストレーター）: 統合の後に dist を作り直し、specdojo-specdojo から --worktree の run を 1 件流す。worktree の `node_modules/specdojo` が実体のディレクトリであること、run のログに `Inherited linked dependency: specdojo` が出ること、agent への文面のテンプレートのパスが `node_modules/specdojo/...` であることを確かめる。
- `npm pack --dry-run --json --ignore-scripts` は executor の sandbox では許可が出ず流せなかった。単体テストではファイル一覧を差し替えた。実地の run で実際の一覧（dist・docs が入ること）を確かめる。
- 引き継ぎは --ignore-scripts のため link 先の prepack（build）を流さない。link 先の dist は事前に作り直しておく前提である。
- 残課題: 同じタスクで依存のリポジトリにも worktree を作った場合でも、その worktree の途中の変更は写しに反映しない（exec worktree運用ガイドと個票の残課題に記載済み）。
- 本文の埋め込み時は参照が `specdojo:&lt;path&gt;` 表記のまま残る。schema 検査のコマンドで使うときは、本文を tmp/ に書き出してそのパスを使うよう文面で案内している。
- CHANGELOG.md は変えていない。区分と行の文案は個票の「CHANGELOG に書く事項」に記載した（Added と Changed の 2 行）。
- 適用外の検証: `npm run validate:history-links`（The changed history file (the ticket) is in the project repository, whose package.json does not define validate:history-links.）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-D209` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-D209` | `cli`      | `feature/worktree-inherit-npm-link` | `exec/prj-0001-PJR-D209` | merged    | not applicable | `850eb66e3db411781b09443a7e45939f482cb80b` | 2026-12-08T23:35:27.955Z |
| `prj-0001:PJR-D209` | `vscode`   | `develop`                           | `exec/prj-0001-PJR-D209` | unchanged | not applicable | not applicable (no changes)                | 2026-12-08T23:35:27.955Z |

<!-- markdownlint-enable MD013 -->
