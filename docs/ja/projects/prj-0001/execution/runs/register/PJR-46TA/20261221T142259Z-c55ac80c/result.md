---
specdojo:
  id: prj-0001:xer-pjr-46ta-20261221t142259z-c55ac80c
  type: exec-result
  task_id: PJR-46TA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-46TA/20261221T142259Z-c55ac80c/plan.md
  started_at: "2026-12-21T14:31:42.089Z"
  completed_at: "2026-12-21T15:25:31.858Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- mip-index の recipe と template を draft で新規に作り、rulebook の宣言と参照表をそろえた。下流の成果物を作らない条件、手入力の移行での欄の読み替え、検証計画を作らない条件、移行の手順と例外の書き分けを mip-index・dmd-index・dmd の型に足した（G-10・G-17・G-21・G-27）。確かめた成果物は cli の rulebook 3 本・recipe 2 本・template 2 本・deliverables-reference.md と個票 PJR-46TA。全件のテストと docs:build、統合後の grade は未確認。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/templates/dmd-template.md`: 変更
- `cli:docs/ja/specdojo/recipes/mip-index-recipe.md`: 追加
- `cli:docs/ja/specdojo/templates/mip-index-template.md`: 追加

## 3. 申し送り

- 統合の後に、変わった 7 文書（mip-index・dmd-index・dmd の rulebook、mip-index・dmd の recipe と template）を grade する。
- 範囲の外: kinuya-accounting-dmd-opening-balance-sample の「関連ドキュメント」は `dmd-index` を未作成としている。「`dmd-index`: 作らない。対象別の設計が本書 1 つで足り、共通方針も本書に書くため」へ直すかを決める。
- 範囲の外: kinuya-accounting-mip-index-sample の「移行後ハイパーケア方針」に「`dmd-index` は作らない。データ移行設計が 1 つで足りるため」を足すかを決める。
- 範囲の外: dct-migration-planning-template には `dmd-&lt;term&gt;` の宣言が無く、規模 medium では `mip-index` だけが作られる。medium に `dmd-&lt;term&gt;` の見本の行を足すかを決める。
- 個票の対象一覧に無い cli:docs/ja/specdojo/references/deliverables-reference.md の `mip-index` の行も、recipe・template の登録として変えた。
- CHANGELOG に書く事項（Added）: 移行計画（`mip-index`）の recipe と template を追加した。
- CHANGELOG に書く事項（Changed）: 移行計画とデータ移行設計の型に、小さな移行の書き方を足した。下流の文書を作らなくてよい条件、手入力の移行での欄の読み替え、検証計画を作らずデータ移行設計の照合で終えてよい条件、移行の手順と例外の書き分けを定めた。
- 作業用の project worktree の `tmp/e.py` は削除が許可されず残っている。`tmp/` は commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-46TA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-46TA` | `cli`      | `feature/prj-0001/kata-migration-from-kinuya-run` | `exec/prj-0001-PJR-46TA` | merged    | not applicable | `311292ea9854c2d982d90ad7fdee8f3d0b8e4f19` | 2026-12-21T15:35:13.725Z |
| `prj-0001:PJR-46TA` | `vscode`   | `develop`                                         | `exec/prj-0001-PJR-46TA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:35:13.725Z |

<!-- markdownlint-enable MD013 -->
