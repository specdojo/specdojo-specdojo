---
specdojo:
  id: prj-0001:xer-pjr-whmm-20261220t145102z-8439c2a4
  type: exec-result
  task_id: PJR-WHMM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WHMM/20261220T145102Z-8439c2a4/plan.md
  started_at: "2026-12-20T14:52:08.693Z"
  completed_at: "2026-12-20T14:58:28.968Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- ビルド指紋による重複抑止と未送信更新の集約を実装。回帰テスト、ガイド、コマンドリファレンス、個票の対応結果とCHANGELOG文案を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/orchestrator/attach-version.ts`: 変更
- `cli:src/orchestrator/attach-watch.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:tests/src/orchestrator/attach-version.test.ts`: 変更
- `cli:tests/src/orchestrator/attach-watch.test.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（個票を変更した project には script が存在しない。cli では履歴ファイルを変更していない。）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変更していない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WHMM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WHMM` | `cli`      | `feature/prj-0001/attach-duplicate-notice` | `exec/prj-0001-PJR-WHMM` | merged    | not applicable | `6bf4ddfb22401abf171fd736a965dd0016512a72` | 2026-12-20T15:07:57.493Z |
| `prj-0001:PJR-WHMM` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-WHMM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T15:07:57.493Z |

<!-- markdownlint-enable MD013 -->
