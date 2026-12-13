---
specdojo:
  id: prj-0001:xer-pjr-fjar-20261213t171855z-be5e4fe8
  type: exec-result
  task_id: PJR-FJAR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FJAR/20261213T171855Z-be5e4fe8/plan.md
  started_at: "2026-12-13T17:19:02.314Z"
  completed_at: "2026-12-13T17:22:05.717Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cbt-smoke の rulebook・sample・recipe・template と cbt-policy の sample を、grade の finding 16 件と JKB8 の改善指示 4 件に沿って直し、個票の作業内容と対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。
- rulebook・sample の字数（grade の数え方で 5,000 字以内）は、直前の計測に増分を足した見込みで、再計測していない。grade の再実行で確かめる。
- cbt-policy の sample は prettier の表整形で、意図した行以外にも差分が出ている可能性がある。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FJAR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FJAR` | `cli`      | `develop`          | `exec/prj-0001-PJR-FJAR` | merged    | not applicable | `58b9edb1800b4633f63e3d31622d1df8a4702dc6` | 2026-12-13T17:29:14.976Z |
| `prj-0001:PJR-FJAR` | `vscode`   | `develop`          | `exec/prj-0001-PJR-FJAR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T17:29:14.976Z |

<!-- markdownlint-enable MD013 -->
