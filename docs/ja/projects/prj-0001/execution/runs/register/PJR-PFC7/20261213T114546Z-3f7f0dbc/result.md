---
specdojo:
  id: prj-0001:xer-pjr-pfc7-20261213t114546z-3f7f0dbc
  type: exec-result
  task_id: PJR-PFC7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PFC7/20261213T114546Z-3f7f0dbc/plan.md
  started_at: "2026-12-13T11:45:52.845Z"
  completed_at: "2026-12-13T11:52:28.255Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に統括オーケストレーターの設計の文書（cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md、ID specdojo:coordinator-orchestrator-guide、status は draft）を新しく作り、PJR-PFC7 の個票の対応結果と関連ドキュメントを書いた。設計の文書には、コマンド、全 project をまたいだ読み方、決定事項の項目として残す計画と承認、autopilot の検査と許さない操作の止め方、予約名、置き場と移し方と結合テストの観点、実行のされ方、上限の案、子の todo の分け方 9 件を書いた。今の実装の autopilot・夜間実行・routine・`external_projects`・予約名・project をまたぐ書き込みを読み、根拠のファイルと関数を対応結果に書いた。src・tests・保護された設定は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 追加

## 3. 申し送り

- `_UNDECIDED_:` 「project ごとに同時 2 件」を、付与してまだ終わっていない項目の数（設計の案。1 晩に project ごとに 2 件しか流れない）で数えるか、夜間実行の `--parallel` で数えるか。子の todo 4 の起票時か実績を見て、利用者が決める。
- `_ASSUMPTION_:` 計画の sha256 の値は、event の既存の `reason` の欄（先頭の `plan-digest=sha256:...`）に入れ、event の schema は変えない。専用の欄（`approval_ref`・`plan_digest`）が要るなら decision を起票する。
- 新しいガイドを文書サイトのサイドバー（cli:packages/docs-site/.vitepress/sidebar-config.ts）に載せていない。設計の段の文書なので、実装の子の todo で載せるかを決める。
- 子の todo 9 件（設計の文書の「子の todo の分け方の案」）は、PJR-FRTY の子として `register add --type todo --from PJR-FRTY` で起票する。起票はオーケストレーターの作業。
- prj-0001 の rtn-night-approved-register（今は `enabled: false`）を有効にするかは、子の todo 9 で利用者が決める。
- PJR-PFC7 の個票の「作業内容」は表ではなく番号付きのリストのため、状態の列を更新していない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links のスクリプトが定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PFC7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PFC7` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-PFC7` | merged    | not applicable | `79c2b7660e4516aedbf821d87ce53dd451f0133c` | 2026-12-13T11:53:02.167Z |
| `prj-0001:PJR-PFC7` | `vscode`   | `develop`             | `exec/prj-0001-PJR-PFC7` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T11:53:02.167Z |

<!-- markdownlint-enable MD013 -->
