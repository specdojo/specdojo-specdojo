---
specdojo:
  id: prj-0001:xer-pjr-fjvr-20261223t142636z-f7b7c742
  type: exec-result
  task_id: PJR-FJVR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FJVR/20261223T142636Z-f7b7c742/plan.md
  started_at: "2026-12-23T14:29:41.890Z"
  completed_at: "2026-12-23T17:30:22.606Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- PJR-FJVR の監査結果を個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-fjvr-audit-0200-docs-quality.md` の「対応結果」に記録した（変更はこの 1 ファイルのみ。コード・テスト・他の文書は未変更）。見つけた問題は 22 件（高 0・中 11・低 11）、外した候補は 12 件。確かめたもの: 個票に挙げた cli `src` の grade・review・catalog・schedule（build）・trace・test-docs・dashboard と `packages/docs-lint`、`packages/docs-site` の `.vitepress/config.mts` などを読み、高・中の項目は呼び出し元と既存のテストに当てた。実際に動かして確かめたのは No 3（`--project` 省略時に `current_project` が無視される）だけで、ほかは読解による。確かめていないもの: `src/grade/run.ts` の大半、`src/schedule` の生成部分、`src/job`、`src/routine`、`src/kata`、`packages/docs-site` の大半は読んでおらず未監査。plan に `targets` の宣言がないため `target_coverage` は付けていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 見つかった不具合の修正は、内容を indie に見せてから進める（個票の入力の指示）。executor は起票も修正もしていない。
- 読まなかった範囲（`src/grade/run.ts` の大半、`src/schedule` の生成部分、`src/job`、`src/routine`、`src/kata`、`packages/docs-site` の大半）は未監査。追加の監査をするかは indie の判断が要る。
- No 1（日本語ファイル名が `lint:md:changed`・`lint:fm:changed` で読み飛ばされる）の再現は、executor の権限で一時リポジトリの git 操作が拒否されたため動かしていない。日本語名の Markdown を変更した状態で `npm run lint:md:changed` を流せば確かめられる。
- 実際に動かして確かめたのは No 3 だけ（`npx specdojo catalog validate` を `--project` なしで流すと `prj-0000` を見て exit 1）。ほかの項目はコードの読解と既存のテストの確認による。
- No 9（文書サイトで Markdown 中の生の HTML・script が有効になる）は、個票の条件に従い再現の手順を書かず、場所と直し方だけを記録した。
- 起票のまとまりの案は A〜J。0.20.0 の前の候補は A（No 1・11）、B（No 2・10）、C（No 3）、G（No 8）。No 4・9・18 は方針の判断が先に要る。
- 全件のテストと markdownlint は executor では流していない（コード未変更。lint は親の検証 `lint-md`・`lint-md-changed` に任せる）。
- 一時ファイルは作っていない。`git commit`・push・result の更新・`pjr-index.md` と個票の状態の変更はしていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` にこの script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FJVR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch   | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-FJVR` | `cli`      | `feature/audit-0200` | `exec/prj-0001-PJR-FJVR` | unchanged | not applicable | not applicable (no changes) | 2026-12-23T17:31:13.019Z |
| `prj-0001:PJR-FJVR` | `vscode`   | `develop`            | `exec/prj-0001-PJR-FJVR` | unchanged | not applicable | not applicable (no changes) | 2026-12-23T17:31:13.019Z |

<!-- markdownlint-enable MD013 -->
