---
specdojo:
  id: prj-0001:xer-pjr-cp3b-20261217t153407z-55f3e5e6
  type: exec-result
  task_id: PJR-CP3B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CP3B/20261217T153407Z-55f3e5e6/plan.md
  started_at: "2026-12-17T15:34:16.196Z"
  completed_at: "2026-12-17T15:47:31.247Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 採点の側は、指摘の対象そのものの行と任意の引用（`QUOTE`）を記録し、`grade apply` が引用を本文と照合して行を直すようにした。空行・表の罫線・コードの囲みは記録しない。サイトの側は、記録した文を今の本文から探し直し、章の見出しと Frontmatter を含む行番号で示す。見つからない指摘は行番号を出さず、採点の後に変わった箇所と明示する。再評価の plan、schema、コマンドリファレンス、個票も合わせた。足したテストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 変更
- `cli:packages/docs-site/.vitepress/theme/GradeSummary.vue`: 変更
- `cli:packages/docs-site/.vitepress/theme/grade-summary-view.ts`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/core.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/packages/docs-site/grade-records.test.ts`: 変更
- `cli:packages/docs-site/.vitepress/finding-location.ts`: 追加
- `cli:src/shared/finding-location.ts`: 追加
- `cli:tests/src/grade/finding-location.test.ts`: 追加
- `cli:tests/src/shared/finding-location.test.ts`: 追加

## 3. 申し送り

- 足したテスト（`cli:tests/src/shared/finding-location.test.ts`、`cli:tests/src/grade/finding-location.test.ts`、`cli:tests/packages/docs-site/grade-records.test.ts` の追加分）は executor では流していない。親の検証の `npm run test:unit` の結果で確かめる。
- オーケストレーターは、サイトを組み立てて実際の記録での表示を確かめる。`opd-incident-management-sample` は、行 39 の罫線が「2.2. 停止・切替の判断」（ファイルの 44 行目）、行 21 の表の見出しが「2.1. 優先度の判定」とその行（ファイルの 31 行目）になる想定。
- 以前の記録が対象の 1 行手前を指していることは機械では直せない。その文が今の本文に残っていれば手前の行をそのまま示し、再評価で置き換わる。
- 成果物を直す exec plan に渡す指摘（`cli:src/exec/plans-grade-findings.ts`）は、今も採点時の `line` を示す。完了条件の範囲外のため変えていない。直すかどうかは別の項目で判断する。
- 一時ファイル `tmp/edit.py`（project）と `tmp/smoke.ts`（cli）は、削除コマンドが許可されず残っている。どちらも実行しておらず、`/tmp/` は git の対象外。worktree の片付けで消す。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」にある。`CHANGELOG.md`・依存・`package.json`・保護された設定は変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）
- 人の確認が必要: `文書サイトを組み立て、opd-incident-management-sample の採点の表示を目視する`（個票の完了条件により、オーケストレーターが実際の表示を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CP3B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CP3B` | `cli`      | `feature/prj-0001/grade-finding-location` | `exec/prj-0001-PJR-CP3B` | merged    | not applicable | `6943c1c4cabd24b1af66f50ab7259796d23104e5` | 2026-12-17T15:55:46.891Z |
| `prj-0001:PJR-CP3B` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-CP3B` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T15:55:46.891Z |

<!-- markdownlint-enable MD013 -->
