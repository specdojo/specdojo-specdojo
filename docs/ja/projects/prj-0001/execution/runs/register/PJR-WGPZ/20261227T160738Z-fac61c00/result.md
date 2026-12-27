---
specdojo:
  id: prj-0001:xer-pjr-wgpz-20261227t160738z-fac61c00
  type: exec-result
  task_id: PJR-WGPZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WGPZ/20261227T160738Z-fac61c00/plan.md
  started_at: "2026-12-27T16:17:46.903Z"
  completed_at: "2026-12-27T16:52:47.063Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 英語版の quick-start-guide に残っていた日本語の節の名前を英語の説明に直した。以前の試行で行ったガイドの日英の追記、CHANGELOG の 0.22.0 の日付の修正、個票の更新はそのまま残している。test-docs は親の検証で確かめる。cli は git の差分を取得できなかったため、対象の文言はファイルの検索で確認した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WGPZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WGPZ` | `cli`      | `hotfix/0.22.1`    | `feature/mixed-version-and-history-guide` | merged    | not applicable | `5b6779a8527e6edb7674266ac8ab28ea01843473` | 2026-12-27T16:53:21.374Z |
| `prj-0001:PJR-WGPZ` | `vscode`   | `develop`          | `feature/mixed-version-and-history-guide` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:53:21.374Z |

<!-- markdownlint-enable MD013 -->
