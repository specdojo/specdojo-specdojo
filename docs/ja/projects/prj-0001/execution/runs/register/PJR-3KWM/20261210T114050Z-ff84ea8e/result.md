---
specdojo:
  id: prj-0001:xer-pjr-3kwm-20261210t114050z-ff84ea8e
  type: exec-result
  task_id: PJR-3KWM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3KWM/20261210T114050Z-ff84ea8e/plan.md
  started_at: "2026-12-10T11:40:57.223Z"
  completed_at: "2026-12-10T11:54:06.440Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli で `repos[].commit_body`・`repos[].commit_body_instructions` の設定、executor の報告の `commit_bodies` 欄、本文の書き方の指示、統合時の本文の差し込みと整え（`Refs:` の行の除去・100 文字での折り返し）を実装した。merge commit と、本文を書かない・書かなかった場合は今と同じ形。単体テスト・E2E（merge/ff/branch-only）、設定リファレンス・ブランチ運用ガイド・evidence の仕様・CHANGELOG を更新し、個票の作業内容と対応結果を記入した。cli ではコマンドを実行できず、テスト・型検査・lint は親の検証に委ねる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/evidence.ts`: 変更
- `cli:src/exec/pipeline-state.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/run/agent-pipeline.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/exec/evidence.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 変更
- `cli:tests/src/exec/register-product-message.test.ts`: 変更
- `cli:tests/src/exec/task-repos.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config-repos.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-commit-body.integration.test.ts`: 追加

## 3. 申し送り

- 個票の作業内容の 3（cli の develop への取り込みと、`repos[].commit_body: true` のリポジトリでの実 run の確認）はオーケストレーターが行う。
- executor の環境からは cli のリポジトリでコマンド（vitest・prettier）を実行できず、テスト・型検査・lint・整形は executor では確かめていない。親の検証（typecheck・lint-ts・test-unit・test-integration・文書の検査）の結果で確かめる。cli の変更ファイルの prettier 整形は commit hook に委ねる。
- executor/reporter の pipeline を使わない register の run（単独の agent）は報告を読まないため、本文は入らない（今と同じ形）。必要なら別項目で扱う。
- executor の再開では evidence.json が最後の試行で上書きされるため、本文は最後の試行の報告にあるものだけが使われる（再開時の executor への指示にも同じ節が入る）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3KWM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3KWM` | `cli`      | `feature/product-commit-body` | `exec/prj-0001-PJR-3KWM` | merged    | not applicable | `1e60030572222f2c5c966ecee589c5b1d455315a` | 2026-12-10T12:01:00.560Z |
| `prj-0001:PJR-3KWM` | `vscode`   | `develop`                     | `exec/prj-0001-PJR-3KWM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-10T12:01:00.560Z |

<!-- markdownlint-enable MD013 -->
