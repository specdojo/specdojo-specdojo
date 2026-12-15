---
specdojo:
  id: prj-0001:xer-pjr-6rtb-20261215t101523z-d9f10346
  type: exec-result
  task_id: PJR-6RTB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6RTB/20261215T101523Z-d9f10346/plan.md
  started_at: "2026-12-15T10:15:37.381Z"
  completed_at: "2026-12-15T10:25:30.348Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- K-01（人が行うテストの記録）と K-02（ケースの選び方）を、`cbt-policy`・`cbt-contracts`・`cbt-consistency`・`cbt-test-code` の rulebook・recipe・sample・template に足した。`nfr-usability-sample` の人の確認の置き場の食い違いを直し、`deliverables-reference` の該当行と個票の作業内容・対応結果を更新した。status は draft のまま。型の grade の再実行は、完了条件のとおり run の後にオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-consistency-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。個票の作業内容の No 5 は、この理由で open のまま残した。
- `cbt-test-code` の rulebook は概算で約 6,490 字となり、5,000 字を超えた。変更前の grade の値が 5,102 字で、承認された案が本文要件に 2 節を足すことを求め、それぞれに記述ガイドも要るためである。ほかの変更した CBT の rulebook と sample は概算で 5,000 字以内（`cbt-policy` の rulebook 約 4,980 字、`cbt-contracts` の sample 約 4,920 字）。確定値は grade の `size_metrics` で確かめる。
- PJR-6FRM の段 1 の起票の前に、設計へ次を反映する。契約一覧の「テストの置き場」に人が行うテストの記録のファイルを指す行が加わるため、今の設計のままでは `contract-untested` になる。記録の置き場を設定で区別し、記録のファイルの「対象」と結果を読む扱いを決める。
- `nfr-integrity`・`nfr-maintainability`・`nfr-availability`・`nfr-security-safety`・`nfr-operations`・`nfr-reliability` の 6 つの sample に「人による確認は「測定・検証方法」の記録先」という同じ書き方が残る。この項目の対象は操作性だけのため直していない。揃えるかは別の項目で決める。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6RTB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6RTB` | `cli`      | `develop`          | `exec/prj-0001-PJR-6RTB` | merged    | not applicable | `2c03886f005d8d1adde3386ec0ab633f324e96ec` | 2026-12-15T10:32:45.856Z |
| `prj-0001:PJR-6RTB` | `vscode`   | `develop`          | `exec/prj-0001-PJR-6RTB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T10:32:45.856Z |

<!-- markdownlint-enable MD013 -->
