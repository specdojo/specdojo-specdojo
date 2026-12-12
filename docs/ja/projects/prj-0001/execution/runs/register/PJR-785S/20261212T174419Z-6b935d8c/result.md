---
specdojo:
  id: prj-0001:xer-pjr-785s-20261212t174419z-6b935d8c
  type: exec-result
  task_id: PJR-785S
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-785S/20261212T174419Z-6b935d8c/plan.md
  started_at: "2026-12-12T17:44:27.155Z"
  completed_at: "2026-12-12T17:49:13.445Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の rulebook 14 件を標準の章名・推奨 Frontmatter 項目の表・禁止事項の表の形に書き換え、個票の対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cnd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cpd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cxd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-api-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-cmd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-file-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ifx-msg-rulebook.md`: 変更

## 3. 申し送り

- 推奨 Frontmatter 項目の章が無い rulebook は cnd-mermaid・cpd-mermaid・cxd-mermaid（章は足していない）。
- 禁止事項の理由を既存の記述から起こせず `-` とした行が cnd・cpd・ifd-mermaid・ifx-cmd・ifx-index に計 13 行ある。内訳は個票の対応結果に列挙した。
- 値・必須を周辺の記述や schema から補った箇所がある（cop・cop-index の `based_on` は任意、ifx-cmd の `command.reference` は必須、`version`・`command.version_constraint` は任意、ifx-index の `type` は `api`）。確認が要る。
- `npm run validate:schema` はオーケストレーターが流して確かめる。CHANGELOG は変更せず、個票に「なし」と記載した。
- ifx-api・ifx-msg の `x-spec-meta` 行の章名参照は同じ rulebook 内で合わせた。ほかの文書に変更前の章名を参照するものは見つからなかった。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）
- 人の確認が必要: `npm run validate:schema`（個票の完了条件どおり、オーケストレーターが流して確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-785S` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-785S` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-785S` | merged    | not applicable | `66c2e3464c61d8b40a87d9131765d1dce115fc71` | 2026-12-12T17:49:45.281Z |
| `prj-0001:PJR-785S` | `vscode`   | `develop`          | `exec/prj-0001-PJR-785S` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:49:45.281Z |

<!-- markdownlint-enable MD013 -->
