---
specdojo:
  id: prj-0001:xer-pjr-zgdc-20261221t222622z-7b87c5cd
  type: exec-result
  task_id: PJR-ZGDC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZGDC/20261221T222622Z-7b87c5cd/plan.md
  started_at: "2026-12-21T22:28:46.669Z"
  completed_at: "2026-12-21T22:36:25.262Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の完了条件に対応した。cli:docs/ja/specdojo/recipes/dmd-recipe.md は変換の選別に移行先の仕様・制約の内訳と文字種変換・正規化を明記し、cli:docs/ja/specdojo/recipes/bps-recipe.md は主要例外が無い場合の書き方を rulebook の「例外・代替経路」への参照に置き換えて言い直しを除いた。個票の作業内容と対応結果も更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（2 回目）: 区分 Fixed。データ移行設計の recipe の変換の選別に文字種変換と正規化を加え、業務プロセス仕様の recipe で、主要例外が無い場合の書き方を rulebook への参照にまとめた。
- 採点の記録（run-id `kata-r4-1222`）は `docs/` 配下の検索で見当たらず、個票の完了条件に転記された指摘を基準に対応した。再採点は executor では行っていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-21T22:30:22.849Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZGDC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZGDC` | `cli`      | `feature/prj-0001/dmd-recipe-exclusion-check` | `exec/prj-0001-PJR-ZGDC` | merged    | not applicable | `84c7b03bc594c3a080963c726d1d23460baa11bd` | 2026-12-21T22:37:25.090Z |
| `prj-0001:PJR-ZGDC` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-ZGDC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:37:25.090Z |

<!-- markdownlint-enable MD013 -->
