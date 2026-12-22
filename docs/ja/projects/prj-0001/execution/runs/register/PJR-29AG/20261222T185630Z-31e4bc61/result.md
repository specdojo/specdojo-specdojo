---
specdojo:
  id: prj-0001:xer-pjr-29ag-20261222t185630z-31e4bc61
  type: exec-result
  task_id: PJR-29AG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-29AG/20261222T185630Z-31e4bc61/plan.md
  started_at: "2026-12-22T18:56:43.714Z"
  completed_at: "2026-12-22T19:10:41.382Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 9 組の 25 件を cli:docs/en/specdojo/ の同じ相対パスに英訳し（24 件は新規、prj-issues-and-approach-recipe は訳し直し）、整形して個票の作業内容と対応結果を更新した。変更ファイルは英語版 25 件と個票 pjr-29ag-i18n-ready-translate-09.md。構造の検査は sandbox で CLI の起動が許可されず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/prj-issues-and-approach-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/pm-quality-management-plan-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-raci-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-roles-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-assumptions-constraints-dependencies-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-charter-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-comparison-of-alternatives-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-quality-management-plan-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-raci-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-roles-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-charter-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-comparison-of-alternatives-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/pm-plan-sample.md`: 追加
- `cli:docs/en/specdojo/samples/pm-quality-management-plan-sample.md`: 追加
- `cli:docs/en/specdojo/samples/pm-raci-sample.md`: 追加
- `cli:docs/en/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`: 追加
- `cli:docs/en/specdojo/samples/prj-charter-sample.md`: 追加
- `cli:docs/en/specdojo/samples/prj-comparison-of-alternatives-sample.md`: 追加
- `cli:docs/en/specdojo/templates/pm-plan-template.md`: 追加
- `cli:docs/en/specdojo/templates/pm-quality-management-plan-template.md`: 追加
- `cli:docs/en/specdojo/templates/pm-raci-template.md`: 追加
- `cli:docs/en/specdojo/templates/prj-assumptions-constraints-dependencies-template.md`: 追加
- `cli:docs/en/specdojo/templates/prj-charter-template.md`: 追加
- `cli:docs/en/specdojo/templates/prj-comparison-of-alternatives-template.md`: 追加

## 3. 申し送り

- 構造の検査 translation-structure は sandbox で起動が許可されず未実行で、用語の warning も見ていない。error の有無は親の test:docs（translations.test.ts）で確かめる。用語の warning は、レビューの項目 PJR-D7QD で確かめるのがよい。
- 作業用に作った project の tmp/check29ag.mjs（2 行、commit の対象外）が worktree に残っている。削除のコマンドが許可されなかったため、親か人が消す。
- 残した日本語は prj-comparison-of-alternatives-rulebook のファイル名 `代替案比較.md` の 1 か所。日本語名を使うときの名前を定める規則のため残した。
- 英語版がまだ無い参照先の章名を先に決めた。people-and-organization-definition-standard: “Responsibilities by file”・“Expanding owners into the schedule”。prj-success-criteria-and-acceptance-criteria-sample: “Assessment procedure and evidence”・“Exception conditions and unresolved matters”。prj-scope-sample: “Target business operations”・“Target system”・“Out of scope”・“Criteria for deciding boundaries”。参照先を訳すときに合わせる。表題だけの参照先は個票の対応結果に一覧がある。
- 第 8 組（PJR-RF5Z）の pm-plan-rulebook は、本項目の pm-plan-template の見出しと章名をそろえる。
- 用語集に無く訳語を決めた語は、個票の対応結果の表に語・訳・場所を書いた。前提は、前提・制約・依存関係の文書では assumption、憲章では premise を使い分けた。
- 原文の側の論点（原文は変えていない）: prj-comparison-of-alternatives-sample のコストの判定基準は、現金支出と作業時間の両方が上限の 80% を超えて上限内に収まる場合が、どの段階にも当たらない。
- 原文の側の論点（原文は変えていない）: prj-charter-sample は「家族利用者」、ほかの完成例は「家族利用者代表」を使っており、呼び方が揺れている。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が無い（実行すると Missing script になった））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-29AG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-29AG` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-29AG` | merged    | not applicable | `bf790f64bb05aaf61367a9847055a7a91906ce2e` | 2026-12-22T19:11:23.081Z |
| `prj-0001:PJR-29AG` | `vscode`   | `develop`              | `exec/prj-0001-PJR-29AG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T19:11:23.081Z |

<!-- markdownlint-enable MD013 -->
