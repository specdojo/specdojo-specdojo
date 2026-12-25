---
specdojo:
  id: prj-0001:xer-pjr-h46y-20261225t001430z-1a78a25b
  type: exec-result
  task_id: PJR-H46Y
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H46Y/20261225T001430Z-1a78a25b/plan.md
  started_at: "2026-12-25T00:14:41.071Z"
  completed_at: "2026-12-25T01:35:40.492Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-H46Y の R 23 件と Q-04〜Q-10 の 7 件（すべて案 (a)）を、完成例 28 文書の日英で直した。見送りはない。英語版の `translated_from` を更新し、古い翻訳は 0 件。個票の作業内容と対応結果（番号ごとの表、検証、残課題、CHANGELOG の文案）を書いた。実装・テスト・保護された設定・CHANGELOG.md・status は変えていない。

## 2. 変更ファイル

- `cli:docs/en/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/samples/`: 28 件（変更 28 件）
- `cli:docs/ja/specdojo/samples/`: 28 件（変更 28 件）

## 3. 申し送り

- 確認してほしい点: Q-08 で `kinuya-accounting-prj-fact-ledger-sample` に足した M-10・M-11 は、承認された案 (a) のとおり `question`（仮置き）とした。直した後の `prj-fact-ledger-rulebook` は、範囲や業務の流れが変わる事実を `question`（待つ）とするため、仮置きのままでよいか判断が要る。
- M-10〜M-12 に左右される後の文書には `_ASSUMPTION_` の印がまだ無く、追跡先も未起票である。
- R-30 の残課題の `cop-index-sample`・`mtp-sample`・`bds-sample` は指示どおり直していない。`sysd-cross-cutting-policy-sample` にも `kinuya-decision-log` への参照が残る。
- `bps-rulebook`・`bps-recipe` に「現在庫が補充基準」の例が残る。Q-10 で完成例を販売可能数にそろえたため、合わせる候補になる。
- `cdfd-uc-sample` の図には、Q-09 で足した取り消しの返事を載せていない。再印刷の手順は `sf-sample` が参照する 2 つの運用手順に無い。
- 作業用のファイル `tmp/h46y/` の 4 つ（`a.py`・`rep.py`・`ja.mjs`・`run.mjs`）が残っている。`rm` が許可されず消せなかった。git 管理外で成果物には影響しないが、worktree の片付けのときに消してほしい。
- `docs:build` と採点は統合の後にオーケストレーターが確かめる。
- 適用外の検証: `validate:history-links`（project リポジトリの package.json にこの script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H46Y` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H46Y` | `cli`      | `feature/regrade-1225-fixes` | `exec/prj-0001-PJR-H46Y` | merged    | not applicable | `3a620cf02b1f8f053deea96c6eb57a181b91d81f` | 2026-12-25T01:36:23.794Z |
| `prj-0001:PJR-H46Y` | `vscode`   | `develop`                    | `exec/prj-0001-PJR-H46Y` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T01:36:23.794Z |

<!-- markdownlint-enable MD013 -->
