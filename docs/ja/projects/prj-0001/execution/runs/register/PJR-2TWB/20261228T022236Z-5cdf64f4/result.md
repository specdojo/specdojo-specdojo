---
specdojo:
  id: prj-0001:xer-pjr-2twb-20261228t022236z-5cdf64f4
  type: exec-result
  task_id: PJR-2TWB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2TWB/20261228T022236Z-5cdf64f4/plan.md
  started_at: "2026-12-28T02:23:38.598Z"
  completed_at: "2026-12-28T02:43:32.491Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- `dct-kata.yaml` から廃止済みの `opd-sample`・`opr-sample` を外して分冊 7 件の `depends_on` を `opr-index-sample` に直し、古い採点結果 2 件を削除した。`grade list`・`catalog validate`・`exec validate` を確かめ、ほかに廃止文書や無いパスを指すカタログ項目・採点記録の一覧を個票に記録した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml`: 変更、+5 / -49 行
- `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.opd-sample.yaml`: 削除、+0 / -304 行
- `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.opr-sample.yaml`: 削除、+0 / -166 行

## 3. 申し送り

- ほかに廃止文書（`status: deprecated` または `trash/`）や無いパスを指すカタログ項目と採点記録の調査結果（全件の一覧は個票 `pjr-2twb-stale-ops-sample-grade-cleanup.md` の 5.2 節に記録）: (1) カタログ項目は廃止文書を指すものが 15 件（`dct-kata.yaml` の旧テスト仕様 sample 13 件、`dct-planning.yaml` の `trash/` にある旧 Data Flow 計画 2 件。`dct-kata.yaml` の 13 件により `grade list --target deliverable --verdict needs-work` で `etc-index-sample`・`itc-index-sample`・`tsp-index-sample` が選ばれる）、未作成の計画成果物が 16 カタログ計 81 件。(2) 採点記録は `results/cli/` に無いパスを指す結果が 21 件（`trash/` へ移った旧 CDFD の旧パス 6 件、削除・改名された `kinuya-accounting-*` 15 件）と廃止文書を指す結果が 51 件（`trash/` の旧 CDFD 7 件、`deprecated` の型文書 44 件）、`criteria/` に旧パス 12 件と `deprecated` 13 件、`pipeline/` にリポジトリ分割前の旧パス 4 件がある。片付ける範囲の判断が必要であれば別項目で扱う。
- 適用外の検証: `npm run validate:schema:file`（project リポジトリの package.json に validate:schema:file script が定義されていないため）
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が定義されていないため（単一ファイルの npx specdojo-docs-lint history-links は別途実行して通過を確認済み））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2TWB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-2TWB` | `cli`      | `feature/next-0230` | `feature/stale-ops-sample-grade-cleanup` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T02:44:28.505Z |
| `prj-0001:PJR-2TWB` | `vscode`   | `develop`           | `feature/stale-ops-sample-grade-cleanup` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T02:44:28.505Z |

<!-- markdownlint-enable MD013 -->
