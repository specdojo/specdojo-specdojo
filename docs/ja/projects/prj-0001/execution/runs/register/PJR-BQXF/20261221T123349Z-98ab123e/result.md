---
specdojo:
  id: prj-0001:xer-pjr-bqxf-20261221t123349z-98ab123e
  type: exec-result
  task_id: PJR-BQXF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BQXF/20261221T123349Z-98ab123e/plan.md
  started_at: "2026-12-21T12:35:19.740Z"
  completed_at: "2026-12-21T12:56:52.227Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証 cli:test-unit で落ちた 2 件を、実装の方針を変えずに直した。cli:tests/src/shared/command-shape.snapshot.json は差分が --without-previous-findings の追加だけと確かめて更新し、cli:tests/src/grade/repo-results.test.ts は再掲する指摘に本文の引用を付けて試験の狙いを保った。tests/src/grade と tests/src/shared の 62 ファイル 1014 件が通り、個票の対応結果にも反映した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/command-run.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/src/grade/finding-cause.test.ts`: 変更
- `cli:tests/src/grade/finding-location.test.ts`: 変更
- `cli:tests/src/grade/grade.test.ts`: 変更
- `cli:tests/src/grade/repo-results.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/grade/previous-findings.ts`: 追加
- `cli:tests/src/grade/previous-findings.test.ts`: 追加

## 3. 申し送り

- 次のアクション: 統合の後、luna-review-executor で kinuya-accounting-bac-sample を再採点し、grade result の `previous_findings` と警告を確かめる（agent の起動が要るため executor では行えない）。
- 残る限界: 機械で確かめられるのは引用が今の本文にあることまでで、引用した行と指摘の中身が合うかは判定しない。指摘がすべて外れた文書は level が戻って pass になりうるため、警告と `previous_findings.dropped` を見て別の採点者で採点し直す。
- 採点者の割り当て（保護された設定）は変えていない。記録の集計では前回と同じ文の指摘の割合は採点者の間で大きく違わず、見直しが要るとは言えない。上の再採点の結果と合わせて判断する。
- CHANGELOG に書く事項は個票の「CHANGELOG に書く事項」に記録した（追加: `grade run --without-previous-findings`、grade result の任意の項目 `previous_findings`、同じ文が多いときの警告。変更: 引用で根拠を示せない再掲を結果に入れない、grade plan は前回の指摘の行の文を示さない）。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が存在しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BQXF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BQXF` | `cli`      | `feature/prj-0001/grade-previous-findings-evidence` | `exec/prj-0001-PJR-BQXF` | merged    | not applicable | `4e29e1238277461f5505a88e076b37f8300578e6` | 2026-12-21T13:06:04.869Z |
| `prj-0001:PJR-BQXF` | `vscode`   | `develop`                                           | `exec/prj-0001-PJR-BQXF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T13:06:04.869Z |

<!-- markdownlint-enable MD013 -->
