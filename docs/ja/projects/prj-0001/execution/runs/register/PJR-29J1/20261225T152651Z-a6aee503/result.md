---
specdojo:
  id: prj-0001:xer-pjr-29j1-20261225t152651z-a6aee503
  type: exec-result
  task_id: PJR-29J1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-29J1/20261225T152651Z-a6aee503/plan.md
  started_at: "2026-12-25T15:27:04.107Z"
  completed_at: "2026-12-25T16:08:21.481Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- cli の v0.20.0〜v0.21.0 の src・packages・tools の差分を全行読み、前回の推測 13 件を差分と現行コードで確かめ直して、指摘 22 件（重さ中 1 件、ほかは低）を個票の対応結果の表に書いた。再現は executor の権限ではできず未実施で、手順と期待する結果を表に書いた。コード・設定・CHANGELOG は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 重さが中の指摘は No.1 だけ: `repos` を宣言した project では、統合の事前検査が変更の無いプロダクトを `unchanged` と記録し、`integratedRepoNames` がそれを統合済みに数えるため、何も統合していない run でも `exec run --register &lt;ID&gt; --worktree --resume --resume-from executor` が断る（PJR-TJ56 の直しが効かない）。場所は cli の `src/exec/pipeline-state.ts` 337〜349 行、`src/exec/repo-integration.ts` 794〜826 行、`src/exec/register-resume.ts` 43〜56 行。直すかは indie が決める。
- 再現は 1 件も実施していない。executor の権限では、リポジトリの外の一時ディレクトリの作成と `node -e`・`python3` の実行が承認待ちで止まる。直すと決めたものは、直す項目の中で失敗するテストを先に書いて確かめる。まず No.1 を確かめるとよい。
- 確度の内訳: 差分と現行コードで経路を追ったもの（確認）が 12 件、読んだ範囲からの見込み（推測）が 10 件。No.16（Frontmatter の `head` の script を `active-content` が警告しない）は VitePress の動きを記憶で書いており、サイトでは確かめていない。
- 未監査: `changed-files.txt` にあるが資料の差分に無いファイル（`lefthook.yml`、`.remarkrc.yaml`、`vitest.docs.config.ts`、`vitest.unit.config.ts`、`templates/claude/`・`templates/opencode/`、`.claude/agents/`・`.opencode/agents/`）。完了条件の src・packages・tools の外だが、`templates/` は配布する agent の権限の設定（PJR-XCFD）を含む。現行の `templates/claude/settings.review.json` の許可が `Edit(docs/*/projects/**/exec/results/**)` であることだけ確かめた。
- 既知の未決との重なりは、指摘にかかわる個票 15 件の残課題と比べた（PJR-GGN8・PJR-APTB・PJR-9S0T・PJR-XDVE・PJR-SXJS と重なるものを個票に書いた）。登録簿の一覧は plan の決まりで読んでおらず、ほかの開いている項目との重なりは確かめていない。
- No.22: cli の `package.json` から `validate:schema:job-run` が消え、`validate:schema` からも外れた。理由が `commits.txt` と `changelog.md` に無い。project のリポジトリの同名の script は `execution/runs/job/**/job-run.json` を見るため、古い置き場の指定を消しただけの見込みだが、意図した削除かを確かめてほしい。
- 個票の作業内容の表は、行 1・3 を `done`、行 2（直す）を `open` のままにして理由をメモに書いた。行 2 は本項目の完了条件で行わない作業である。
- 見つけた 22 件を直すか、起票するかは indie が決める。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの `package.json` に `validate:history-links` の script が無い（`npm run` が Missing script で終わった）。`npx specdojo-docs-lint history-links` は executor の権限で承認待ちになった。個票に Markdown リンクの形（`](`）が 0 件であることを grep で確かめた。）
- 適用外の検証: `specdojo catalog validate`（変えたのは登録簿の個票 1 件だけで、カタログと成果物の文書は変えていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-29J1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-29J1` | `cli`      | `feature/night-1226-audit` | `exec/prj-0001-PJR-29J1` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:09:06.962Z |
| `prj-0001:PJR-29J1` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-29J1` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:09:06.962Z |

<!-- markdownlint-enable MD013 -->
