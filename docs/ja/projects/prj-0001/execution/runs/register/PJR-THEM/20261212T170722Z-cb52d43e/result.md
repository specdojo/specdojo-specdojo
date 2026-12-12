---
specdojo:
  id: prj-0001:xer-pjr-them-20261212t170722z-cb52d43e
  type: exec-result
  task_id: PJR-THEM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-THEM/20261212T170722Z-cb52d43e/plan.md
  started_at: "2026-12-12T17:07:29.757Z"
  completed_at: "2026-12-12T17:12:27.468Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の rulebook 14 件を、rulebook-authoring-standard の章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて書き換えた。個票の作業内容と対応結果（CHANGELOG に書く事項を含む）を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-tests-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-rulebook.md`: 変更

## 3. 申し送り

- 表の「必須」の列は既存の記述から判断した（`_ASSUMPTION_`）。schema の必須とは照合していない。
- trc-requirements-to-tests と trc-requirements-to-specs は既存の記述に `type` の値が無いため、`type` の行を足していない。
- imp-test の禁止事項 4 行は、既存の記述に理由が無いため理由を `-` にした。事情は個票の対応結果に列挙した。
- `docs/ja/specdojo/standards/sample-authoring-standard.md` の 114 行目は旧章名 `本文構成（標準テンプレ）` を参照している。変えずに個票へ記録した。
- `npm run validate:schema` はオーケストレーターが流して確かめる。個票の作業内容 No.2 は open のままにした。
- 適用外の検証: `npm run lint:md`（親の検証（lint-md、lint-md-changed）で流すため、executor では実行しない。）
- 適用外の検証: `npm run lint:fm`（親の検証（lint-fm、lint-fm-changed）で流すため、executor では実行しない。）
- 人の確認が必要: `npm run validate:schema`（個票の完了条件により、オーケストレーターが流して確かめる。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-THEM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-THEM` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-THEM` | merged    | not applicable | `1a04661699d0b515413ab65f270950d1657fff28` | 2026-12-12T17:13:00.264Z |
| `prj-0001:PJR-THEM` | `vscode`   | `develop`          | `exec/prj-0001-PJR-THEM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:13:00.264Z |

<!-- markdownlint-enable MD013 -->
