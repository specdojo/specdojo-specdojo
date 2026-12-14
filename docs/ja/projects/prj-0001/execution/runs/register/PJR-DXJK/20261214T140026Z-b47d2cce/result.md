---
specdojo:
  id: prj-0001:xer-pjr-dxjk-20261214t140026z-b47d2cce
  type: exec-result
  task_id: PJR-DXJK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DXJK/20261214T140026Z-b47d2cce/plan.md
  started_at: "2026-12-14T14:00:59.675Z"
  completed_at: "2026-12-14T14:04:48.150Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- rulebook に接点ごとの節の決まりと良い例・悪い例を追加し、sample の 26 行を 5 節に分割し、template と recipe を節の形に更新し、個票を更新した。親の検証は未実行。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。
- rulebook と sample が 5,000 字以内かどうかは executor では測れていない。sample は節ごとに表の見出し行が増えたため、grade の数え方では伸びている可能性がある。
- rulebook の 5. 本文要件の表の「契約一覧」行は文字数が変わり、列の揃えが prettier の整形とずれている可能性がある。lint:md で落ちたら `prettier` で整形する。
- sample の表のセル内の wikilink は `[[id\|表示名]]` でエスケープ済み。prettier の整形で列幅が変わる可能性がある。
- project/tmp/regroup.py は使わなかった作業用ファイル。tmp/ 配下のためコミット対象外。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）
- 適用外の検証（runner の判定）: `npm run validate:schema`（package.json に npm script 'validate:schema' がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DXJK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DXJK` | `cli`      | `develop`          | `exec/prj-0001-PJR-DXJK` | merged    | not applicable | `7e8ce02cf67c058c3a2135b4c538b24a90c13cc2` | 2026-12-14T14:11:59.619Z |
| `prj-0001:PJR-DXJK` | `vscode`   | `develop`          | `exec/prj-0001-PJR-DXJK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T14:11:59.619Z |

<!-- markdownlint-enable MD013 -->
