---
specdojo:
  id: prj-0001:xer-pjr-c7xk-20261221t134053z-0554138e
  type: exec-result
  task_id: PJR-C7XK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C7XK/20261221T134053Z-0554138e/plan.md
  started_at: "2026-12-21T13:42:56.448Z"
  completed_at: "2026-12-21T14:22:24.647Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- プロダクトリポジトリへの統合の commit でも `pipeline.commit_hook_skips` に従い、親の検証で通った検査と同じ hook を外すようにした（register と schedule の run で共通の `productCommitHooks`）。
- `covered_by` のラベルのリポジトリと commit 先が一致する要素だけを効かせ、別のリポジトリの検証では hook を外さない。設定の変更なしで `cli` に効く。
- 親の検証の前の内容の指紋を evidence の `content_fingerprint` に記録し、commit の直前の内容と違えば hook を流す。
- 統合テスト `product-commit-hooks.integration.test.ts` を足し、単体テストと 2 リポジトリの E2E を広げた。
- `exec-config-guide.md`、`sysd-agent-settings.md`、schema 2 件、個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更
- `cli:src/exec/commit-hook-skips.ts`: 変更
- `cli:src/exec/evidence.ts`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/repo-integration-git.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/schedule-integrate.ts`: 変更
- `cli:tests/src/exec/commit-hook-skips.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-two-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/product-commit-hooks.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（変更）: `pipeline.commit_hook_skips` がプロダクトリポジトリへの統合の commit にも効く。`&lt;repo&gt;:&lt;id&gt;` のラベルはそのプロダクトの commit に、`&lt;id&gt;` は project の commit にだけ効く。複数のリポジトリのラベルを混ぜた要素は、どの hook も外さなくなった。
- CHANGELOG に書く事項（追加）: 親の検証の evidence に `content_fingerprint` を記録し、検証の後に内容が変わったプロダクトの commit では hook を外さない。同じ名前の hook をリポジトリごとに書ける。
- 保護された設定（`.specdojo/exec-defaults.yaml`・`lefthook.yml`）の変更は要らない。
- 実際の `cli` への統合で短くなる時間は測っていない。この変更を含む版で流した次の `cli` の run で、ログに `cli: commit hooks skipped (covered by passed parent validations): typecheck, test` が出ることを確かめる。
- 指紋の無い古い evidence から統合だけを再開した run では、これまでどおり hook がすべて流れる。hook の整形で差分が残ったときの `--amend` でも hook は外さない（project 側と同じ）。
- register の再開で統合先を取り込み、検証をやり直した後の commit は、同じ関数を通ることをコードで確かめた。専用のテストは足していない。
- 編集用に作った `tmp/patch.py` は、削除のコマンドが許可されず worktree の `tmp/` に残っている。使っておらず、commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無いため）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C7XK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C7XK` | `cli`      | `feature/prj-0001/product-commit-hook-skips` | `exec/prj-0001-PJR-C7XK` | merged    | not applicable | `4b50d294138bfe4d3bb890b48fc7289d36f6dd39` | 2026-12-21T14:31:18.432Z |
| `prj-0001:PJR-C7XK` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-C7XK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T14:31:18.432Z |

<!-- markdownlint-enable MD013 -->
