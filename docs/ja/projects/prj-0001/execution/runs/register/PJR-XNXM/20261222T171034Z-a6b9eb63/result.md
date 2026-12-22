---
specdojo:
  id: prj-0001:xer-pjr-xnxm-20261222t171034z-a6b9eb63
  type: exec-result
  task_id: PJR-XNXM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XNXM/20261222T171034Z-a6b9eb63/plan.md
  started_at: "2026-12-22T17:10:47.479Z"
  completed_at: "2026-12-22T17:18:05.102Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 英語版 5 件を全文照合・英語通読し、意味 6 件、読みやすさ 14 件、用語 4 件、構造 1 件を修正。個票を更新し、整形・翻訳構造検査・カタログ検証を完了した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/kata-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/guides/practice-system-composition-guide.md`: 変更
- `cli:docs/en/specdojo/guides/review-guide.md`: 変更

## 3. 申し送り

- 個票 §5.4 に翻訳標準への追加案を記録した。対象の実体を曖昧な名詞・代名詞に置き換えないことと、表の訳語を用語集の定義に照合して確定することを提案する。
- 原文側の疑義は個票 §5.4 に記録した。Orchestrator §2.3 の「同じ版の specdojo」の比較対象と、Plan/result §1.4 の乱数 8 桁の総則と §2.2 の Job 識別子 12 桁の適用範囲を原文の保守者が確認する。原文は変更していない。
- 英語版のない参照先は個票 §5.3 に文書別に列挙した。英訳追加時に章名と表示名を再照合する。
- Plan/result §3.2 に残る日本語「共通規約」は保存形式の固定文字列として保持した。用語警告 2 件は定義と文脈が異なるため現状の訳を維持し、理由を個票へ記録した。
- Markdown・frontmatter・図の lint と cli:tests/docs/specdojo/translations.test.ts は親 runner の検証に委ねた。result は編集していない。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの package.json に該当 script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XNXM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XNXM` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-XNXM` | merged    | not applicable | `dfd50664e1df027a5b8477a9a9ced2be324e7429` | 2026-12-22T17:18:44.160Z |
| `prj-0001:PJR-XNXM` | `vscode`   | `develop`              | `exec/prj-0001-PJR-XNXM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T17:18:44.160Z |

<!-- markdownlint-enable MD013 -->
