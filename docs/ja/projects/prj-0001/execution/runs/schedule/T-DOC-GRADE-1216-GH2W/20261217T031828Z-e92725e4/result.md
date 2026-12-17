---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-gh2w-20261217t031828z-e92725e4
  type: exec-result
  task_id: T-DOC-GRADE-1216-GH2W
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-GH2W/20261217T031828Z-e92725e4/plan.md
  started_at: "2026-12-17T03:18:39.529Z"
  completed_at: "2026-12-17T03:22:31.275Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/waza-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/waza-guide.md` の採点指摘 F001〜F014 をすべて直したと executor が報告しています。誤りと判断して残した指摘はありません。
- F010 は、生成系動詞の使い分けを規範ではなく、現行コマンドの読み方の説明に改めました。規範として残すかどうかの判断は申し送りにあります。
- 親 runner の検査のうち、`npm run lint:md:changed`、`npm run lint:fm:changed`、`npm run lint:mermaid`、`npm run lint:d2`、`npm run test:docs`、`npm run validate:schema` は passed です。変更の種類に当たらない検査は `not_applicable` です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/waza-guide.md`: 採点指摘 F001〜F014 に対応しました。主な対象は、project の解決順序の例外（F001・F008）、`specdojo build`、register と schedule の関係、`deliverable scaffold` の説明（F002・F003・F006・F007・F009）です。`where` と `project_context` の説明は正本への参照に置き換えました（F004・F005）。生成系動詞の章、代表フロー、技の表、設定の参照、`review` の説明も直しました（F010〜F014）。status と見出し名は変えていません。

## 3. 申し送り

- 判断が要る指摘 (F010 の残り): 生成系動詞の使い分けは規範をやめ、現行コマンドの読み方の説明に改めた。選択肢は (a) このまま説明とする、(b) 規範として残すなら standard へ移して参照する (新しい記述の追加が要る)。章の見出し「生成系動詞の標準」は command-reference が章名で参照しているため変えていない。改名する場合は cli:docs/ja/specdojo/references/command-reference.md の参照も直す。
- 対象外の文書: cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md は project の解決順序を例外なしで再掲している。waza-guide の「プロジェクト解決順序」の例外と合わせるか確認する。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（docs/ja/projects/ 配下の成果物を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:20:00.335Z に再開

## 4. 進め方と型の適用

対象成果物には rulebook / recipe / sample の指定がないため、guide 記述標準（`guide-authoring-standard`）と既存の章構成を基準に、指摘の該当箇所だけを直しました。 F001・F006・F007・F008・F009 は、project の解決、`deliverable scaffold`、build の実装に照らして確認しました。 F004 の `where` の説明と F005 の `project_context` の説明は、正本と重複するため参照に置き換えました。`project_context` が schedule と commit の対象を変えないという記述は、参照先にないため本文に残しました。 F010 は、guide で規範を新たに定義しないという指摘に対し、現行コマンドの読み方の説明に改めました。章の見出し「生成系動詞の標準」は、command-reference が章名で参照しているため変えていません。
