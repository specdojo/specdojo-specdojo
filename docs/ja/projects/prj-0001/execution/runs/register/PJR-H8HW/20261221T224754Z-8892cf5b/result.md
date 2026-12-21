---
specdojo:
  id: prj-0001:xer-pjr-h8hw-20261221t224754z-8892cf5b
  type: exec-result
  task_id: PJR-H8HW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H8HW/20261221T224754Z-8892cf5b/plan.md
  started_at: "2026-12-21T22:48:10.973Z"
  completed_at: "2026-12-21T22:55:17.235Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の対象 3 ファイル（`ifx-cmd-git-cli`・`opr-docs-site-publishing`・`cdfd-overview`）を実装と workflow の実物に合わせて直し、個票の作業内容・対応結果・残課題を更新した。公開手順に足した `gh` コマンドと成果物の検査は実物では流していない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 変更

## 3. 申し送り

- stable の戻し方を「公開済みの `v*` のタグは消さず、打ち消したパッチ版を出す」とした。同じタグで npm にも公開されるため、この方針でよいかを利用者が確かめる。
- 公開を止める手順（workflow の無効化・実行の取り消し・Unpublish）と、成果物による公開後の確かめは、実物では流していない。次の公開のときに 1 回流して確かめる。停止の確かめの時期は利用者が決める。
- `opr-docs-site-publishing` はオーケストレーターが `gh workflow run` を流すとするが、`project:.specdojo/claude/settings.orchestrator.json` は拒む。担い手を利用者にするか、許可を足すかを決める。
- `github-pages` の environment が許す ref について、運用メモは `main` も挙げ、`tsd-docs-site-hosting` は `v*` と `site/next` だけを挙げる。実際の設定を確かめてそろえる。
- CHANGELOG に書く事項: 文書サイトの運用手順に、手動公開の `--ref`、前の版への戻し方、再配備を抑える停止の手順、公開してはいけないページの確かめを足した。git の連携仕様の出力の上限と再試行を、起動の経路ごとに分けた。
- 作業用の `tmp/h8hw-edit.py` が project の worktree に残っている（`rm` が許可されず消せなかった。中身は使わなかった編集用スクリプトで、`tmp/` は commit の対象外）。worktree の片付けのときに消す。
- 1 回目からの残課題（認証方式の標準・gh の書き込み・時間上限と並列数の未決、`cnd-specdojo` の留保など）は、個票の「残課題」に残した。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの `package.json` に `validate:history-links` script が無い（実行すると Missing script）。個票には Markdown リンクを書いていない）
- 人の確認が必要: `gh run download &lt;run_id&gt; --repo &lt;リポジトリ&gt; --name github-pages --dir tmp/pages`（公開後の確かめと停止の手順は、GitHub の認証と本番の workflow の操作が要る。次の公開のときに、手順どおりに動くかを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H8HW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H8HW` | `cli`      | `feature/prj-0001/product-docs-stale-facts` | `exec/prj-0001-PJR-H8HW` | merged    | not applicable | `6311b9b42f762ea94c069d09cd327f7f6bf5fa2d` | 2026-12-21T22:55:58.234Z |
| `prj-0001:PJR-H8HW` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-H8HW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:55:58.234Z |

<!-- markdownlint-enable MD013 -->
