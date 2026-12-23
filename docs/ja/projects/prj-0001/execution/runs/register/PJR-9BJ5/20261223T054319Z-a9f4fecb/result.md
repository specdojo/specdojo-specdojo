---
specdojo:
  id: prj-0001:xer-pjr-9bj5-20261223t054319z-a9f4fecb
  type: exec-result
  task_id: PJR-9BJ5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9BJ5/20261223T054319Z-a9f4fecb/plan.md
  started_at: "2026-12-23T05:43:30.559Z"
  completed_at: "2026-12-23T05:55:22.901Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 14 組の 2 件（`command-reference-deliverables.md`、`command-reference-grade.md`）を英訳し、個票の作業内容・対応結果・関連ドキュメントを更新した。整形・markdownlint は指摘なしで、原文との見出し・リンク・表の行数・全体の行数の一致を確かめた。構造の検査は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 追加
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 追加

## 3. 申し送り

- `specdojo-docs-lint translation-structure` は executor の環境では承認が要るため流していない。構造は親の検証（`cli:test-docs`）で、用語の警告は orchestrator が確かめる。
- 日本語を残した箇所は `cli:docs/en/specdojo/references/command-reference-deliverables.md` だけである。`test-docs` の入力の表の名前の対応表の日本語の列と、CLI の固定の値（`充足`、`導通テスト`、`テストコードの場所`、`未実行`、`トレーサビリティ（要求→仕様）`）で、本文の値には英語の説明を添えた。
- 用語集に無い語の訳: 道筋 = journey、導通テスト = smoke tests、母集団 = population、収集一覧 = test inventory、実行の記録 = run record、診断 = diagnostic、評価者・評価役 = grader、突き合わせ先 = comparison source、書き方の標準 = authoring standard、引用 = quotation、忠実性の照合 = fidelity comparison、判定計画 = judgment plan。場所は個票の対応結果に書いた。
- 用語集と違う訳を選んだ語: 「要求」は用語集では need だが、`trace specs`・`test-docs` では CLI の英語の表示と訳済みの `cbt-*` の型に合わせて requirement とした。「段」はテスト・build・grade の段を stage とし、計画の段だけ phase とした。
- 英語版がまだ無い参照先: `timeline-design-guide`（表示名は Guide to Migrating from Timeline と仮に訳した）、`trc-requirements-to-specs-rulebook`、`trc-requirements-to-specs-sample`、`trc-requirements-to-tests-rulebook`、`atc-rulebook`。後の 4 件は ID だけの参照で、章の名前は挙げていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い（実行すると Missing script になることを確かめた））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9BJ5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9BJ5` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-9BJ5` | merged    | not applicable | `64e3310a1342e3a14186c47a79384bd6afb54051` | 2026-12-23T05:56:04.055Z |
| `prj-0001:PJR-9BJ5` | `vscode`   | `develop`              | `exec/prj-0001-PJR-9BJ5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:56:04.055Z |

<!-- markdownlint-enable MD013 -->
