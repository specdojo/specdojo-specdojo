---
specdojo:
  id: prj-0001:xer-pjr-98j1-20261215t104305z-3b41e7dd
  type: exec-result
  task_id: PJR-98J1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-98J1/20261215T104305Z-3b41e7dd/plan.md
  started_at: "2026-12-15T10:43:23.495Z"
  completed_at: "2026-12-15T10:52:21.372Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- imp-data-rulebook の itc 参照を CBT の契約一覧へ付け替え、sysd-critical-flows の rulebook・template・sample の ITC・ETC 参照も揃えた。grep の結果と残したものは個票の対応結果に記録した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-critical-flows-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/sysd-critical-flows-template.md`: 変更

## 3. 申し送り

- `cli:docs/ja/specdojo/references/command-reference.md` の `test-docs` 設定例（`atc-index`・`utc-index`・`trc-requirements-to-tests`）を CBT に合わせるかは未判断。コマンド仕様の見直しとして別件にするか確認が必要。
- 親の検証（lint:md など）は runner が流す。executor は流していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-98J1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-98J1` | `cli`      | `develop`          | `exec/prj-0001-PJR-98J1` | merged    | not applicable | `13049ccfe7682e78e5b06a842fce15e35adb59bd` | 2026-12-15T10:59:37.101Z |
| `prj-0001:PJR-98J1` | `vscode`   | `develop`          | `exec/prj-0001-PJR-98J1` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T10:59:37.101Z |

<!-- markdownlint-enable MD013 -->
