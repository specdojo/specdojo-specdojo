---
specdojo:
  id: prj-0001:xer-pjr-4ttg-20261212t150625z-eb43061f
  type: exec-result
  task_id: PJR-4TTG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4TTG/20261212T150625Z-eb43061f/plan.md
  started_at: "2026-12-12T15:06:31.968Z"
  completed_at: "2026-12-12T15:10:25.725Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 標準に章の名前・推奨 Frontmatter 項目の表の形・禁止事項の表の形を追加し、bac・bdd・cdfd-d2 の 3 件を新しい形へ書き換えた。残りの書き換え対象の一覧と CHANGELOG 事項（なし）は個票の対応結果に記載した。lint:md・lint:fm・validate:schema は親 runner の検証に委ねた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bdd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`: 変更

## 3. 申し送り

- bdd-rulebook の禁止事項の「理由」列は、既存の見出し語から短く起こした（もとの記述に理由の文がなかったため）。個票に `_ASSUMPTION_` として記録した。
- 残りの書き換え対象は 106 件（廃止の型 cld・cstd・dec・ntp を除く）。件数は grep の概数。推奨 Frontmatter 項目の章を持たない rulebook は、章を足すか省略理由を書くかの判断が後続の項目で要る。
- `本文構成（標準テンプレ）` を指す本文・標準・exec テンプレの章参照は、他の rulebook を改名する際にあわせて直す必要がある。
- CHANGELOG に書く事項: なし（個票の対応結果に記載済み）。
- 個票の作業内容 4（検査と親の検証）と 5（実物での確かめと close）は open のまま。executor は検査を流しておらず、5 は orchestrator の担当。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4TTG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4TTG` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-4TTG` | merged    | not applicable | `e3a28ac3411cce1448eb91e605ff3530969f76d2` | 2026-12-12T15:10:57.021Z |
| `prj-0001:PJR-4TTG` | `vscode`   | `develop`          | `exec/prj-0001-PJR-4TTG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T15:10:57.021Z |

<!-- markdownlint-enable MD013 -->
