---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-kke1-20261217t032352z-17b3e4e7
  type: exec-result
  task_id: T-DOC-GRADE-1216-KKE1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-KKE1/20261217T032352Z-17b3e4e7/plan.md
  started_at: "2026-12-17T03:24:05.114Z"
  completed_at: "2026-12-17T03:29:48.581Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-structure-guide.md
---

# Edit Result

## 1. 実施内容

- ドキュメント構成ガイドの採点の指摘 19 件のうち、F008 を除く 18 件を実装・schema・正本に照らして修正した。
- F008（major）は文書の分割が必要なため未着手とし、判断が要る指摘として申し送る。
- 既存の見出しの名前は変えていない。
- executor の整形と markdownlint は成功した。runner の検査は、適用されたものがすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: F008 を除く採点の指摘 18 件（正本や実装との食い違い、再掲の重複、読みやすさ、用語と文体など）に対応した。特定プロジェクト固有の事情の記述を削り、`branch-only` の詳細と wikilink の解決規則を `specdojo:specdojo-config-reference` への参照にした。`doc-index.json` の約束ごとの再掲と、採用条件の表の重複 2 行も削った。「複数リポジトリの worktree と統合順序」の手順 1 と 5 には `ff` を加えた。

## 3. 申し送り

- 判断が要る指摘（F008・major）: 本書は文書の分類・配置を扱うと宣言しているが、「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」は exec の統合・復旧・commit 追跡の運用を扱っている。選択肢は 2 つ。(A) この 3 章を複数リポジトリ運用の新しいガイドへ分ける。`branch-workflow-guide`、`exec-worktree-guide`、`exec-operation-guide`、`specdojo-config-reference`、`release-v0-3-0-migration-guide` の章参照とカタログの更新が要る。(B) 本書に残し、冒頭の扱う範囲に複数リポジトリの統合と追跡を明記する。本タスクは文書の分割と追加を行わない決まりのため未着手。
- 削除・統合の根拠: F007 の prj-0001 の週報と旧 `archive/` の経緯は、配置の判断に要らない特定プロジェクトの事情のため削除した。F004 の `branch-only` の詳細、F005 の解決規則は `specdojo:specdojo-config-reference` に同じ内容があることを確かめて参照にした。F009 は、拡張が読むキーと `version` を上げる条件が `doc-index.schema.yaml` と `vscode:README.md` にあることを確かめて再掲を削った。見出し「doc-index.json の約束ごと」は、schema の `$comment` が本書の記述を指しているため残した。F006 の採用条件の表からは、`構成の選び方` と重複する 2 行を削った。
- 指摘のほかの修正: 「複数リポジトリの worktree と統合順序」の手順 1 と 5 に `ff` を加えた。`src/exec/repo-integration.ts` の事前検査と `src/exec/task-repos.ts` の exec branch の削除が、`ff` も対象にしているため。
- 範囲外で見つけた古い記述: `cli:docs/specdojo/schemas/v1/doc-index.schema.yaml` の `$comment` が、存在しない `packages/vscode-specdojo` を拡張の置き場としている。拡張の分離先 `specdojo/specdojo-vscode` に直すとよい。
- 範囲外で見つけた差: `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の `stages.integrate.repos` の状態の列挙（`pending` / `merged` / `unchanged` / `failed`）に、実装が記録する `branch-only` がない。
- 作業用の `tmp/edit-guide.py` は、削除コマンドが許可されず project worktree に残っている。実行はしておらず、`tmp/` は commit の対象外。

## 4. 進め方と型の適用

plan では rulebook・recipe・sample がいずれも `_MISSING_` のため、既存の対象成果物を基準に、採点の指摘に対応する箇所を磨き込んだ。指摘は実装・schema・正本に照らして直し、F001〜F007 と F009〜F019 の 18 件を修正した。 削除と参照への置き換えの根拠は次のとおり。F007 の週報と旧 `archive/` の経緯は、配置の判断に要らない特定プロジェクトの事情のため削除した。F004 の `branch-only` の詳細と F005 の解決規則は、`specdojo:specdojo-config-reference` に同じ内容があることを確かめて参照にした。F009 は、拡張が読むキーと `version` を上げる条件が `doc-index.schema.yaml` と `vscode:README.md` にあることを確かめて再掲を削った。見出し「doc-index.json の約束ごと」は、schema の `$comment` が本書の記述を指しているため残した。F006 の採用条件の表からは、「構成の選び方」と重複する 2 行を削った。 指摘に関連して、「複数リポジトリの worktree と統合順序」の手順 1 と 5 に `ff` を加えた。`src/exec/repo-integration.ts` の事前検査と `src/exec/task-repos.ts` の exec branch の削除が `ff` も対象にしていることが根拠である。 未解消は F008 の 1 件である。本タスクは文書の分割と追加を行わない決まりのため着手していない。次のアクションは、該当する 3 章を複数リポジトリ運用の新しいガイドへ分けるか、本書に残して冒頭の扱う範囲に明記するかを判断することである。
