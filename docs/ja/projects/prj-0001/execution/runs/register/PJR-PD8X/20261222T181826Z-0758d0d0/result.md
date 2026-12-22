---
specdojo:
  id: prj-0001:xer-pjr-pd8x-20261222t181826z-0758d0d0
  type: exec-result
  task_id: PJR-PD8X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PD8X/20261222T181826Z-0758d0d0/plan.md
  started_at: "2026-12-22T18:18:40.829Z"
  completed_at: "2026-12-22T18:31:21.421Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 7 組の 14 件の英語版を cli:docs/en/specdojo/ に作成し、個票の作業内容と対応結果を更新した。行数と wikilink は原文と一致し、Prettier は通った。構造の検査の本体は executor では実行しておらず、親の検証 cli:test-docs に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cdfd-overview-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cpd-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cxd-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-overview-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdt-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cpd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cxd-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/cdfd-overview-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cdt-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cpd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cxd-sample.md`: 追加
- `cli:docs/en/specdojo/templates/cdfd-overview-template.md`: 追加
- `cli:docs/en/specdojo/templates/cpd-template.md`: 追加
- `cli:docs/en/specdojo/templates/cxd-template.md`: 追加

## 3. 申し送り

- 構造の検査 translation-structure は sandbox で起動が許可されず実行していない。error の有無は親の検証 cli:test-docs で確かめる。用語の warning は未確認なので、レビューで確かめる。
- cdfd-overview-template の D2 の 2 行に「〜」が残る。かな・漢字のない行は構造の検査が原文と同じ内容を求めるため変えられない。本文の範囲の書き方は to にしたので、この 2 行だけ書き方が違う。原文か検査の扱いを決める必要がある。
- cdfd-overview の recipe と template の「今の方式」は、rulebook の「プロセスグループ方式」と同じ process-group style と訳した。原文も同じ語にそろえるのがよい。
- 用語集に無く訳語を決めた語（business grouping、process-group style、coding scheme、shelf label tag、store copy など）と、参照先の英語版が無いまま先に訳した見出し・表題の一覧は、個票の対応結果に書いた。用語集への追加と、参照先を訳すときの照合が要る。
- 作業用の tmp/t.mjs（1 行、commit の対象外）が project の worktree に残っている。削除のコマンドが許可されなかったため、親か人が消す。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PD8X` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PD8X` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-PD8X` | merged    | not applicable | `2d6cd3687e8beedd6286de12d61a35723c7e1e13` | 2026-12-22T18:32:01.889Z |
| `prj-0001:PJR-PD8X` | `vscode`   | `develop`              | `exec/prj-0001-PJR-PD8X` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T18:32:01.889Z |

<!-- markdownlint-enable MD013 -->
