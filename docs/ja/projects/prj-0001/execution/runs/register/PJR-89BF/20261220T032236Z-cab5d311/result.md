---
specdojo:
  id: prj-0001:xer-pjr-89bf-20261220t032236z-cab5d311
  type: exec-result
  task_id: PJR-89BF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-89BF/20261220T032236Z-cab5d311/plan.md
  started_at: "2026-12-20T03:22:49.176Z"
  completed_at: "2026-12-20T03:25:52.013Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- dmd-recipe と dmd-template を cli に draft で作成し、dmd-rulebook の recipe・template の欄を直した。参照表の dmd の行も更新した。個票を更新した。grade は統合後にオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 追加
- `cli:docs/ja/specdojo/templates/dmd-template.md`: 追加

## 3. 申し送り

- 統合後に specdojo:dmd-recipe と specdojo:dmd-template を grade し、結果を個票の対応結果へ書く（個票の作業内容 No.5 は open）。
- dmd-recipe.md は 12044 バイトで、似た型の cpd-recipe（8754 バイト）を超える。rulebook の章が 10 あり、各章に問いとコツを置いたため。
- deliverables-reference.md は生成ファイルだが、index kata-column の実行に承認が要り実行できなかったため、dmd の行の te・re を手で直した。統合後に specdojo build --only index で差分が出ないか確かめる。
- 個票の CHANGELOG に書く事項: 区分 Added。文案: データ移行設計（対象別）の recipe と template（dmd-recipe・dmd-template）を追加した。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-89BF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-89BF` | `cli`      | `feature/prj-0001/dmd-undecided` | `exec/prj-0001-PJR-89BF` | merged    | not applicable | `38fd1d46d3bb10ee643e8a75cc5bfe6ed80133d4` | 2026-12-20T03:33:41.034Z |
| `prj-0001:PJR-89BF` | `vscode`   | `develop`                        | `exec/prj-0001-PJR-89BF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T03:33:41.034Z |

<!-- markdownlint-enable MD013 -->
