---
specdojo:
  id: prj-0001:xer-pjr-pq5q-20261223t015714z-9cdeef8c
  type: exec-result
  task_id: PJR-PQ5Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PQ5Q/20261223T015714Z-9cdeef8c/plan.md
  started_at: "2026-12-23T01:58:43.413Z"
  completed_at: "2026-12-23T05:48:48.662Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 完了条件の 16 件の英語版を cli:docs/en/specdojo/ に新しく作り、個票の作業内容と対応結果を更新した。前回の試行の英語版は残っておらず、全件をこの実行で訳した。確認した成果物は 16 件の英語版（pr・sac・stsd・stsd-mermaid・sysd・trc-requirements-to-specs・uis）と個票で、構造の検査は通った。用語の警告の一覧は未確認で、orchestrator が流して見る。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/sac-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/stsd-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pr-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/stsd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/stsd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/sysd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/uis-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/pr-sample.md`: 追加
- `cli:docs/en/specdojo/samples/sac-sample.md`: 追加
- `cli:docs/en/specdojo/samples/stsd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/trc-requirements-to-specs-sample.md`: 追加
- `cli:docs/en/specdojo/samples/uis-sample.md`: 追加
- `cli:docs/en/specdojo/templates/sac-template.md`: 追加
- `cli:docs/en/specdojo/templates/stsd-template.md`: 追加

## 3. 申し送り

- 用語の警告の一覧は executor では見ていない。orchestrator が流して確かめる。
- バッククォートの中の値と列名は英語にした。翻訳標準の「バッククォートの中の値は残す」とは異なるが、日本語を残さない完了条件と既存の英語版に合わせた。`stsd-template.md` のコメントの全角記号 `＜＜choice＞＞` だけは原文の表記のまま残した。
- トレーサビリティの「要求」は、用語集の need でなく requirement とした。CLI の英語の表示（`cli:src/trace/messages/en.ts`）と既存の `cbt-*` の英語版に合わせたためである。既存の `deliverables-reference.md`・`document-metadata-standard.md` などの needs to specifications とは異なる。どちらにそろえるかはレビューで決める。範囲外の文書は直していない。
- 英語版の無い参照先は `specdojo:command-reference-deliverables` だけで、`trc-requirements-to-specs-rulebook.md` から参照している。英語版ができた時に表示名を照合する。
- 用語集に無い語の一覧は、個票の対応結果に記載した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PQ5Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PQ5Q` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-PQ5Q` | merged    | not applicable | `dd18a2b640d90a71a9c19641b80103d191d1294d` | 2026-12-23T05:49:29.708Z |
| `prj-0001:PJR-PQ5Q` | `vscode`   | `develop`              | `exec/prj-0001-PJR-PQ5Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:49:29.708Z |

<!-- markdownlint-enable MD013 -->
