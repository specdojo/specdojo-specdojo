---
specdojo:
  id: prj-0001:xer-pjr-ra2x-20261227t160509z-f6920d48
  type: exec-result
  task_id: PJR-RA2X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RA2X/20261227T160509Z-f6920d48/plan.md
  started_at: "2026-12-27T16:07:22.128Z"
  completed_at: "2026-12-27T16:21:24.436Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- skill の活用ガイド（日本語版・英語版）の 6 場面の会話の例を各 SKILL.md の手順に沿って書き直し、specdojo-commit-message の例を追加した。英語版の `source_hash` を更新し、個票の作業内容と対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/orchestrator-skill-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-skill-guide.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（変更）: オーケストレーターの skill 活用ガイドの会話の例を、各 skill がすることと利用者に返る結果が分かる内容にした（`specdojo-commit-message` の例を追加。日本語版・英語版）。文案は個票の対応結果にも記載した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RA2X` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RA2X` | `cli`      | `feature/next-0230` | `feature/skill-guide-dialogue-examples` | merged    | not applicable | `2e41dfda3022af0d3b8992d01650006145655cc8` | 2026-12-27T16:21:56.133Z |
| `prj-0001:PJR-RA2X` | `vscode`   | `develop`           | `feature/skill-guide-dialogue-examples` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:21:56.133Z |

<!-- markdownlint-enable MD013 -->
