---
specdojo:
  id: prj-0001:xer-pjr-b7kw-20261212t175012z-c40e86d8
  type: exec-result
  task_id: PJR-B7KW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B7KW/20261212T175012Z-c40e86d8/plan.md
  started_at: "2026-12-12T17:50:19.919Z"
  completed_at: "2026-12-12T17:54:11.152Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- nfr・opd・opr・otp の rulebook 15 件について、推奨 Frontmatter 項目の章を標準の表の形に書き換え、章名 `本文構成（標準テンプレ）` を `本文要件` に改めた（5 件と、その章名を指す同一 rulebook 内の参照）。個票の作業内容・対応結果（CHANGELOG の小節を含む）を更新した。中身の規則は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 変更

## 3. 申し送り

- `sample-authoring-standard.md` の 114 行目が `本文構成（標準テンプレ）` を指している。nfr-integrity・nfr-reliability・opd-index・opd・opr-index の 5 件は `本文要件` に変わったため、別の項目で直す必要がある（今回は変更していない）。
- 推奨 Frontmatter 項目の表では `type`・`rulebook` を必須（○）、`part_of`・`based_on` を任意とした。既存の記述では必須かどうかが曖昧だったため、必須とすべき項目があれば確認が要る。
- `id` の行は、ファイル命名・ID規則の章に同じ内容があるため表に立てていない。
- `npm run validate:schema` はオーケストレーターが流して確かめる。作業内容の行 2 は open のまま残した。CHANGELOG は変更せず、個票の対応結果に区分「なし」と書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に該当スクリプトが無く、実行しても script not found になった。）
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B7KW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B7KW` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-B7KW` | merged    | not applicable | `249e570230dbdbc94fa4f6279bc26a658cebfaad` | 2026-12-12T17:54:41.641Z |
| `prj-0001:PJR-B7KW` | `vscode`   | `develop`          | `exec/prj-0001-PJR-B7KW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:54:41.641Z |

<!-- markdownlint-enable MD013 -->
