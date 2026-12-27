---
specdojo:
  id: prj-0001:xer-pjr-9212-20261227t021651z-7eb9bda4
  type: exec-result
  task_id: PJR-9212
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9212/20261227T021651Z-7eb9bda4/plan.md
  started_at: "2026-12-27T02:17:03.748Z"
  completed_at: "2026-12-27T02:27:48.501Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 別リポジトリの project への単体の register add で、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を相手へ渡し、相手の版が足りなければ必要な版を示して起票の前に止まるようにした。黙って消えていた `--origin-repository` の 2 つの場合も直した。全ての指定の扱いを単体テストで固定し、文書を日英で更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:tests/src/register/external-project.integration.test.ts`: 変更
- `cli:tests/src/register/external-project.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分は「修正」）: 別のリポジトリの project（`external_projects`）への `register add` で、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` が黙って捨てられる不具合を直しました。相手の個票に入ります。相手のリポジトリには、`--target-path`・`--target-rulebook` は SpecDojo 0.4.7 以上、`--commit-type`・`--commit-scope` は 0.6.0 以上が必要で、古い場合は起票の前に止まります。明示した `--origin-repository` が渡らない場合があったのも直しました（PJR-9212）。
- 必要な版は、変更履歴と npm で公開済みの版の `dist/register/create-commands.js` を照らして決めた。cli の Git 履歴は、承認が要る操作のため見ていない。
- 全ての指定の扱いの一覧と、迷った点の理由は、個票の対応結果に記載した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9212` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9212` | `cli`      | `feature/external-add-options-1227` | `exec/prj-0001-PJR-9212` | merged    | not applicable | `a1c6f5311f86b6026ce31e526de90ee200b5374f` | 2026-12-27T02:28:25.884Z |
| `prj-0001:PJR-9212` | `vscode`   | `develop`                           | `exec/prj-0001-PJR-9212` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T02:28:25.884Z |

<!-- markdownlint-enable MD013 -->
