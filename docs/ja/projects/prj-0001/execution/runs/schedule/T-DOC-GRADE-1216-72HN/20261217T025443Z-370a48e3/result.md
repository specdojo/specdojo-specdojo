---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-72hn-20261217t025443z-370a48e3
  type: exec-result
  task_id: T-DOC-GRADE-1216-72HN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-72HN/20261217T025443Z-370a48e3/plan.md
  started_at: "2026-12-17T02:54:55.798Z"
  completed_at: "2026-12-17T03:04:10.757Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/references/command-reference.md
---

# Edit Result

## 1. 実施内容

- `command-reference.md` について、採点の指摘 21 件のうち 20 件（major 5 件すべてを含む）を、実装と参照先ガイドに照らして直しました。
- F009（minor、`vp-arc-single-responsibility`）は文書の分割か追加が必要なため、直さずに「判断が要る指摘」として申し送ります。
- 実装と食い違っていた、`--register` の agent の決まり方、`devcontainer scaffold` の `antigravity` 対応、親検証の ID、`--sync routine`、`branch-refresh` の routine の扱いを直しました。
- 再開・同期ブランチ・Dev Container・Slidev の再掲は、参照先に同じ情報があることを確かめたうえで縮めました。
- register の章の末尾に「専用ブランチの操作」の節を新設し、`register history` などの既存の段落はその前へ移しました。既存の見出し名・ID・status は変えていません。
- 整形の確認は通過し、runner が実行した対象の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）もすべて passed です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 採点の指摘 20 件を反映しました。実装との食い違い（`--register` の agent の決まり方、`devcontainer scaffold` の `antigravity` 対応、親検証の ID、`--sync routine`、`branch-refresh` の routine の扱い）を直し、再開・同期ブランチ・Dev Container・Slidev の再掲は参照先へ寄せて縮めました。register の章の末尾には「専用ブランチの操作」の節を新設し、`register history` などの既存の段落をその前へ移しました。F009 の対象の節は、PJR の ID を取り除くだけにとどめています。

## 3. 申し送り

- 判断が要る指摘 F009（minor、`vp-arc-single-responsibility`）: `command-reference` の「SpecDojo 本体リポジトリの文書単位 grade pipeline」の節は、npm package に含まれない開発用スクリプト `tools/grade/run-per-document.sh` の運用を扱う。一方、文書の対象範囲は `specdojo` CLI のコマンドである。選択肢は、(1) 本体開発者向けの文書を新設してカタログに加え、ここにはリンクだけを置く、(2) 既存の本体開発者向け文書へ移す、(3) 本体開発者向けと明記した現状のまま残す。本タスクでは文書の分割・追加をしない決まりのため、本文は PJR-ID の除去だけにとどめた。
- 参照の判断: 指摘を実装・正本に照らすため、`cli:src/` の該当実装（`src/exec/run/register-core.ts`、`src/exec/run/register-mode.ts`、`src/exec/parent-validation.ts`、`src/devcontainer/scaffold.ts`、`src/doctor/doctor.ts`、`src/shared/provider-scaffold.ts`、`src/register/branch-push.ts`、`src/register/branch-refresh.ts` など）と、指摘が挙げる `exec-config-guide`・`exec-operation-guide`・`register-operation-guide`・`remote-host-development-guide`・`orchestrator-operation-guide`、および `kata-guide`・`specdojo-config-reference` を読み取り専用で確かめた。
- 指摘にない修正: `register branch-push` と `branch-refresh` の `--sync` は実装では `routine` も受け付け、省略時は register、exec-events、routine の順に処理する。`branch-refresh` は routine の報告ブランチが無ければ飛ばす。古い記述をこの実装に合わせた。
- 参照先の残件: `register-operation-guide` の「専用ブランチへの同期」は、`--sync` を `register` と `exec-events` の 2 種だけで説明し、「統合のブランチ」という表記も残る。ほかの文書の本文は変えない決まりのため直していない。別タスクでの見直しを勧める。
- 作業用の断片が project worktree の `tmp/cmdref/` に残っている。sandbox で削除が許可されなかった。`.gitignore` の対象で commit には入らないため、worktree の撤去で消える。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票・plan・result）を変更していない）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルを変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は cli リポジトリの docs/ja/specdojo/ だけで、docs/ja/projects/ 配下の成果物を変更していない）

## 4. 進め方と型の適用

plan の approach は fully-guided で、rulebook・recipe・sample はいずれも `_MISSING_` の指定です。既存の対象成果物を基準に、指摘の該当箇所を直しました。指摘は実装と参照先ガイドに照らして確かめてから反映しています。再掲していた説明は、参照先に同じ情報があることを確かめたうえで縮め、参照に寄せました。指摘にない修正として、`register branch-push` と `branch-refresh` の `--sync` の説明を、`routine` も受け付ける現在の実装に合わせました。F009 は、本タスクでは文書の分割・追加をしない決まりのため解消していません。次のアクションは、申し送りに示した選択肢からの判断です。
