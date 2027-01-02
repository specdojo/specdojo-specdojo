---
specdojo:
  id: prj-0001:xer-pjr-yfva-20270102t042415z-81f62bff
  type: exec-result
  task_id: PJR-YFVA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YFVA/20270102T042415Z-81f62bff/plan.md
  started_at: "2027-01-02T04:24:29.738Z"
  completed_at: "2027-01-02T04:37:19.023Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- plan・result の schema の置き場の説明を今の配置に直し、result の schema に `block_reason`、型 `ExecPlanMeta` に `paths`、設定の schema に親の検証の ID 3 つを足した。3 つの一覧がそろうことと `block_reason` の検査をテストにし、辞書 2 件の食い違いの印と説明を消し、`CHANGELOG.md` と個票を更新した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/exec-result-frontmatter.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/types.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/exec/results.test.ts`: 変更

## 3. 申し送り

- 既存の記録の確かめ: 新しい schema で prj-0001 の plan・result の全件を流す検査は、executor の権限で実行できず行っていない。plan の schema は説明だけの変更である。result の schema で増えた制約は `block_reason` だけで、この項目を持つ 46 件を `grep` で調べ、すべて空でない引用符付きの文字列だった。プロジェクト側の `npm run lint:fm` は導入済みの公開版の schema を使うため、この変更の確かめにはならない。
- 作業用のファイル `tmp/edit.mjs`・`tmp/records.mjs`・`tmp/remarkrc.yaml` は、削除の権限が無くプロジェクトの worktree に残っている。commit の対象外で、worktree の片付けと一緒に消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YFVA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YFVA` | `cli`      | `feature/acceptance-checks` | `feature/align-plan-result-schema` | merged    | not applicable | `dacbc20eb9f5b7e6812e525b4c3612165fea851c` | 2027-01-02T04:37:50.744Z |
| `prj-0001:PJR-YFVA` | `vscode`   | `develop`                   | `feature/align-plan-result-schema` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T04:37:50.744Z |

<!-- markdownlint-enable MD013 -->
