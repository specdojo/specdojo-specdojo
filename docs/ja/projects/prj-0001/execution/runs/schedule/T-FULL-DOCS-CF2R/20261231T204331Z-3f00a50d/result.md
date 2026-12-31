---
specdojo:
  id: prj-0001:xer-t-full-docs-cf2r-20261231t204331z-3f00a50d
  type: exec-result
  task_id: T-FULL-DOCS-CF2R
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-CF2R/20261231T204331Z-3f00a50d/plan.md
  started_at: "2026-12-31T20:43:44.296Z"
  completed_at: "2026-12-31T20:49:23.718Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-task-execution.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（タスク実行）`bac-task-execution` を新規に下書きした（`status: draft`）。受入シナリオは BAC-01〜09 で、選択・着手、着手できない場合、Edit の検証と統合、作業の未完了、検査の不合格、Review、人の Finalize、統合の失敗、再開を扱う。
- 各シナリオに根拠・前提・操作・期待結果・判定方法を付け、末尾に実装と設計の対応を置いた。完了可否の判断と grade は `bac-task-completion` に委譲した。
- 実装の対応表はファイルの場所を示すだけで、条件を満たすことは確認していない。本書の受入条件は試行していない。
- runner の検査では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が passed で、その他は変更の種類により `not_applicable` だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-execution.md`: タスク実行の業務受入条件を新規に下書きした。受入シナリオ BAC-01〜09（各シナリオに根拠・前提・操作・期待結果・判定方法）と、末尾の実装と設計の対応を記述し、完了可否の判断と grade は `bac-task-completion` に委譲した。

## 3. 申し送り

- 成果物: `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-execution.md`（新規作成）。
- 進め方と型の適用: `specdojo:bac-rulebook`・recipe・sample・template と、`depends_on` の BPS 4 件、成功基準と受入条件の AC-01・AC-02、`prj-overview` の `BV-01`〜`BV-03` を根拠にした。現在動作は `cli:src/exec/run/in-place.ts`、`pipeline-state.ts`、`review-completion.ts`、`finalize-gate.ts` と、exec運用ガイド・exec worktree運用ガイド・Human Finalize 実行レシピで照合した。外部調査はしていない。本文に `_CONTEXT_` の指示は無かった。
- `_ASSUMPTION_`: PM と QE の確認の分担は、BPS の主担当と AC-01・AC-02 の確認者から置いた案である。PO が本書を承認するときに決める。
- `_UNDECIDED_`（PO、PM）: 状態を追跡しない実行にも先行依存などの着手条件を求めるか。現行の `cli:src/exec/run/in-place.ts` は追跡しないとき状態を照合しないが、`bps-task-selection-preparation` の `S-04` はこの区別を書いていない。BAC-01・BAC-02 は追跡する実行に限った。登録簿の項目は未起票。
- `_UNDECIDED_`（PM、BA）: 登録項目の範囲指定を扱う業務イベントと、実行計画を作るプロセス。`bps-task-selection-preparation` の未決事項を引き継いだ。
- `_TODO_`（PM、QE）: 受入条件は試行していない。受入テスト設計の後に試行し、結果を PO が確かめる。登録簿の項目は未起票。
- 型の気づき: `specdojo:bac-template` には、受入条件と実装・設計の対応を書く場所が無い。下流の ARC 向けの完了条件をどこで満たすかが書き手ごとに分かれ、先行の `bac-task-completion` は独自の表を置いている。直し方の案は、`specdojo:bac-rulebook` の「本文要件」と template に任意の「実装と設計の対応」を定め、確認結果を書くかどうかも決めること。
- 適用外の検証: `npm run validate:history-links`（変更したのは product の BAC 1 件だけで、plan・result・個票は変更していない。）
- 適用外の検証: `npm run validate:catalog`（`docs/ja/projects/` 配下に変更が無い。）

## 4. 進め方と型の適用

`specdojo:bac-rulebook` と recipe・sample・template を型とした。根拠は `depends_on` の BPS 4 件、成功基準と受入条件の AC-01・AC-02、`prj-overview` の `BV-01`〜`BV-03` である。現在の動作は `cli:src/exec/run/in-place.ts`、`pipeline-state.ts`、`review-completion.ts`、`finalize-gate.ts`、exec 運用ガイド、exec worktree 運用ガイド、Human Finalize 実行レシピで照合した。外部調査はしておらず、本文に `_CONTEXT_` の指示は無かった。PM と QE の確認の分担は `_ASSUMPTION_` として置いた案で、PO が本書を承認するときに決める。未決事項と `_TODO_` は申し送りに記載した。
