---
specdojo:
  id: prj-0001:xer-pjr-2yg1-20261228t172852z-c22f38a5
  type: exec-result
  task_id: PJR-2YG1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2YG1/20261228T172852Z-c22f38a5/plan.md
  started_at: "2026-12-28T17:29:06.838Z"
  completed_at: "2026-12-28T18:01:55.348Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた 2 か所を直した。共通の準備は Vitest の外で読み込んでも落ちず、`exit` と `afterAll` で一時の設定を片付ける。`plans-generated-kata.test.ts` はテストの置き場に `.git` を置いた。対象の unit 25 件と integration 6 件が通った。

## 2. 変更ファイル

- `cli:tests/setup/git-environment.ts`: 変更
- `cli:tests/src/exec/plans-generated-kata.test.ts`: 変更
- `cli:tests/src/shared/git-environment-isolation.test.ts`: 変更
- `cli:tests/fixtures/real-project-isolation/register-commit.probe.ts`: 追加
- `cli:tests/repo/real-project-isolation.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: なし（テストの隔離のみ）。
- `cli:tests/src/exec/plans.test.ts` など、目印の無い一時ディレクトリで plan を作って読み戻すテストがほかにもあり、`plans-generated-kata.test.ts` と同じ揺れが起きうる。この項目の範囲の外のため直していない。次のアクション: 別の項目で、テストの置き場に `.git` を置く直しをまとめて行うか決める。
- `cli:.github/instructions/vitest.instructions.md` は、共通の準備が `SPECDOJO_REPO_` で始まる変数を除くとだけ書いている。変更の案: 「`SPECDOJO_` で始まる変数は `tests/setup/git-environment.ts` の `KEPT_SPECDOJO_VARIABLES` に挙げたもの以外をすべて除き、Git のグローバルの設定は空の一時ファイルへ向ける」に改める。
- `_ASSUMPTION_:` PJR-YH30 で出た 2 回の警告は `sync-lock-batch` と `sync-worktree-root` のテストから出たと見ている。元の記録に警告の全文が無く、1 対 1 の対応は確かめられない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2YG1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2YG1` | `cli`      | `feature/next-0230` | `feature/tests-isolate-from-real-project` | merged    | not applicable | `1e6c47443788e71f9035cead2ae5211f785934de` | 2026-12-28T18:02:27.735Z |
| `prj-0001:PJR-2YG1` | `vscode`   | `develop`           | `feature/tests-isolate-from-real-project` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T18:02:27.735Z |

<!-- markdownlint-enable MD013 -->
