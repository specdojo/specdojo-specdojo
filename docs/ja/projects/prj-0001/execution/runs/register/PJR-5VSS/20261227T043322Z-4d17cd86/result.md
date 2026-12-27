---
specdojo:
  id: prj-0001:xer-pjr-5vss-20261227t043322z-4d17cd86
  type: exec-result
  task_id: PJR-5VSS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5VSS/20261227T043322Z-4d17cd86/plan.md
  started_at: "2026-12-27T04:33:31.218Z"
  completed_at: "2026-12-27T05:12:58.380Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた日本語の直書きの検査を直した。`product-commit-subject.ts` の正規表現にある全角の記号を、動きを変えずに文字コードの書き方へ替え、全角のコロンと括弧のテストを 3 件足した。検査の対象は変えていない。前回までの実装（`commit_subjects` と `commit_subject_source`）はそのまま。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/evidence.ts`: 変更
- `cli:src/exec/pipeline-state.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/agent-pipeline.ts`: 変更
- `cli:src/exec/run/mode-shared.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/exec/evidence.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 変更
- `cli:tests/src/shared/specdojo-config-repos.test.ts`: 変更
- `cli:src/exec/product-commit-subject.ts`: 追加
- `cli:tests/src/exec/product-commit-subject.test.ts`: 追加
- `cli:tests/src/exec/register-commit-subject.integration.test.ts`: 追加
- `cli:tests/src/exec/register-pipeline-e2e-commit-subject.integration.test.ts`: 追加

## 3. 申し送り

- 0.22.0 の CHANGELOG への転記が残っている。区分・文案・移行の注意は、個票の対応結果の「CHANGELOG に書く事項」にある。
- 設定を書いていない既存のリポジトリは、更新の後の run から commit の題名が変わる。以前の形に戻す設定を入れているリポジトリも、題名を保つには `"commit_subject_source": "item"` を足す必要がある。
- 内部の用語の検査は `SpecDojo` や `plan.md` など明らかなものに限った。「登録簿」「個票」「ticket」「plan」はプロダクト自身の言葉でもあるため、指示の文で避けるよう求めるだけにした。
- 実際の agent が書く題名の質は確かめていない。0.22.0 の前に、実際の run の commit を見て確かめるとよい。
- 前回の試行の申し送りでは、使わなかった作業用のファイル `tmp/patch.py`（中身は空）が worktree に残っている。`tmp/` 配下のため commit には入らない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-5VSS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-5VSS` | `cli`      | `feature/commit-subject-1227` | `exec/prj-0001-PJR-5VSS` | merged    | not applicable | `144d6577b7ed272f79353e7cdf2177bb78c9e49e` | 2026-12-27T05:13:36.583Z |
| `prj-0001:PJR-5VSS` | `vscode`   | `develop`                     | `exec/prj-0001-PJR-5VSS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T05:13:36.583Z |

<!-- markdownlint-enable MD013 -->
