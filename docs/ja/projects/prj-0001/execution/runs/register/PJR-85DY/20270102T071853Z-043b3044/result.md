---
specdojo:
  id: prj-0001:xer-pjr-85dy-20270102t071853z-043b3044
  type: exec-result
  task_id: PJR-85DY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-85DY/20270102T071853Z-043b3044/plan.md
  started_at: "2027-01-02T07:20:20.512Z"
  completed_at: "2027-01-02T07:29:06.376Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 未決事項 9 件に承認どおりの決める人と時機を書き、N-07〜N-10 を直した。同じ論点を違う担当・時機で書いていた bac-routine もそろえた。文書の status は変えていない。index broken-refs は executor の権限で流せず、差分の確かめに引き継ぐ。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-state.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-report-record.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-task-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`: 変更

## 3. 申し送り

- `index broken-refs` は、プロジェクトに入っている版にコマンドが無く、手元の版の起動は権限で止まったため流せていない。足したリンクの先（`nfr-integrity`・`bdd-report-record`）の実在は確かめた。差分の確かめのときに、件数が増えていないことを確かめる。
- 費用・作業時間の記録単位を決める時機が、`cdsd-sharing`（初めて報告に載せる前、PO）と、成功基準・`bac-reporting`（代表試行の開始前、PO・PM）で違う。早く来る方で一緒に決めれば両立する。1 つにそろえるかは PO が決める。
- 32 文書のうち `stsd-*` の残り、`cdt-*`、`ccd-sharing`、残りの `bdd-*` は、未決の印・関係する語・キーの検索だけで確かめ、全文は読み直していない。内訳は個票の対応結果にある。
- `paths` の根拠: `docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`、`docs/specdojo/schemas/v1/job.schema.yaml`、`src/exec/types.ts`、`src/job/job.ts`、`src/job/definition.ts`、`src/exec/run/job-commit-guards.ts`、`src/exec/worktree-ops-commit.ts`。`project_id` の根拠: `src/exec/types.ts`、`src/exec/events.ts`、`exec-event`・`sch-track`・`sch-milestones` の各 schema。
- 32 文書の `ready` への昇格は、specdojo-orchestrator が差分を確かめた後に行う。
- 人の確認が必要: `specdojo index broken-refs --project prj-0001`（入っている版にコマンドが無く、手元の版の起動は承認が要るため流せない。差分の確かめで、件数が増えていないことを確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-85DY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-85DY` | `cli`      | `feature/acceptance-checks` | `feature/data-model-final-fixes` | merged    | not applicable | `2d3aa28484ebbd93969b9c8c3936322c7e5bb94f` | 2027-01-02T07:29:38.786Z |
| `prj-0001:PJR-85DY` | `vscode`   | `develop`                   | `feature/data-model-final-fixes` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T07:29:38.786Z |

<!-- markdownlint-enable MD013 -->
