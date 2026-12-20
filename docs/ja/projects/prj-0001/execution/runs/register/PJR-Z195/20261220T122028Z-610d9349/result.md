---
specdojo:
  id: prj-0001:xer-pjr-z195-20261220t122028z-610d9349
  type: exec-result
  task_id: PJR-Z195
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Z195/20261220T122028Z-610d9349/plan.md
  started_at: "2026-12-20T12:20:38.485Z"
  completed_at: "2026-12-20T12:30:10.037Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- exec を目的別5群・27節へ再構成し、入口・参照元3文書・個票を更新。既存本文398行とコード例11個の保持、書式・リンク・整形を検証済み。親 runner 担当の lint・文書ビルドは未検証。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/clis-rulebook.md`: 変更

## 3. 申し送り

- 親 runner で lint の結果と、個票の完了条件である cli の `npm run docs:build` の結果を確認してください。result は executor の担当外のため編集していません。
- CHANGELOG に書く事項: Changed「コマンドリファレンスの exec を目的別に再構成し、各コマンドの用途・書式・例・詳細を共通の小見出しで整理しました。」個票にも記載済み。
- カタログ検査は終了コード0。設定先のプロダクト文書が見つからない警告があり、参照文書の内容確認には限界があります。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に該当 script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Z195` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Z195` | `cli`      | `feature/prj-0001/cmdref-exec-structure` | `exec/prj-0001-PJR-Z195` | merged    | not applicable | `5413bdbb63cdd92d1fee1d9d2cea79cd42770b98` | 2026-12-20T12:30:50.401Z |
| `prj-0001:PJR-Z195` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-Z195` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T12:30:50.401Z |

<!-- markdownlint-enable MD013 -->
