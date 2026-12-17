---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-6ank-20261217t025206z-edfcc829
  type: exec-result
  task_id: T-DOC-GRADE-1216-6ANK
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-6ANK/20261217T025206Z-edfcc829/plan.md
  started_at: "2026-12-17T02:52:18.475Z"
  completed_at: "2026-12-17T02:58:34.961Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-operation-guide.md
---

# Edit Result

## 1. 実施内容

- exec 運用ガイドに対する採点の指摘 17 件のうち 15 件（major の F008・F009・F017 を含む）を、実装と正本に照らして修正したと executor が報告しています。
- F002 は本書の記述が実装どおりのため本書では直さず、F006 は文書の分割に当たるため、判断が要る指摘として申し送ります。
- 親 runner の検証では、適用された検査はすべて passed です。適用外の検査は `not_applicable` です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 採点の指摘を反映しました（126 行追加、64 行削除）。重複していた統合段の再開、`reopen`、起票コマンドの説明は、正本の章への参照や要約にまとめました（F003〜F005）。概要の経路別ガイドの案内を削り、「次に読む文書」を絞りました（F012）。「反復可能なJob」に番号 1.2.1. を付け、小見出し 1.3.1.・1.3.2.・1.4.3.・1.6.1.・1.6.2.・1.6.3. を追加しました。既存の見出しの名前は変えていません。このほか F001、F007〜F011、F013〜F017 の指摘に対応しています。

## 3. 申し送り

- F002（本書では修正なし）: 本書の「merge 対象と重ならない root の stage 済み変更は保持して続行する」は実装どおり。`src/exec/worktree-ops-merge.ts` と `src/exec/repo-integration.ts` が `suspendStagedChanges` で退避して戻す。`specdojo:schedule-operation-guide` の「auto実行中の注意点」の表の行「root index に stage 済み変更がある」（merge 前に停止）と、後続の「stage 済み変更による停止では」の段落が古い可能性が高い。ほかの文書の本文は変えない決まりのため、同ガイドの修正を別タスクで行う。
- 判断が要る指摘 F006: 「register の todo から approach で成果物・kata を作る・直す手順」の章を独立した guide に分けるか。食い違う記述は、本書の「この文書で分かること」がこの章を範囲に含めることと、実行の監視・復旧を中心とする単一責務の観点。選択肢は (1) 新しい guide へ分割し、本書には経路選択からの参照だけを残す、(2) 現状のまま本書に置く。分割する場合は、章名を参照している `specdojo:register-operation-guide`（2 か所）と、register での進め方の参照先を本書とする `specdojo:approach-reference` の更新が要る。
- `specdojo:command-reference` の「カタログなしで使える成果物の approach」の列挙に `draft` がない。実装（`src/register/deliverable-target.ts` の `CATALOG_LESS_APPROACHES`）は `draft` も受け付ける。別タスクで追記する候補。
- 進め方と型の適用: rulebook / recipe / sample は `_MISSING_`（guide のため not-needed）。構成と書き方は `specdojo:guide-authoring-standard` を基準にした。指摘の確認のため、plan の「実装・schema・ほかの正本に照らしてから直す」に従い、`src/register/approach.ts`、`src/register/deliverable-target.ts`、`src/register/work-table.ts`、`src/kata/authoring.ts`、`src/exec/register-resume.ts`、`src/exec/run/register-post-review.ts`、`src/exec/repo-integration-sync.ts` などの実装と、`specdojo:command-reference`・`specdojo:kata-guide`・`specdojo:approach-reference`・`specdojo:schedule-operation-guide` を読み取り専用で参照した。
- 統合・削除の記録: 統合段の再開の動作は「executor / reporter pipelineの実行と復旧」を正本とし、「blockedタスクの復帰」の表と「register実行の再開」の表・本文は参照または要約にした（F003）。「完了済みタスクの再実行」の `reopen` の説明は「完了済みタスクをtodoに戻す」への参照にした（F004）。「実行手順の流れ」の起票コマンドは「個票の起票と approach・target の指定」への参照にした（F005）。概要にあった経路別ガイドの案内は「次に読む文書」と重複するため削った。「次に読む文書」から外した exec設定・plan/result ライフサイクル・exec worktree の各ガイドへのリンクは本文に残っている（F012）。
- 見出し: 既存の見出しの名前は変えていない。「反復可能なJob」に番号 1.2.1. を付け、小見出し 1.3.1.・1.3.2.・1.4.3.・1.6.1.・1.6.2.・1.6.3. を追加した。ほかの見出しの番号は変わらない。
- 作業用の `tmp/edit.py`（project 側 worktree、未使用のスクリプト）は削除コマンドに承認が必要で残っている。`tmp/` は commit の対象外で、worktree の撤去とともに消える。

## 4. 進め方と型の適用

対象は guide のため、rulebook / recipe / sample は `_MISSING_`（not-needed）で、構成と書き方は `specdojo:guide-authoring-standard` を基準にしました。指摘は、plan の「実装・schema・ほかの正本に照らしてから直す」に従って確認しました。実装は `src/register/approach.ts`、`src/register/deliverable-target.ts`、`src/register/work-table.ts`、`src/kata/authoring.ts`、`src/exec/register-resume.ts`、`src/exec/run/register-post-review.ts`、`src/exec/repo-integration-sync.ts` などを、文書は `specdojo:command-reference`、`specdojo:kata-guide`、`specdojo:approach-reference`、`specdojo:schedule-operation-guide` を読み取り専用で参照しています。重複の統合では、統合段の再開の動作は「executor / reporter pipelineの実行と復旧」を正本とし、ほかは参照または要約にしました。未解消の指摘は次の 2 件です。F002 は、統合時に merge 対象と重ならない stage 済み変更を保持して続行するという本書の記述が実装どおりであり、次のアクションは `specdojo:schedule-operation-guide` の修正を別タスクで行うことです。F006 は、章を独立した guide に分けるかの判断が必要です。詳細は申し送りに記載しています。
