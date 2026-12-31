---
specdojo:
  id: prj-0001:xer-pjr-cs0z-20261231t095002z-76cb7642
  type: exec-result
  task_id: PJR-CS0Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CS0Z/20261231T095002Z-76cb7642/plan.md
  started_at: "2026-12-31T10:07:01.843Z"
  completed_at: "2026-12-31T10:18:10.456Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `orchestrator brief` は、project が無い設定では `develop` 以外で `project add` を案内し、`main` の最初の commit では project の `base_path` を除くようにした。単体テスト、日英のリファレンス、個票を更新した。テスト・型検査・lint は未実行で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/orchestrator/brief-setup.ts`: 変更
- `cli:src/orchestrator/brief.ts`: 変更
- `cli:tests/src/orchestrator/brief.test.ts`: 変更

## 3. 申し送り

- 導入の skill（`cli:templates/agent-skills/specdojo-onboarding/SKILL.md`）は、段階 0 で `config init`、段階 1 で `main` の最初の commit に `git add .` を案内したままで、`brief` と食い違う。`.agents/` と `.claude/` に写しがあり、保護された設定と一緒に直す必要があるため変えていない。案: 段階 0 は `brief` の `next` のコマンドに `--dry-run` を付けて差分を示す、段階 1 は `brief` が示す commit のコマンドを使う、に改める。
- `project add` は人の名簿とロール定義を作らない（`project prepare` が作る）。統括を宣言していない設定の `brief` は `project prepare` を案内しないため、名簿の無いまま段階 2 へ進む。`brief` で案内するかを決める必要がある。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md` は、最初の project を `config init --project` で作る流れだけを書いている。上の 2 件の扱いが決まった後に合わせる。
- CHANGELOG の文案（区分 Changed）: `orchestrator brief` は、project の文書を `main` に入れない手順を案内します。project が無い設定では、`develop` 以外のブランチで `config init` の代わりに `project add` を案内し、`main` の最初の commit では project の `base_path` を除きます。
- 一時リポジトリで案内どおりに進める確認は、スクリプトの実行に承認が要るため行っていない。スクリプト `tmp/cs0z-check.mts` は削除にも承認が要り、worktree に残っている。`tmp/` は commit の対象外で、不要なら削除してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CS0Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CS0Z` | `cli`      | `feature/onboarding-two-flows` | `feature/brief-first-commit-scope` | merged    | not applicable | `6ff30d3c3d27c20fb9aae1b9b4d026791175947e` | 2026-12-31T10:18:43.659Z |
| `prj-0001:PJR-CS0Z` | `vscode`   | `develop`                      | `feature/brief-first-commit-scope` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T10:18:43.659Z |

<!-- markdownlint-enable MD013 -->
