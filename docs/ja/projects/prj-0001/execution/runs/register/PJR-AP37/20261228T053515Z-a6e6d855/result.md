---
specdojo:
  id: prj-0001:xer-pjr-ap37-20261228t053515z-a6e6d855
  type: exec-result
  task_id: PJR-AP37
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AP37/20261228T053515Z-a6e6d855/plan.md
  started_at: "2026-12-28T05:37:15.183Z"
  completed_at: "2026-12-28T06:12:54.410Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 書き方の標準 6 件を全文読み、判定（確定してよい 2・直してから確定 2・indie が決める 2）、指摘 16 件（公開の前に直す 9・次の版で直す 7）、決めること 2 件を個票の対応結果に書いた。変更は個票 1 件だけで、製品のリポジトリは編集していない。使い捨てのリポジトリでの再現は、サンドボックスで node の実行が承認待ちになり、できなかった。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: Standard 記述標準=indie が決める、Guide 記述標準=直してから確定、Philosophy 記述標準=確定してよい、リファレンス記述標準=確定してよい、Sample 記述標準=indie が決める、Template 記述標準=直してから確定。理由・要点・指摘の場所と直し方は個票の対応結果にある。
- indie が決めること S-1: Standard 記述標準の章構成の表を、章の役割として読む（お勧め）か、章の名前を固定するか。実物 17 件のうち表の名前どおりは 6 件で、固定すると確定済みの Rulebook・Recipe 記述標準を含む 11 件の章の名前と、章の名前での参照を変えることになる。
- indie が決めること Sa-1: Sample 記述標準の「表の前に 1 文」の対象を、対応を示す表と確かめて受け入れる表に絞る（お勧め）か、全部の表のままにして 49 件を直すか、推奨に下げるか。確定済みの `cbt-contracts-sample.md`・`nfr-performance-sample.md`・`pm-plan-sample.md` も満たしていない。
- 公開の前に直す 9 件: S-1、S-2（判定基準を含む推奨表の行が何を求めるか読み取れない）、G-1（次に読む文書 2〜3件の数え方）、G-2（推奨表を 1 つ以上の行。表の無いガイドが 5 件）、Sa-1、Sa-2 と T-1（`npm run validate:schema:yaml` は利用者のリポジトリに無い）、Sa-3（`.github/instructions/sample.instructions.md` は npm の配布物に入らない）、T-2 の標準の文（`frontmatter_template` に置けるプレースホルダの範囲。`_PART_OF_` と `_APPLY_TO_` は生成処理が置き換えない）。直す todo の起票が要る。
- 次の版で直す 7 件: S-3（共通ラベルの意味の三重記載）、G-3、Sa-4（sample の置き場の `job-sequence.yaml`）、Sa-5（通しの sample 17 件が rulebook の `sample` 宣言に無く、`catalog validate` が警告する）、T-3（`_CONTEXT_` をプレースホルダ名に使うテンプレート）、T-4（`agent-members-template.yaml` の例外）、T-5（ほかのコマンドが置き換えるプレースホルダが表に無い）。別の todo にまとめる。
- 確かめられなかったこと: 使い捨てのリポジトリでの再現（T-2 の生成の直後の Frontmatter 検査の失敗、Sa-2・T-1 の `specdojo init` の直後に script が無いこと）は、ソースと `package.json` の読み直しだけで確かめた。英語版の標準 6 件は読んでいない。ガイドの文体は文末の検索だけである。
- 作業用のファイル `tmp/ap37/check.mjs` が project の worktree に残っている。実行も削除もサンドボックスで承認待ちになったためで、`tmp/` 配下なので commit の対象外である。削除は runner か人に任せる。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AP37` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                  | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-AP37` | `cli`      | `feature/next-0230` | `feature/standards-confirm-review-authoring` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T06:13:23.592Z |
| `prj-0001:PJR-AP37` | `vscode`   | `develop`           | `feature/standards-confirm-review-authoring` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T06:13:23.592Z |

<!-- markdownlint-enable MD013 -->
