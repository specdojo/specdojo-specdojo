---
specdojo:
  id: prj-0001:xer-pjr-vkkv-20261213t130101z-94a44fce
  type: exec-result
  task_id: PJR-VKKV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VKKV/20261213T130101Z-94a44fce/plan.md
  started_at: "2026-12-13T13:01:24.863Z"
  completed_at: "2026-12-13T13:05:47.513Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に `specdojo:cbt-consistency-rulebook`（`status: draft`、`sample` は `specdojo:cbt-consistency-sample`、`recipe`・`template` は `undecided`）を新しく作り、`pm-review-viewpoints.yaml` の `confirmed_default` 2 か所に登録した。個票の作業内容・対応結果（引き継いだ内容と引き継がなかった内容とその理由を含む）・関連ドキュメントを記入した。字数は grade の数え方で約 3,700 字（上限 5,000 字）。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`: 追加

## 3. 申し送り

- 型の grade は run の後にオーケストレーターが流す（個票の作業内容の No 5 は `open` のまま）。
- sample（`specdojo:cbt-consistency-sample`）・recipe・template は PJR-1D7Y の schedule で作る。
- `cli:docs/ja/specdojo/defaults/generated/pm-review-viewpoints.md` は生成物のため直していない。表示を合わせるには yaml-pages を作り直す。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）は runner が流す。
- 適用外の検証: `npm run validate:history-links`（変更した個票は project リポジトリにあり、project の package.json に `validate:history-links` スクリプトが定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VKKV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VKKV` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-VKKV` | merged    | not applicable | `5af791f072bdac5985ca0ac733b22e342c9d52e6` | 2026-12-13T13:06:19.503Z |
| `prj-0001:PJR-VKKV` | `vscode`   | `develop`          | `exec/prj-0001-PJR-VKKV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T13:06:19.503Z |

<!-- markdownlint-enable MD013 -->
