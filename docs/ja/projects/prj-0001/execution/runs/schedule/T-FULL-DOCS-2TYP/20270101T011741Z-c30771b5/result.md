---
specdojo:
  id: prj-0001:xer-t-full-docs-2typ-20270101t011741z-c30771b5
  type: exec-result
  task_id: T-FULL-DOCS-2TYP
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-2TYP/20270101T011741Z-c30771b5/plan.md
  started_at: "2027-01-01T01:17:57.294Z"
  completed_at: "2027-01-01T01:29:43.278Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/ccd-task-execution.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-task-execution.md` を `status: draft` の新規の下書きとして作成した。
- template の章構成に沿い、概念クラス図を「task の実行」と「定期処理と反復実行」の2図に分けた。
- 図の26の関連を関連表の26行に対応させ、参照業務データ辞書と未解決事項3件を記した。
- 親 runner の検査のうち適用されたもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は通過した。適用対象外の検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-task-execution.md`: プロジェクト実行の概念クラス図を新規に下書きした。「task の実行」と「定期処理と反復実行」の2図、26行の関連表、参照業務データ辞書、未解決事項3件を記した。

## 3. 申し送り

- 進め方と型の適用: `ccd-mermaid-rulebook` と `ccd-mermaid-template` の構成に従い、`ccd-sample` は形式の参考にした。recipe は無い。外部調査と値の選定は行っていない。本文に `_CONTEXT_` の指示は無い。
- 進め方と型の適用: 実行タスクと run は辞書に無いが、記録を結ぶ概念クラスとして置いた。主キーは `src/exec/types.ts`、`exec-evidence` と `pipeline-state` の schema、`src/job/job.ts` を根拠にした。job の plan はタスク識別子が `run_id` と同じで、レビュー用には `-review` が付く。状態の再構成の範囲は `src/exec/events.ts` の `foldEventsToState` を根拠にした。
- 未決（BA が ARC と決める）: 実行タスクと run を業務データ辞書に定義するか。
- 未決（BA が DEV と確かめる）: `bdd-exec-evidence` の検証結果の `key_fields` は `command` だけで、出どころやリポジトリが違う結果を区別できない。図の主キーの組は `_ASSUMPTION_` とした。
- 未決（BA）: `bdd-routine-definition` の委任処理の段の `key_fields` は `kind` だけで、同じ種類の段が並ぶと区別できない。図では段番号で識別する `_ASSUMPTION_` を置いた。
- 実装の観察: `foldEventsToState` はマイルストーンとゲートのノードにも状態を作る。`bdd-exec-state` と `cdsd-execution` は task ごとの状態と書いているため、本書は整合性条件に注記した。辞書側の記述を直すかは BA が判断する。
- 型の気づき: `specdojo:ccd-mermaid-rulebook` の「本文要件」には、図を領域ごとに分けてよいかの定めが無い。エンティティが20ほどになり1図では読みにくいため2図にした。分割の可否と、共通クラスの再掲の扱いを加える案。
- 型の気づき: `specdojo:ccd-mermaid-rulebook` の「クラスと主キー」と「参照業務データ辞書」には、辞書の `key_fields` が一意でない場合と、辞書に無い結合用の概念を置く場合の扱いが無い。`_ASSUMPTION_` で示す書き方を加える案。
- 型の気づき: `specdojo:ccd-mermaid-template` の `frontmatter_template` と rulebook の「ファイル命名・ID規則」は、ID を `&lt;project-id&gt;:ccd-&lt;term&gt;` とする。product の文書は project を付けないため食い違う。product の場合の ID を併記する案。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの product 文書1件だけで、`docs/ja/projects/` 配下の成果物は変えていない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（`pjr-*.md`、plan、result）は変えていない）

## 4. 進め方と型の適用

型は `ccd-mermaid-rulebook` と `ccd-mermaid-template` の構成に従い、`ccd-sample` は形式の参考にした。recipe は無い。根拠は7つの業務データ辞書、`cdsd-execution`、`src/exec/types.ts` と、関連する schema・型定義・実装の一部である。外部調査と値の選定は行っていない。本文に `_CONTEXT_` の指示は無い。実行タスクと run は辞書に無いが、記録を結ぶ概念クラスとして置いた。主キーは `src/exec/types.ts`、`exec-evidence` と `pipeline-state` の schema、`src/job/job.ts` を根拠にした。状態の再構成の範囲は `src/exec/events.ts` の `foldEventsToState` を根拠にした。未決事項は、実行タスクと run を辞書に定義するか、検証結果の主キー、委任処理の段の主キーの3件である。後の2件について本図の識別方法は `_ASSUMPTION_` である。
