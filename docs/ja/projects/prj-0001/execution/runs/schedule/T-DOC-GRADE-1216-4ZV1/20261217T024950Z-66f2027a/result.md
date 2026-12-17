---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-4zv1-20261217t024950z-66f2027a
  type: exec-result
  task_id: T-DOC-GRADE-1216-4ZV1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-4ZV1/20261217T024950Z-66f2027a/plan.md
  started_at: "2026-12-17T02:50:03.988Z"
  completed_at: "2026-12-17T02:53:30.601Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/job-sequence-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/job-sequence-guide.md` を修正し、採点の指摘 F001〜F006 に対応した。
- 手動実行の説明を番号付き手順と入力の表にした。
- resume 段が成功した後の復旧手順と、routine に固定の入力を渡す場合の制約を追記した。
- Windows でサンプルの該当する 2 段を使う場合の直し方を追記した。サンプル自体は変更していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/job-sequence-guide.md`: 手動実行を番号付き手順と入力の表に改めた。resume 段の成功後に後続段で失敗した場合の復旧手順と、routine の固定入力の制約を追記した。`resume` 段と `auto-track` 段の 2 行コマンドは、Windows では `&&` でつないだ 1 行に直すことも明記した。

## 3. 申し送り

- 判断が要る指摘ではないが次の対応候補: cli:docs/ja/specdojo/samples/job-sequence.yaml の resume 段と auto-track 段は | の 2 行で、Windows の cmd.exe では 2 行目の exec refresh が動かない。サンプル自体を && の 1 行へ直すかを別タスクで検討する（今回はガイドへの明記にとどめた）。
- cmd.exe が | ブロックの最初の行しか実行しないという記述は既存本文の前提に従っており、Windows 実機では未確認。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npm run validate:catalog`（成果物の変更は cli リポジトリのガイドだけで、docs/ja/projects/ に及ばない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T02:52:06.491Z に再開

## 4. 進め方と型の適用

rulebook / recipe / sample は `_MISSING_` のため、`guide-authoring-standard` と対象文書の既存の記述を基準にした。指摘は `cli/src` の `exec resume`（再開できない状態を `--task` で指定すると終了コード 1）と job-sequence の段の完了判定に照らして確認した。F001 はサンプルを直さず、ガイドへの明記で対応した。見出し名と他の文書は変えていない。対象ガイドは `prettier` で整形した。
