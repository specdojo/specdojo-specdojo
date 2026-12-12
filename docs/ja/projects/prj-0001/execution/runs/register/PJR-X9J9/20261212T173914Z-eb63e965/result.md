---
specdojo:
  id: prj-0001:xer-pjr-x9j9-20261212t173914z-eb63e965
  type: exec-result
  task_id: PJR-X9J9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-X9J9/20261212T173914Z-eb63e965/plan.md
  started_at: "2026-12-12T17:39:21.808Z"
  completed_at: "2026-12-12T17:43:20.360Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の rulebook 11 件の「推奨 Frontmatter 項目」を表にし、禁止事項を「禁止事項・理由」の表にそろえた（中身は変えていない）。個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sld-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-critical-flows-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-cross-cutting-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsd-rulebook.md`: 変更

## 3. 申し送り

- 理由を既存の記述から起こせなかった禁止事項の行は、理由の列を `-` にした。行の一覧は個票の対応結果 5.2 に列挙した。
- imp 4 件と sld の `based_on` を必須（○）とした。既存の指示に合わせた判断で、schema との食い違いは調べていない。
- CHANGELOG に書く事項: なし（個票の対応結果 5.5）。
- `npm run validate:schema` はオーケストレーターが流して確かめる。作業内容の行 2（差分と検査での確かめと close）はオーケストレーターの担当のため `open` のまま。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-X9J9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-X9J9` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-X9J9` | merged    | not applicable | `abf575876cca518d56cd4400a11c379bfe566e61` | 2026-12-12T17:43:51.938Z |
| `prj-0001:PJR-X9J9` | `vscode`   | `develop`          | `exec/prj-0001-PJR-X9J9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:43:51.938Z |

<!-- markdownlint-enable MD013 -->
