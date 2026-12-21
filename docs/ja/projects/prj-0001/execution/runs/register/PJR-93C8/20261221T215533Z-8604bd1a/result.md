---
specdojo:
  id: prj-0001:xer-pjr-93c8-20261221t215533z-8604bd1a
  type: exec-result
  task_id: PJR-93C8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-93C8/20261221T215533Z-8604bd1a/plan.md
  started_at: "2026-12-21T21:55:43.947Z"
  completed_at: "2026-12-21T22:09:23.602Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 文書を移した後の採点で、同じ文書 ID の前の場所の記録（grade の criteria・results・pipeline）を消し、完了条件の詳細が 1 件だけになるようにした。別の文書の記録は消さず上書きもしない。削除は --commit と --worktree の同じ commit に入る。使い捨てのリポジトリのテストで build --only yaml-pages が止まらないことと、前の詳細を消す処理を外すと失敗することを確かめた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-pipeline-state.schema.yaml`: 変更
- `cli:src/exec/grade-checkpoint.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/core.ts`: 変更
- `cli:src/grade/pipeline-state.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:src/grade/targets.ts`: 変更
- `cli:tests/src/exec/worktree-ops.integration.test.ts`: 変更
- `cli:src/grade/superseded-records.ts`: 追加
- `cli:tests/src/grade/moved-document.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（修正）: 文書の場所が変わった後に `grade run`・`grade apply` で採点すると、前の場所の完了条件の詳細が残り、ID の重なりで `specdojo build --only yaml-pages` と作業ツリーの準備が失敗する問題を直した。採点のときに、同じ文書の前の場所の記録（`grade/criteria`・`grade/results`・`grade/pipeline`）を消す。
- CHANGELOG に書く事項（変更）: `grade-pipeline-state.schema.yaml` に任意の項目 `document_id` を足した。
- 保留している製品の文書 30 件の採点は、この修正が入った specdojo で流す。採点した文書の古い記録だけが消え、採点しない文書の古い記録は残る。
- 文書を移さずに ID だけを変えたときは、前の ID の詳細を別の文書の記録とみなして残す。ID が違うため重ならない。
- `document_id` のない以前の `grade/pipeline` の状態は、内容のハッシュが今の文書と同じときだけ消す。内容も変わったものは残るが、表示ページの組み立ては止めない。
- 作業用の `tmp/edit.py` は、削除に承認が要るため project の worktree に残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない。個票の参照は wikilink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-93C8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-93C8` | `cli`      | `feature/prj-0001/grade-criteria-duplicate-id` | `exec/prj-0001-PJR-93C8` | merged    | not applicable | `10e35a5d5fa6cb4d98760d7b28caec211696f37b` | 2026-12-21T22:10:36.299Z |
| `prj-0001:PJR-93C8` | `vscode`   | `develop`                                      | `exec/prj-0001-PJR-93C8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:10:36.299Z |

<!-- markdownlint-enable MD013 -->
