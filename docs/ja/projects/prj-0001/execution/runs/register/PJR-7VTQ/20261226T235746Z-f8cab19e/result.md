---
specdojo:
  id: prj-0001:xer-pjr-7vtq-20261226t235746z-f8cab19e
  type: exec-result
  task_id: PJR-7VTQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7VTQ/20261226T235746Z-f8cab19e/plan.md
  started_at: "2026-12-27T00:00:30.155Z"
  completed_at: "2026-12-27T00:31:56.061Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- プロダクトのリポジトリに書式の設定が無いときの既定を、`feature/{topic}`・`{type}({scope}): {title}`・`Merge branch '{branch}' into {target}`・`commit_body: true` に変えた。再開は記録済み（または旧名の `exec/...`）のブランチを使い続け、手で作ったブランチと重なるときは作業の前に直し方を示して止まる。設定リファレンスほか日英の文書とスキーマを合わせ、個票に CHANGELOG の文案を書いた。変えた範囲の型検査・単体・結合・スキーマのテストは成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/en/specdojo/guides/project-move-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/project-move-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-evidence.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/product-branch-records.ts`: 変更
- `cli:src/exec/product-branches.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/project/move-check.ts`: 変更
- `cli:src/shared/branch-template.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-commit-body.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-recovery.integration.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/register-product-message.test.ts`: 変更
- `cli:tests/src/exec/task-repos.integration.test.ts`: 変更
- `cli:tests/src/exec/task-repos.test.ts`: 変更
- `cli:tests/src/project/move-check.integration.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config-repos.test.ts`: 変更

## 3. 申し送り

- `cli:CHANGELOG.md` は変えていない。個票の対応結果「CHANGELOG に書く事項」にある「変更」と「移行の注意」（元の形へ戻す 4 つの設定を含む）の文案を `[Unreleased]` に足す。
- prj-0001 の `cli`・`vscode` と prj-0002 の未設定のプロダクトのリポジトリは、この版を使い始めた run から作業ブランチ・commit・merge commit が新しい形になる。保護された設定は変えていない。以前の形を保つ場合は、`repos` の要素に `"branch_template": "exec/{project}-{id}"`・`"commit_subject_template": "exec(register {id}): {title}"`・`"merge_message_template": "exec(register {id}): {title}"`・`"commit_body": false` を足す。
- オーケストレーターがプロダクトに手で切る `feature/&lt;topic&gt;`（`--integration-branch` に渡すブランチなど）と個票の topic が同じ名前だと、run は開始前に止まる。統合先のブランチ名を topic と変えるか、`exec run --branch &lt;repo&gt;=&lt;name&gt;` を使う。
- `guarded-push --repo` は `feature/&lt;topic&gt;` を送れるため、`branch-only` で残した既定の作業ブランチも送れる範囲に入る（以前の `exec/*` は送れなかった）。送る範囲を変えるかはこの項目では決めていない。
- 選んだ理由: topic の置き換え（使えない文字を `-` に、空なら小文字の ID）は既定の `feature/{topic}` だけにした。設定した `branch_template` は不正な名前で止まり自動で直さない今の動きを保つ。
- 選んだ理由: schedule のタスクがプロダクトへ積む commit の題（`exec(&lt;task-id&gt;): &lt;名前&gt;`）は変えていない。題と merge のテンプレートは register の exec だけに適用する設定で、PJR-QFTZ の対象も `exec run --register` である。作業ブランチ名は schedule のタスクにも適用され、既定は `feature/&lt;task-id の小文字&gt;` になる。
- 依頼の外で変えた点: `commit_body` の既定が `true` になったため、`commit_body_instructions` は `commit_body` を書かなくても指定できるようにし、`commit_body: false` との併用だけを拒む（設定の検証とスキーマ）。`project move --check` の `exec-worktrees` は、プロダクトの作業ブランチを runner の記録からも拾う。
- 英語版 7 件の `translated_from.source_hash` は、整形後の日本語版から計算して更新した。この環境ではプロダクトのリポジトリで git を使えず、変更前のハッシュが日本語版と合っていたかは確かめていない。
- クイックスタートガイドとユースケースガイドは、設定を明示して書く例であり既定の説明ではないため変えていない（値は新しい既定と同じ）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7VTQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7VTQ` | `cli`      | `feature/next-1227` | `exec/prj-0001-PJR-7VTQ` | merged    | not applicable | `410c65a30d118ad4a3daabdf2054d215ed306907` | 2026-12-27T00:33:22.417Z |
| `prj-0001:PJR-7VTQ` | `vscode`   | `develop`           | `exec/prj-0001-PJR-7VTQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T00:33:22.417Z |

<!-- markdownlint-enable MD013 -->
