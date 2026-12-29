---
specdojo:
  id: prj-0003:xer-pjr-78t7-20261229t154804z-aee87f94
  type: exec-result
  task_id: PJR-78T7
  mode: edit
  status: complete
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-78T7/20261229T154804Z-aee87f94/plan.md
  started_at: "2026-12-29T15:48:18.072Z"
  completed_at: "2026-12-29T15:52:25.143Z"
  agent: sonnet-executor
  approach: template-authoring
  targets:
    - biz:psc-template
---

# Edit Result

## 1. 実施内容

- `biz:psc-template`（`docs/ja/specdojo/templates/biz/psc-template.md`、status は draft）を作成し、`biz:psc-rulebook` は Frontmatter に `template: biz:psc-template` を追加しただけで本文は変えていない。再開の指示に従い、案内コメントの山括弧のプレースホルダを大文字の `psc-TERM` の書き方に直した。`npm run lint:fm:changed` の確認は親の検証で行う。手本ファイルは無いため参照の付け替えは無く、プロダクトリポジトリは変更していない。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/templates/biz/psc-template.md`: 追加、+110 / -0 行

## 3. 申し送り

- 判断: 条件付きの章（削る順、未確認事項）はコメントに隠さず本文に置き、消す条件を案内した。必須の章の並びを写した時点で確かめられるようにするため。
- 判断: ID の記入欄は専用の記法を足さず、予約済みの `_LOCAL_ID_` にした。`deliverable scaffold` でそのまま置き換わるため。
- 判断: `based_on` は任意だが `_BASED_ON_` として雛形に含め、該当が無ければ行を消すと案内した。
- 判断: rulebook が形式を定めていない「話さないこと」「想定される質問と答え」「削る順」「未確認事項」は、項目の書き漏れが分かる表にした。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い。）

## 4. 進め方と型の適用

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0003:PJR-78T7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository               | integration branch | exec branch            | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ------------------------ | ------------------ | ---------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0003:PJR-78T7` | `specdojo-presentations` | `develop`          | `feature/psc-template` | unchanged | not applicable | not applicable (no changes) | 2026-12-29T15:52:34.153Z |

<!-- markdownlint-enable MD013 -->
