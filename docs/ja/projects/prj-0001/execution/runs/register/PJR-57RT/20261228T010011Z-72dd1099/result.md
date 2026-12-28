---
specdojo:
  id: prj-0001:xer-pjr-57rt-20261228t010011z-72dd1099
  type: exec-result
  task_id: PJR-57RT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-57RT/20261228T010011Z-72dd1099/plan.md
  started_at: "2026-12-28T01:00:26.896Z"
  completed_at: "2026-12-28T01:10:19.351Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象 10 種の型（16 ファイル）を全文読み、型ごとに判定した。確定してよい 5 種（cdfd-mermaid-sequence・cnd-mermaid・cpd-mermaid・stsd・stsd-mermaid）、直してから確定 5 種（cdfd-d2・cdfd-d2-sequence・cdfd-mermaid・cnd・cxd-mermaid）。判定の表・直すことの一覧（F-1〜F-5）・決めること・型の要点を個票の対応結果に書いた。変えたのは個票だけで、型のファイルと `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 直してから確定の 5 件（個票の対応結果「直すことの一覧」F-1〜F-5）は、この項目では直していない。直す項目の起票が要る。F-1: `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md` 132〜133 行の例の線に class を付ける。F-2: `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md` 74 行の委譲先のグループの表示ラベルの決まりを、例（120 行）と `cdfd-sample`（143・252 行）に合わせる。F-3: `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md` 148 行の、D2 の図の中の凡例を前提にした文を直す。F-4: `cli:docs/ja/specdojo/templates/cnd-template.md` 125 行の確認結果の記入の指示を、rulebook と sample に合わせる。F-5: `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md` 36・38 行に Person の `👤` の決まりを足す。
- indie が決めること 1（F-2 の直し方）: 案 A（お勧め）は 74 行の決まりを「グループ名に『グループ』を添え、領域 ID の範囲を書く」に直す。案 B は決まりを残し、rulebook の例 2 か所と `cdfd-sample` 2 か所から「グループ」を取る。
- indie が決めること 2（確定は止めない）: 記法の型の frontmatter の `recipe`・`sample`・`template` の書き方が 3 通りある（CDFD の 4 種は `not-needed`、`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は主の型の ID、`stsd-mermaid` は `sample` だけ主の型の ID）。お勧めはすべて `not-needed` にそろえる案。`_ASSUMPTION_:` この 3 項目を読む実装への影響は確かめていないため、そろえるときは起票して実装を確かめる。
- 確定の後で直してもよいもの: `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md` 194 行の図直後の注記に使用線種が無い。`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は標準の章構成を使わず独自の章の名前で書いている。
- 確かめていないこと: 図の描画（SVG）と lint は流しておらず、図の構文の判断は本文を読んだ結果である。前の採点の結果のフォルダは読んでいない。Mermaid の CDFD 記法（`cdfd-mermaid`・`cdfd-mermaid-sequence`）を使った完成例は無く、rulebook の中の例だけで確かめた。
- 個票の作業内容の表は、起票時の雛形の行（再現を試す、直してテストを足す）をこの項目の実際の作業に書き換えて `done` にした。
- 確定してよいとした 5 種を `ready` にする変更は、この項目では行っていない。indie の判断の後に行う。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-57RT` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                    | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-57RT` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-diagram-notation` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:10:50.922Z |
| `prj-0001:PJR-57RT` | `vscode`   | `develop`           | `feature/kata-confirm-review-diagram-notation` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:10:50.922Z |

<!-- markdownlint-enable MD013 -->
