---
specdojo:
  id: prj-0001:xer-pjr-v9rd-20261228t003224z-c7d72860
  type: exec-result
  task_id: PJR-V9RD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V9RD/20261228T003224Z-c7d72860/plan.md
  started_at: "2026-12-28T00:33:00.863Z"
  completed_at: "2026-12-28T00:43:02.344Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 型 7 種（20 ファイル）を全文読み、判定を個票の対応結果に書いた。確定してよい 3（bes-index・bps・cdfd-uc）、直してから確定 3（gl・dmd-index・dss）、indie が決める 1（dmd）。変えたのは個票 docs/ja/projects/prj-0001/controls/project-register/pjr-v9rd-kata-confirm-review-business-data.md だけで、型と `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: 確定してよい = bes-index・bps・cdfd-uc。直してから確定 = gl・dmd-index・dss。indie が決める = dmd。型ごとの理由・直すことの一覧・型の要点は個票の「対応結果」にある。
- F1 gl: cli:docs/ja/specdojo/rulebooks/gl-rulebook.md の 65 行。参照検査の `node packages/docs-lint/bin/specdojo-docs-lint.js glossary-references` は specdojo-cli にしか無いパスで、利用者のリポジトリでは動かない。構造検査の `npm run validate:schema:file` もこの project のリポジトリの package.json に無い。案: `npx specdojo-docs-lint yaml-schema --schema docs/specdojo/schemas/v1/gl.schema.yaml --data &lt;対象.yaml&gt;` と `npx specdojo-docs-lint glossary-references &lt;対象.yaml&gt;` に替える。
- F2 dmd-index: cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md の 23 行。`_UNDECIDED_` の箇条書きが `recipe`・`template` の要否を未判断と書き、7・9 行の `not-needed` と矛盾する。扱い先の PJR-WYTX は 2026-11-29 に完了済み。前の採点の minor の finding 2 件と同じ点。案: 23 行を消す（理由を残すなら dss の rulebook と同じ形で `not-needed` の理由を書く）。
- F3 dss: cli:docs/ja/specdojo/rulebooks/dss-rulebook.md の 45 行。配置と ID の文が、プロダクト成果物の ID にも `&lt;project-id&gt;:dss-&lt;term&gt;` を付けると読める。案: 文を分け、プロダクト成果物は `dss-&lt;term&gt;`、プロジェクト限定は `&lt;project-id&gt;:dss-&lt;term&gt;` と書く。
- D1 dmd（indie が決める）: cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md の 43 行。`&lt;term&gt;` を「用語集(GL)の論理名キー」とし「用語集を作るときにそのキーを登録します」と書くが、gl の型は `tm-` の ID と `term` だけを持ち、schema は項目の追加を許さないため登録先が無い。同じ文言がほかの 10 本の rulebook（mtp・cop・otp・opd・opr・atc-index・etc-index・itc-index・stc-index・utc-index）にある。選択肢 A: dmd の 1 行だけ「対象のデータ領域を表す英小文字 kebab-case の名詞句」に直して確定し、残り 10 本は別の todo。選択肢 B: 今のまま確定し 11 本をまとめて別の todo。お勧めは A。
- 確定の後でよい直し 4 件: (1) bes-index の rulebook 43 行の「BES 作成ルールの行削除の選択肢」は bes の rulebook に無い。(2) bes の rulebook 29 行の略称 BEL と bes-index の BES Index の不一致。(3) bps の rulebook 150・151 行と dmd-index の rulebook 89 行は禁止事項の理由が `-`。(4) dmd の rulebook 45 行の H1 の形と template 18 行の `# _DELIVERABLE_NAME_` の差。
- 個票の作業内容の表の 2 行目（直してテストを足す）は `open` のまま残した。理由: 調べるだけの項目で、個票のほかのファイルは変えない（完了条件）。直しは F1〜F3 と D1 の案を別の項目で行う。
- 確かめられなかったこと: gl の sample への `specdojo-docs-lint glossary-references` と `yaml-schema` は、executor の権限で承認が要り実行できなかった。sample の `category`・`relatedTerms` の ID がすべて同じファイルにあることは目で確かめた。構造検査は親の検証 cli:validate-schema が流す。
- cli の作業ツリーに差分が無いことを確かめる `git status` も承認が要り実行できなかった。executor は cli と vscode のファイルを編集していない。project 側の `git status --short` では、個票と runner の pipeline-state.json だけが変わっている。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V9RD` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                 | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-V9RD` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-business-data` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:43:31.259Z |
| `prj-0001:PJR-V9RD` | `vscode`   | `develop`           | `feature/kata-confirm-review-business-data` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:43:31.259Z |

<!-- markdownlint-enable MD013 -->
