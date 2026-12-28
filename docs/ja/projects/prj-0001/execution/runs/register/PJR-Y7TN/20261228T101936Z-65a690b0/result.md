---
specdojo:
  id: prj-0001:xer-pjr-y7tn-20261228t101936z-65a690b0
  type: exec-result
  task_id: PJR-Y7TN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Y7TN/20261228T101936Z-65a690b0/plan.md
  started_at: "2026-12-28T10:19:51.454Z"
  completed_at: "2026-12-28T10:33:12.047Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象の型 9 種（rulebook・recipe・sample・template の計 24 ファイル）を全文読み、判定を個票の対応結果に書いた。確定してよい 3 種（bes-index・cdfd-uc・sf-index）、直してから確定 3 種（bps・dmd・cdsd、直すこと F1〜F6）、indie が決める 3 種（dmd-index は D1、uis・clis は D2）。個票のほかのファイルと status は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: 確定してよい = bes-index・cdfd-uc・sf-index。直してから確定 = bps（F1・F2）・dmd（F3・F4）・cdsd（F5・F6）。indie が決める = dmd-index（D1）・uis と clis（D2）。型ごとの理由と要点は個票の対応結果「型ごとの判定」「型の要点」にある。
- F1（bps）: cli:docs/ja/specdojo/recipes/bps-recipe.md の 33・40・105・164 行が rulebook の章を読むよう指しており、recipe だけを読む進め方では BPS を作る組を選べない。recipe-authoring-standard の「記述ガイド」に反する。recipe の言葉で書き直す案を個票に書いた。
- F2（bps）: cli:docs/ja/specdojo/rulebooks/bps-rulebook.md の 145 行と bps-recipe.md の 164 行が `npm run lint:md`・`npm run lint:fm` を条件なしで指す。init は script を作らないため、利用者のリポジトリでは動かないことがある。ほかの 8 種と同じ「リポジトリの検証で扱う」に替える案。
- F3（dmd）: cli:docs/ja/specdojo/templates/dmd-template.md の 18 行の H1 が `# _DELIVERABLE_NAME_` で、dmd-rulebook.md の 47 行の決まり（`# データ移行設計: &lt;対象名&gt;`）と食い違う。template を `# データ移行設計: _TARGET_NAME_` に替える案。
- F4（dmd）: cli:docs/ja/specdojo/recipes/dmd-recipe.md の 18 行が sample を wikilink で指す。H1 の形だけを残す案。
- F5（cdsd）: cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md の 38 行が `title` の併記を勧めるが、deliverable-frontmatter.schema.yaml は `specdojo:` の下に `title` を持たず、書くと Frontmatter の検査で落ちる。この句を消す案。
- F6（cdsd）: cdsd-rulebook.md の 33 行の文書 ID の形がプロジェクト成果物だけ。プロダクト仕様の `cdsd-&lt;term&gt;` を足し、dmd・uis・clis と同じ書き方にそろえる案。
- D1（dmd-index、indie の判断）: 必須の章の見出し「関連ドキュメント（必須）」（dmd-index-rulebook.md 55 行、dmd-index-sample.md 66 行）をこのまま確定するか。お勧めは「関連ドキュメント」に改める（dmd の同じ章と名前がそろい、直すのは 2 行）。
- D2（uis・clis、indie の判断）: uis-rulebook.md 26・47 行の「画面索引」と clis-rulebook.md 25・57 行の「上位の索引」に当たる型が無い。選択肢は A: ID の形（`uis-index`・`clis-index`）を今の rulebook に予約として書く、B: 今のまま確定、C: 「索引を作る場合は」に弱める。お勧めは A（prj-0001 のカタログは既に `clis-index` を宣言している）。
- 判定の理由には入れていない点: cdsd-rulebook.md の 120・121・123 行の禁止事項は理由の欄が `-` のまま。cdsd を直すときに一緒に直せる。
- 残課題: F1〜F6 の直しと D1・D2 の決定の反映は、この項目では行っていない。型を直す todo は起票していない。`status` を `ready` にするのは indie の判断の後。
- `npx specdojo catalog validate --project prj-0001` は全カタログ OK で終了コード 0。`based_on を検証する文書が見つかりません` の WARN は未作成の成果物についてのもので、今回の変更とは関係しない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Y7TN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-Y7TN` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-business` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T10:33:39.935Z |
| `prj-0001:PJR-Y7TN` | `vscode`   | `develop`           | `feature/kata-pre-confirm-business` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T10:33:39.935Z |

<!-- markdownlint-enable MD013 -->
