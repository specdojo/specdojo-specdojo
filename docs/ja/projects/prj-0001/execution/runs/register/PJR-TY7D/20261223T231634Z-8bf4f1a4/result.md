---
specdojo:
  id: prj-0001:xer-pjr-ty7d-20261223t231634z-8bf4f1a4
  type: exec-result
  task_id: PJR-TY7D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TY7D/20261223T231634Z-8bf4f1a4/plan.md
  started_at: "2026-12-23T23:16:43.234Z"
  completed_at: "2026-12-23T23:34:00.186Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- J1〜J21 のうち、変えないと決めた J10・J18 と PJR-QF2V に任せた J15 を除く 18 件を日英の両方で直した。読み替えの決まりは `document-metadata-standard` の「文書の言語と読み替え」に置き、rulebook 14 件、recipe 1 件、標準 7 件、採点の観点 2 件から参照を張った。英語版 41 件の `translated_from` を更新し、個票の作業内容・対応結果・関連ドキュメントを書いた。翻訳の構造の検査と原文の鮮度の検査は流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/defaults/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/exec-templates/`: 6 件（変更 6 件）
- `cli:docs/en/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/recipes/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/rulebooks/`: 17 件（変更 17 件）
- `cli:docs/en/specdojo/samples/`: 14 件（変更 14 件）
- `cli:docs/en/specdojo/standards/`: 8 件（変更 8 件）
- `cli:docs/ja/product/040-system-design/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/defaults/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/exec-templates/`: 7 件（変更 7 件）
- `cli:docs/ja/specdojo/guides/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/recipes/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/rulebooks/`: 17 件（変更 17 件）
- `cli:docs/ja/specdojo/samples/`: 14 件（変更 14 件）
- `cli:docs/ja/specdojo/standards/`: 8 件（変更 8 件）
- `cli:templates/antigravity/`: 1 件（変更 1 件）

## 3. 申し送り

- オーケストレーターへ: cli の worktree で `specdojo-docs-lint translation-structure` と `specdojo index stale-translations` を流して確かめてほしい。executor では日英の表の行数を主な 10 文書で突き合わせただけである。
- CHANGELOG に書く事項: (1) 日本語以外で書く成果物のための読み替えの決まりをドキュメントメタ情報標準に加え、rulebook・作成標準・共通レビュー観点から参照する。(2) commit の文の言語を `output_locale` に合わせると標準に書いた。(3) 影響調査（データ・運用）の rulebook で「対応方針」に「完了条件」の列を必須にした。(4) 完成例と実行の雛形の食い違いと古い記述を直した。
- 残した気づき: `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md` の F-08「売上は現金だけ」は、PJR-QF2V の範囲の文書なので触れていない。PJR-QF2V で扱う。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script がないため。個票に Markdown リンクがないことは grep で確かめた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TY7D` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TY7D` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-TY7D` | merged    | not applicable | `0989ba3c2a665c19e883d4b1abd38cb5460a8acb` | 2026-12-23T23:44:03.299Z |
| `prj-0001:PJR-TY7D` | `vscode`   | `develop`              | `exec/prj-0001-PJR-TY7D` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T23:44:03.299Z |

<!-- markdownlint-enable MD013 -->
