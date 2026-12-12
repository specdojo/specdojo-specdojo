---
specdojo:
  id: prj-0001:xer-pjr-bq8p-20261212t171328z-1f0b6fe4
  type: exec-result
  task_id: PJR-BQ8P
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BQ8P/20261212T171328Z-1f0b6fe4/plan.md
  started_at: "2026-12-12T17:13:35.793Z"
  completed_at: "2026-12-12T17:18:27.011Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 業務仕様の rulebook 14 件を、章の名前・推奨 Frontmatter 項目の表・禁止事項の表に合わせて書き換えた。中身は変えていない。章の名前は既に標準どおりで変更なし。理由を既存の記述から起こせなかった禁止事項 9 行は、推測せず `-` にして個票に列挙した。mm には推奨 Frontmatter 項目の章が無く、章を足さず個票に記録した。変更が対象外のファイルに及んでいないかは、git の確認コマンドが承認待ちで通らず未確認。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/bds-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bes-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/br-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/ccd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdt-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mm-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sf-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/uis-rulebook.md`: 変更

## 3. 申し送り

- `lint:md`・`lint:fm`・`validate:schema` は未実行。親の検証とオーケストレーターの実行で確かめること。
- git の status・diff が承認待ちで通らず、変更が対象 14 件と個票に収まっているかを差分で確認していない。親の検証時に確認すること。
- 禁止事項の理由が既存の記述から起こせず `-` にした 9 行（bps 2、br 2、ccd-mermaid 3、cdt 1、mm 1）は、個票の対応結果 5.3 に列挙した。理由の追記は別途判断が必要。
- mm-rulebook には推奨 Frontmatter 項目の章が無い。標準では推奨 Frontmatter 項目は任意の章のため、章は足さず名前を個票に記録した。
- 章の名前は変更していないため、ほかの文書の章参照に影響は無い。
- CHANGELOG に書く事項はなし。`CHANGELOG.md` は変えていない。個票の作業内容 No 2（差分と検査での確かめと close）は open のままオーケストレーターに残している。
- 適用外の検証: `npm run lint:md`（親の検証（lint-md、lint-md-changed）で実行するため、agent は流さない。）
- 適用外の検証: `npm run lint:fm`（親の検証（lint-fm、lint-fm-changed）で実行するため、agent は流さない。）
- 人の確認が必要: `npm run validate:schema`（個票の完了条件でオーケストレーターが流して確かめる。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BQ8P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BQ8P` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-BQ8P` | merged    | not applicable | `201f04882e7673f2a7021b32719914adb61e84ba` | 2026-12-12T17:18:59.665Z |
| `prj-0001:PJR-BQ8P` | `vscode`   | `develop`          | `exec/prj-0001-PJR-BQ8P` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:18:59.665Z |

<!-- markdownlint-enable MD013 -->
