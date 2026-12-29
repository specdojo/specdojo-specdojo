---
specdojo:
  id: prj-0001:xer-pjr-crhe-20261229t164636z-db1602b5
  type: exec-result
  task_id: PJR-CRHE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CRHE/20261229T164636Z-db1602b5/plan.md
  started_at: "2026-12-29T16:49:43.469Z"
  completed_at: "2026-12-29T17:15:30.077Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 新規の最上位フォルダで統合が止まる原因と復旧手順を、エラー・ログ・申し送りへ追加しました。日英ガイド、統合テスト、個票を更新し、既定の許可範囲は維持しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/protection-handoff.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:tests/src/exec/task-repos.integration.test.ts`: 変更

## 3. 申し送り

- 事前指定には既存の `targets` の利用を推奨します。`app1:presentations/deck.md` はファイル、`app1:presentations/` は配下を許可します。専用フィールドの追加案との比較は個票の対応結果に記録しました。
- 個票の「CHANGELOG に書く事項」に Fixed（0.23.x）の文案を記載しました。CHANGELOG 自体は変更していません。
- 型検査・lint・単体／統合テストは指定された親 runner の検証に委ねています。個票の作業 No.2 は PM の後続 review が担当するため、理由を記して open としています。
- カタログ検証は終了コード 0 でしたが、変更していないカタログの参照文書が見つからない警告が出ています。後続で親検証の結果と合わせて確認してください。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に当該 script がありません。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CRHE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CRHE` | `cli`      | `hotfix/0.23.1`    | `feature/new-product-folder-stops` | merged    | not applicable | `a47e71c05bf3520df3495d4650a49b06f214db56` | 2026-12-29T17:16:21.179Z |
| `prj-0001:PJR-CRHE` | `vscode`   | `develop`          | `feature/new-product-folder-stops` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T17:16:21.179Z |

<!-- markdownlint-enable MD013 -->
