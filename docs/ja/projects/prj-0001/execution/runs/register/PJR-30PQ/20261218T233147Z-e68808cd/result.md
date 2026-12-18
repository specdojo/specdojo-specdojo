---
specdojo:
  id: prj-0001:xer-pjr-30pq-20261218t233147z-e68808cd
  type: exec-result
  task_id: PJR-30PQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-30PQ/20261218T233147Z-e68808cd/plan.md
  started_at: "2026-12-18T23:32:00.928Z"
  completed_at: "2026-12-18T23:38:18.049Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 起動元パッケージだけを監視するよう修正し、回帰テスト・コマンドリファレンス・統括ガイド・個票を更新した。整形と対象 Markdown lint は通過。型検査・テストなどは親 runner が実行する。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/orchestrator/attach-version.ts`: 変更
- `cli:tests/src/orchestrator/attach-version.test.ts`: 変更

## 3. 申し送り

- カタログ検証は終了コード 0。ただし設定上の製品リポジトリ参照先が task worktree に存在せず、製品文書の `based_on` を検証できない警告が出た。個票にも記録済み。保護された設定は変更していない。製品側を含む型検査・テスト・lint は親 runner の結果で確認する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-30PQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-30PQ` | `cli`      | `feature/prj-0001/attach-version-reload` | `exec/prj-0001-PJR-30PQ` | merged    | not applicable | `7b7893c93f383a91fec178a9d5a962ca71c142ce` | 2026-12-18T23:47:15.822Z |
| `prj-0001:PJR-30PQ` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-30PQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T23:47:15.822Z |

<!-- markdownlint-enable MD013 -->
