---
specdojo:
  id: prj-0001:xer-pjr-v6as-20261223t124822z-5fdc8b0e
  type: exec-result
  task_id: PJR-V6AS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V6AS/20261223T124822Z-5fdc8b0e/plan.md
  started_at: "2026-12-23T12:48:35.542Z"
  completed_at: "2026-12-23T13:05:34.318Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 前回の指摘がすべて外れた観点を level 4 にせず、grade result の任意の欄 `recheck` に残すようにした。level は外す前の値を保ち、verdict も外した指摘が残っていた場合より良くしない。各表示に観点と採点し直すコマンドを出し、テスト・コマンドリファレンス・個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 変更
- `cli:packages/docs-site/.vitepress/theme/GradeSummary.vue`: 変更
- `cli:packages/docs-site/.vitepress/theme/grade-summary-view.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/command-plan.ts`: 変更
- `cli:src/grade/previous-findings.ts`: 変更
- `cli:src/grade/result.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/review/grade.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/packages/docs-site/grade-records.test.ts`: 変更
- `cli:tests/src/dashboard/dashboard.test.ts`: 変更
- `cli:tests/src/grade/previous-findings.test.ts`: 変更
- `cli:tests/src/review/grade.test.ts`: 変更

## 3. 申し送り

- 扱いの決定: level を保ち、verdict に下限（`blocker` は `fail`、`major` は `needs-work`）を付ける案を採用した。level を保つだけでは major が消えて `pass` になりうる。一律の上限では level 1・2 の観点が上がり、点数から除くと score が上がる。一律に `pass` を禁じると minor だけの文書まで落ちる。
- 要再確認は `--without-previous-findings` の採点か、前回の結果に示す指摘が残っていない採点が済むと消える。前回の指摘を示した採点では引き継ぐ。要再確認がある `pass` では `evidence_baseline` を更新しない。
- 件数: Git の履歴で `dropped` が 1 以上の結果は 5 文書、外れた指摘は 21 件。前回は指摘があり今回は指摘なしで level 4 になった観点は 21 件。記録からは評価者の取り下げと区別できないため、すべて外れて level 4 になった観点は多くて 20 件と推定した（`_ASSUMPTION_`）。`bes-index` は `needs-work` から `pass` に上がっていた。
- CHANGELOG に書く事項: 前回と同じ指摘が根拠を失ってすべて外れた観点を、level 4 にせず「要再確認」（grade result の任意の欄 `recheck`）として残す。level は外す前の値を保ち、verdict も外した指摘が残っていた場合より良くしない。`--without-previous-findings` で採点し直すと消える。
- 文書サイトの `GradeSummary.vue` の見た目はブラウザーで確かめていない。
- 作業用の `tmp/count.py` と `tmp/edit.mjs` は、削除に承認が要るため project の worktree の `tmp/` に残っている（commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V6AS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V6AS` | `cli`      | `feature/grade-dropped-recheck` | `exec/prj-0001-PJR-V6AS` | merged    | not applicable | `58642dce14949ee0924dfafc8484a4bf4c77de51` | 2026-12-23T13:06:28.555Z |
| `prj-0001:PJR-V6AS` | `vscode`   | `develop`                       | `exec/prj-0001-PJR-V6AS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T13:06:28.555Z |

<!-- markdownlint-enable MD013 -->
