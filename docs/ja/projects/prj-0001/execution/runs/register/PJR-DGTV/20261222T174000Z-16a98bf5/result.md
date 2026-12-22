---
specdojo:
  id: prj-0001:xer-pjr-dgtv-20261222t174000z-16a98bf5
  type: exec-result
  task_id: PJR-DGTV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DGTV/20261222T174000Z-16a98bf5/plan.md
  started_at: "2026-12-22T17:40:13.505Z"
  completed_at: "2026-12-22T17:47:00.410Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 英語ガイド2件を全文原文照合・英語通読し、意味・範囲の誤り5件、読みやすさ13箇所、用語・記法を修正した。変更ファイルは cli:docs/en/specdojo/guides/exec-config-guide.md、cli:docs/en/specdojo/guides/exec-worktree-guide.md と PJR-DGTV 個票。個票に修正対比・検証・共通ルール案・原文の論点を記録した。構造検査は error 0・warning 0件。result とステータスは変更していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更

## 3. 申し送り

- 未翻訳の参照先は個票 §5.4 に記録した。英訳追加時に表示名・章名を再照合する。
- 日本語側の確認候補は個票 §5.5 に記録した。config §5.3.2 の許可キー説明と §5.3.3 の追加キー、§8.5 の2つの schema 参照を後続で確認する。原文は変更していない。
- 翻訳標準への追加案は個票 §5.5 に記録した。「排他」は処理の exclusion と区別し、防ぐ同時実行と保持期間を説明する。構造テストは親 runner の cli:test-docs に委ねる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がない。）
- 適用外の検証: `npm --prefix ../cli run validate:schema:file`（変更は Markdown のみで、YAML ファイルの変更がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DGTV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DGTV` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-DGTV` | merged    | not applicable | `a203135f7db5b61619e7557590e5902c708d1c04` | 2026-12-22T17:47:40.134Z |
| `prj-0001:PJR-DGTV` | `vscode`   | `develop`              | `exec/prj-0001-PJR-DGTV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T17:47:40.134Z |

<!-- markdownlint-enable MD013 -->
