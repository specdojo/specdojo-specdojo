---
specdojo:
  id: prj-0001:xer-pjr-svpc-20261213t170751z-0ebbe762
  type: exec-result
  task_id: PJR-SVPC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SVPC/20261213T170751Z-0ebbe762/plan.md
  started_at: "2026-12-13T17:07:59.252Z"
  completed_at: "2026-12-13T17:11:10.003Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cbt-contracts の rulebook・sample・recipe・template を grade の全 finding とレビュー指示に沿って修正し、個票の対応結果を記入した。sample は約 4,550 字で 5,000 字以内。status は draft のまま。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は run の後にオーケストレーターが行う（個票の作業内容 No 2 は open）。
- sample に足した 3 行（コマンドの引数・印刷の引数の渡し方・印刷の同時起動）の正本の箇所は、CLI 仕様「操作とコマンド参照」と `ifx-cmd-sample` の `files.inputs`・`execution.max_parallel`。grade で実在と粒度を確かめてほしい。
- 個票の対応結果に recipe F006 の『冒頭で定義』と書いたが、実際は手順 2 に括弧書きで定義した（章冒頭ではない）。再 grade で不足と判定されたら追記する。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SVPC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SVPC` | `cli`      | `develop`          | `exec/prj-0001-PJR-SVPC` | merged    | not applicable | `f802e68092c9cdcddc95d417c4f6d181411e99e9` | 2026-12-13T17:18:21.443Z |
| `prj-0001:PJR-SVPC` | `vscode`   | `develop`          | `exec/prj-0001-PJR-SVPC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T17:18:21.443Z |

<!-- markdownlint-enable MD013 -->
