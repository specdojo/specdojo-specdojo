---
specdojo:
  id: prj-0001:xer-pjr-ggn8-20261225t113112z-cd5096ea
  type: exec-result
  task_id: PJR-GGN8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GGN8/20261225T113112Z-cd5096ea/plan.md
  started_at: "2026-12-25T11:31:23.683Z"
  completed_at: "2026-12-25T11:52:03.897Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- template を宣言しない型では、rulebook の「本文要件」の表が必須とする章を運用・検証の章に数えないようにした。回帰テスト、grade の説明（日英）、個票をそろえた。再開後は、一時ファイルが無いことを確かめ、個票の作業内容 No.3 を done にし、残課題から一時ファイルの記述を消した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:src/grade/size-metrics.ts`: 変更
- `cli:tests/docs/specdojo/english-docs-japanese.test.ts`: 変更
- `cli:tests/src/grade/size-metrics.test.ts`: 変更

## 3. 申し送り

- 数え直しで指標の判定が変わる文書は 13 件（nfr の完成例 8 件、nfr 以外 5 件）。nfr 以外は `atc-index-sample`、`cdsd-planning`、`cdsd-sharing`、`sf-task-execution`、`sf-sample`。どれも rulebook が必須とする本体の章が外れた結果で、型ごとの例外を作らないため nfr だけには絞っていない。一覧と理由は個票の対応結果にある。
- 英語の rulebook（`kata_locale: en`）の表は読まず、今までの数え方に戻る。数える語の既定は日本語だけのため、既定の設定では差が出ない。
- 統合の後に、オーケストレーターが nfr の採点し直しと `docs:build` を行う。
- CHANGELOG に書く事項（変更）: 採点の大きさの指標で、template の無い型（非機能要件など）も、rulebook の「本文要件」の表が必須とする章（「測定・検証方法」など）を、運用・検証の章に数えないようにしました（PJR-GGN8）。
- 保護された設定の変更は不要。判断が要るものは無い。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GGN8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GGN8` | `cli`      | `feature/fixes-1225-impl` | `exec/prj-0001-PJR-GGN8` | merged    | not applicable | `4af0400c821dd1ffa6542a5e9f78b9ac378d33da` | 2026-12-25T11:52:49.458Z |
| `prj-0001:PJR-GGN8` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-GGN8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T11:52:49.458Z |

<!-- markdownlint-enable MD013 -->
