---
specdojo:
  id: prj-0001:xer-pjr-94d8-20261213t110418z-f572fd34
  type: exec-result
  task_id: PJR-94D8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-94D8/20261213T110418Z-f572fd34/plan.md
  started_at: "2026-12-13T11:05:45.902Z"
  completed_at: "2026-12-13T11:16:01.839Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の grade 指摘に合わせて rulebook と sample を手直しした。rulebook: 契約の整合の段の関門（両立性・詳細化・後方互換と判定に使う検査・確認の記録）、`local_id` とプロジェクト・プロダクトの `id` の区別、規則を禁止事項へ集めた。sample: 本部 API の契約（保証・前提・正本）と売上の登録の受付・結果不明を確かめる段、30 秒の上限の保証と段、`receipt-print` の版の関門、検証用の接続と試験の取引の識別・後処理を足した。個票の対応結果に 2 回目の実施内容を追記した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更

## 3. 申し送り

- 型そのもの（`specdojo:cbt-policy-rulebook` と `specdojo:cbt-policy-sample` の組）の grade の再実行は、run の後にオーケストレーターが行い pass を確かめる（executor は行わない）。
- 大きさは grade の数え方（frontmatter と表の区切り行を除き空白を除く）で rulebook 約 4,670 字・sample 約 2,950 字（frontmatter 分は見積もりで差し引き）。grade の `size_metrics` で正確な値を確かめる。
- sandbox から prettier を実行できなかったため、手直しした表の列は揃えていない。commit 時の hook（cli の `lefthook.yml` の prettier `--write`）で整形される。cli の markdownlint は MD060 が無効。
- sample の試験の取引の識別（取引番号の連番 `9000` 以降）と後処理の手順の参照名 `kinuya-test-data-runbook` は、sample のために作った架空の取り決めである。
- 未使用の作業用スクリプト `tmp/fmt-94d8.mjs`（project worktree の `tmp/`、commit 対象外）は削除に承認が要るため残っている。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が存在しない）
- 適用外の検証（runner の判定）: `npx prettier --check (cli の変更した 2 ファイル)`（変更に Prettier 対象ファイル（`*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-94D8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-94D8` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-94D8` | merged    | not applicable | `558ec0cb8f9ce2183d3256a7ed6e0dd01ab1edc1` | 2026-12-13T11:16:33.453Z |
| `prj-0001:PJR-94D8` | `vscode`   | `develop`          | `exec/prj-0001-PJR-94D8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T11:16:33.453Z |

<!-- markdownlint-enable MD013 -->
