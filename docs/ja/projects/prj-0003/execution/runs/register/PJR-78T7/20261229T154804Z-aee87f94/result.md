---
specdojo:
  id: prj-0003:xer-pjr-78t7-20261229t154804z-aee87f94
  type: exec-result
  task_id: PJR-78T7
  mode: edit
  status: blocked
  project_id: prj-0003
  origin: register
  plan_ref: runs/register/PJR-78T7/20261229T154804Z-aee87f94/plan.md
  started_at: "2026-12-29T15:48:18.072Z"
  completed_at: "2026-12-29T15:50:24.383Z"
  agent: sonnet-executor
  approach: template-authoring
  targets:
    - biz:psc-template
  block_reason: "parent validation failed: lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- 雛形を作成し、rulebook の `template` 参照を追加した。runner の frontmatter 検査では、雛形内の `&lt;term&gt;` が未エスケープのプレースホルダとして検出され、検査に失敗した。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/biz/psc-rulebook.md`: Frontmatter に `template: biz:psc-template` を追加した。本文は変更していない。
- `docs/ja/specdojo/templates/biz/psc-template.md`: `biz:psc-template` の雛形を新規作成した。

## 3. 申し送り

- 判断: 条件付きの章（削る順、未確認事項）はコメントに隠さず本文に置き、消す条件を案内した。必須の章の並びを写した時点で確かめられるようにするため。
- 判断: ID の記入欄は `psc-&lt;term&gt;` 専用の記法を足さず、予約済みの `_LOCAL_ID_` にした。`deliverable scaffold` でそのまま置き換わるため。
- 判断: `based_on` は任意だが `_BASED_ON_` として雛形に含め、該当が無ければ行を消すと案内した。
- 判断: rulebook が形式を定めていない「話さないこと」「想定される質問と答え」「削る順」「未確認事項」は、項目の書き漏れが分かる表にした。
- 適用外の検証: `npm run validate:history-links`（package.json に `validate:history-links` script が無い。）

## 4. 進め方と型の適用

記述標準と rulebook を根拠に雛形を作成し、rulebook の Frontmatter に参照を追加した。
