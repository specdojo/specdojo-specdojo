---
specdojo:
  id: prj-0001:xer-pjr-qfjm-20261223t225412z-7db734c4
  type: exec-result
  task_id: PJR-QFJM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QFJM/20261223T225412Z-7db734c4/plan.md
  started_at: "2026-12-23T22:54:25.475Z"
  completed_at: "2026-12-23T23:07:00.894Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 18 文書の major 57 件を仕分け、当たっている 55 件を cli の 16 文書で直した。当たっていない 1 件（stsd-register-entry の大きさ）と、事実を新しく決めないと直せない 1 件（ccd-project-planning の仮定）は変えず、理由と選択肢を個票の対応結果に書いた。コードと CHANGELOG.md は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-register.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-verification.md`: 変更

## 3. 申し送り

- 直した 16 文書の再採点をオーケストレーターが流す。cdfd-uc-schedule は重複を削ったが、大きさの倍率は測っていないため、再採点で確かめる。
- Markdown・Frontmatter・mermaid・d2 の lint は executor では流していない。親の検証に任せる。
- 個票の履歴リンクの検査は executor では流せていない（project に validate:history-links の script がなく、docs-lint の直接実行は許可されていない）。個票に Markdown リンクの記法がないことは文字列検索で確かめた。オーケストレーターが検査を流す。
- cli の変更ファイルの一覧は、git の実行に許可が要り確かめられていない。編集したのは個票の対応結果に書いた 16 文書だけである。
- ccd-project-planning の `_ASSUMPTION_:` 照合先の業務データ辞書が未作成。選択肢は、辞書を作って照合する／対応表から外す。お勧めは前者で、辞書ができるまで据え置く。
- bdd-worktree-branch のキー: `branch_name` だけではリポジトリをまたぐと一意にならない。説明は直した。選択肢は、リポジトリの項目を加えて複合キーにする／今の説明で据え置く。お勧めは前者で、項目を増やす決定が要る。
- bac-task-completion（status: ready）: BAC-02 と共通前提の評価コンテキストに完了条件がない。選択肢は、完了条件を加える／例示とみなして据え置く。お勧めは前者。
- cdfd-overview（対象外の文書）: 評価結果の置き場に、成果物の Frontmatter へ grade を埋め込む説明が残る。選択肢は、execution/grade だけにする／据え置く。お勧めは前者。
- cdfd-project-config（対象外の文書）: P-01-01 が、対話の導入の 3 段と合わない。選択肢は、対話の経路を加える／一括の経路だけの記述と明記する。お勧めは前者。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QFJM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QFJM` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-QFJM` | merged    | not applicable | `b152ab436a1100dd8fe7a60fd6d85f21d6ad8dc8` | 2026-12-23T23:07:42.033Z |
| `prj-0001:PJR-QFJM` | `vscode`   | `develop`              | `exec/prj-0001-PJR-QFJM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T23:07:42.033Z |

<!-- markdownlint-enable MD013 -->
