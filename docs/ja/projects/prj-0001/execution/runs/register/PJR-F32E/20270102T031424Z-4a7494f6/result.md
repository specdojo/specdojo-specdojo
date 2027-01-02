---
specdojo:
  id: prj-0001:xer-pjr-f32e-20270102t031424z-4a7494f6
  type: exec-result
  task_id: PJR-F32E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-F32E/20270102T031424Z-4a7494f6/plan.md
  started_at: "2027-01-02T03:14:32.935Z"
  completed_at: "2027-01-02T03:22:33.012Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-QK63 の指摘 18 件のうち 14 件を specdojo-cli の 11 文書に反映した。F-04・F-05・F-09・F-10 は J-01・J-04 の決定待ちとして残した。変更ファイルは cli:docs/ja/product/010-business-specs/020-data-model/ の bdd-deliverable.yaml・bdd-deliverables-catalog.yaml・bdd-exec-plan-result.yaml・bdd-operations-config.yaml・bdd-project-config.yaml・bdd-register-entry.yaml・bdd-routine-definition.yaml・bdd-worktree-branch.yaml・ccd-project-planning.md・cdsd-execution.md・cdsd-sharing.md と、個票 pjr-f32e-fix-data-model-2.md。文書の status、src/、schema は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverable.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverables-catalog.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-operations-config.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-project-config.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-register-entry.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更

## 3. 申し送り

- F-04・F-05・F-09・F-10 は決定待ち。J-01（親に属する行のキーの書き方）と J-04（ready の前に起票すると書いた論点の扱い）が決まった後に直す。
- J-02・J-03・J-05 も決めていない。F-01・F-02・F-17 は今の実装の動きだけを書いた。
- F-17 と F-18 に足した決める時機は、指摘の直し方に沿って置いた案である。決める人（ARC・PO）の確認が要る。
- F-14: 実装は projects.&lt;id&gt;.run の親検証に `lint-fm-changed`・`lint-md-changed`・`test-docs` を受け付けるが、`specdojo-config.schema.yaml` の列挙には無い。辞書にはその食い違いも書いた。schema を直すなら別の項目を起こす。確認はコードの読解だけで、実行はしていない（確認用スクリプトの実行が許可されなかった）。
- cli の worktree の tmp/f32e-parent-validation.test.ts は、削除が許可されなかったため中身を空の export にして残した。Git の対象外で、テストの対象にも入らない。削除してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-F32E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-F32E` | `cli`      | `feature/acceptance-checks` | `feature/fix-data-model-2` | merged    | not applicable | `772ad99232db12ab414819ae0db2570f2fefc5c6` | 2027-01-02T03:23:03.349Z |
| `prj-0001:PJR-F32E` | `vscode`   | `develop`                   | `feature/fix-data-model-2` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T03:23:03.349Z |

<!-- markdownlint-enable MD013 -->
