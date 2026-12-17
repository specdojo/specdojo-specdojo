---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-qsy2-20261217t033340z-1cea1793
  type: exec-result
  task_id: T-DOC-GRADE-1216-QSY2
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-QSY2/20261217T033340Z-1cea1793/plan.md
  started_at: "2026-12-17T03:33:53.058Z"
  completed_at: "2026-12-17T03:38:36.665Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/schedule-operation-guide.md
---

# Edit Result

## 1. 実施内容

- grade の指摘 F001〜F015 を `cli:docs/ja/specdojo/guides/schedule-operation-guide.md` ですべて修正した。blocker の指摘はなく、退けた指摘と判断が要る指摘もない。
- 整形と静的検査の結果は、prettier と markdownlint がともに passed。runner 側では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が passed。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`: grade の指摘 F001〜F015 に対応して本文を修正した。`--auto --track` の併用条件は exec運用ガイドの「実行場所と対象 track の選び方」を正本とし、本書は固有の説明と参照にした。選択戦略の説明には小見出し「選択戦略」を追加し、既存の見出し名は変えていない。`exec run` の `--dry-run` は `--auto`・`--task` とも plan を生成せず Markdown を検査しないと改め、事前確認には `exec plan --task &lt;task-id&gt;` を使う記述にした。

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:35:11.615Z に再開

## 4. 進め方と型の適用

参照した型は `depends_on` の guide-authoring-standard で、rulebook / recipe / sample は指定されていない。F001 と F005〜F009 は cli の `src/exec` の実装と照らして確認した。F003 は併用条件の正本を exec運用ガイドの「実行場所と対象 track の選び方」とし、重複する説明を参照に置き換えた。F012 は小見出し「選択戦略」を追加して対応した。判断が要る指摘は残っていない。
