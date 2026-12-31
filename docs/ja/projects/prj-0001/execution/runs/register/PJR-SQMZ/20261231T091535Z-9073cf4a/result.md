---
specdojo:
  id: prj-0001:xer-pjr-sqmz-20261231t091535z-9073cf4a
  type: exec-result
  task_id: PJR-SQMZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQMZ/20261231T091535Z-9073cf4a/plan.md
  started_at: "2026-12-31T09:15:50.045Z"
  completed_at: "2026-12-31T09:42:21.708Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 統括の有無で分けた導入を、orchestrator brief（注意 project-setup）、project add の --sync / --no-sync、init などの案内文、日英のガイド・標準・リファレンス・README に入れた。保護された skill とオーケストレーター本文は変えず、文案を個票の対応結果に書いた。単体・結合テストは追加したが executor は実行しておらず、brief の新しい表示も実機では未確認。文案の承認と反映、2 通りの導入の通しの確かめが残る。

## 2. 変更ファイル

- `cli:README.ja.md`: 変更
- `cli:README.md`: 変更
- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/skill-reference.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/skill-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/orchestrator-brief.schema.yaml`: 変更
- `cli:src/coordinator/messages/en.ts`: 変更
- `cli:src/coordinator/messages/ja.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/init/messages/en.ts`: 変更
- `cli:src/init/messages/ja.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:src/project/add.ts`: 変更
- `cli:src/project/command.ts`: 変更
- `cli:src/project/messages/en.ts`: 変更
- `cli:src/project/messages/ja.ts`: 変更
- `cli:src/project/prepare.ts`: 変更
- `cli:tests/src/coordinator/scaffold.integration.test.ts`: 変更
- `cli:tests/src/init/init-onboarding.integration.test.ts`: 変更
- `cli:tests/src/orchestrator/brief.test.ts`: 変更
- `cli:tests/src/project/add.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/orchestrator/brief-setup.ts`: 追加
- `cli:src/shared/git-worktrees.ts`: 追加

## 3. 申し送り

- onboarding の skill の文案の承認と反映: 文案の全文は個票 PJR-SQMZ の「onboarding の skill の文案」にある。正本は cli の `.agents/skills/specdojo-onboarding/SKILL.md`。要点は、(1) 段階 0 の最初に、project が 1 つだけか複数を統括でまとめるかを 1 問で聞き、迷うときは 1 つだけを勧める、(2) `config init` に替えて `project add --sync|--no-sync` で設定だけを書く、(3) 公開の範囲は 1 回だけ聞く、(4) 設定と土台をまとめて利用者が `main` に最初の commit をする、(5) 統合ブランチで `project prepare` を流して文書を commit する、(6) 統括ありは `config scaffold --coordinator` と `orchestrator brief --project &lt;統括&gt;` の案内で進める、(7) 運用中の設定の変更は `main` から切ったブランチで行い利用者が取り込む。利用者の承認を得て正本を直し、`npm run orchestrator:sync` で写しを作り直し、`npm run lint:orchestrator-sync` で確かめる。反映するまで、ガイドと skill の手順が食い違う。
- オーケストレーター本文（cli の `.agents/specdojo-orchestrator.agent.md`）の「プロジェクトの解決順序」の文案（PJR-4QFT 由来）: 対象 project は次の順で解決される。project のブランチで作業していれば、その project が選ばれる。会話で対象が特定できない場合は利用者に確認する。1. `--project &lt;id&gt;` 2. 環境変数 `SPECDOJO_PROJECT` 3. 今のブランチの名前（`integration_branch` との一致、または `project/&lt;id&gt;/`・`feature/&lt;id&gt;/`・`exec/&lt;id&gt;-` で始まる名前。複数の project が共有する統合ブランチからは決めない） 4. `specdojo.config.json` の `current_project` 5. `projects` に定義された先頭 project。skill の文案と一緒に承認を得て反映する。
- 統合の後に、統括なし・統括ありの 2 通りの導入を通しで流して確かめる（PJR-T9Q7 の作業 6）。executor はビルドした CLI を実行できなかったため、`orchestrator brief` の新しい表示もここで確かめる。
- 統括を宣言していない設定の表示を変えない条件を優先し、`orchestrator brief` の段階 0 の `config init --project` と最初の commit の `git add .` は元のままにした。この 2 つを続けて流すと project の文書も `main` に入る。skill の文案は `project add` を使って避ける。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」にある。onboarding の skill の行は、文案の反映後に載せる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SQMZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch                           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SQMZ` | `cli`      | `feature/onboarding-two-flows` | `feature/onboarding-coordinator-flow` | merged    | not applicable | `06dfe6fb38b5260b1d5c457363d68cd13abf0edd` | 2026-12-31T09:42:59.385Z |
| `prj-0001:PJR-SQMZ` | `vscode`   | `develop`                      | `feature/onboarding-coordinator-flow` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T09:42:59.385Z |

<!-- markdownlint-enable MD013 -->
