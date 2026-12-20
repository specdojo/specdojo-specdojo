---
specdojo:
  id: prj-0001:xer-pjr-b4pg-20261220t050958z-510959d1
  type: exec-result
  task_id: PJR-B4PG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B4PG/20261220T050958Z-510959d1/plan.md
  started_at: "2026-12-20T05:10:08.463Z"
  completed_at: "2026-12-20T05:15:53.059Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- stable の保証範囲を明記し、指定6項目の区分と関連テストを更新しました。スナップショットは変更せず、個票に対応結果と CHANGELOG 文案を記録しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/shared/command-shape.test.ts`: 変更
- `cli:tests/src/shared/command-stability.test.ts`: 変更

## 3. 申し送り

- 単体・統合テスト、型検査、TS lint などの指定検査は親 runner が実行します。result は編集していません。
- カタログ検証は成功しましたが、設定された製品リポジトリのパスに参照文書が見つからない警告が出ています。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がありません。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B4PG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B4PG` | `cli`      | `feature/prj-0001/stable-promise-scope` | `exec/prj-0001-PJR-B4PG` | merged    | not applicable | `62b5f7450129f6cd4ea4e1b61d6e466cf0f19954` | 2026-12-20T05:23:56.615Z |
| `prj-0001:PJR-B4PG` | `vscode`   | `develop`                               | `exec/prj-0001-PJR-B4PG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T05:23:56.615Z |

<!-- markdownlint-enable MD013 -->
