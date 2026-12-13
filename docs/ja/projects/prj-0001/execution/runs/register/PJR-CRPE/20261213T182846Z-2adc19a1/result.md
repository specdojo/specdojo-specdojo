---
specdojo:
  id: prj-0001:xer-pjr-crpe-20261213t182846z-2adc19a1
  type: exec-result
  task_id: PJR-CRPE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CRPE/20261213T182846Z-2adc19a1/plan.md
  started_at: "2026-12-13T18:28:55.341Z"
  completed_at: "2026-12-13T18:30:39.696Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- recipe の「テストダブルと環境」に、自分の型を代役にする問いとコツ（F001 major）を追加し、個票の対応結果に 2 回目の分を追記した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。
- rulebook の変更は要らなかった。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CRPE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CRPE` | `cli`      | `develop`          | `exec/prj-0001-PJR-CRPE` | merged    | not applicable | `0203417e168809bc820ff72e2576998ecf8d8700` | 2026-12-13T18:31:11.848Z |
| `prj-0001:PJR-CRPE` | `vscode`   | `develop`          | `exec/prj-0001-PJR-CRPE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T18:31:11.848Z |

<!-- markdownlint-enable MD013 -->
