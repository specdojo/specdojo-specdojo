---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-3tjq-20261217t024730z-d4d69478
  type: exec-result
  task_id: T-DOC-GRADE-1216-3TJQ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-3TJQ/20261217T024730Z-d4d69478/plan.md
  started_at: "2026-12-17T02:47:42.717Z"
  completed_at: "2026-12-17T02:56:02.843Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/register-operation-guide.md
---

# Edit Result

## 1. 実施内容

- 登録簿運用ガイドの採点の指摘 22 件のうち、F006 を除く 21 件を修正しました。
- F006（実行監視の 4 節の分離）は文書の分割が必要です。この plan では分割と新しい文書の追加が禁じられているため直さず、判断が要る指摘として申し送ります。
- executor はガイドを整形し、markdownlint の違反がないことを確認しました。ガイドに載せた夜間実行の Job と routine の例は、schema 検査で valid でした（Job の例は review の担当名を仮の名前に替えた写しで検査）。
- 親 runner が適用対象として実行した検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）はすべて passed でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: コマンド仕様の再掲を `specdojo:command-reference` と `specdojo:specdojo-config-reference` への参照に置き換えました。event の記録範囲と `--status-only` の項目は、実装（`src/register/events.ts`、`src/register/history.ts`）に合わせました。専用ブランチの同期と移し替えは、新しい章「専用ブランチの運用」にまとめました（見出しの文言は変えず、番号と階層だけを変更）。「actor の指定」は番号を付けて「状態遷移とコマンド」の末尾へ移しました。過去の actor の対応表はガイドから外し、夜間実行の Job と routine の YAML 例を載せました。

## 3. 申し送り

- 判断が要る指摘 F006（major）: 「止まった実行を見張る」「止まった実行に手当てを打つ」「立ち上げたままのオーケストレーターと共存する」「判断が要る止まりの診断案」の 4 節は、schedule のタスク・queue・register 項目を横断する実行監視を扱い、登録簿の使い方という主題から外れている。この plan は文書の分割と新しい文書の追加を禁じているため直していない。一方で `specdojo:command-reference`・`specdojo:exec-config-guide`・`specdojo:routine-operation-guide` は、この 4 節を正本として見出し名で参照している。選択肢: (A) 新しい「実行の見張りガイド」へ分割し、参照元の見出し参照と文書の一覧を更新する、(B) 既存の `specdojo:exec-operation-guide` へ移す、(C) 今の場所に残し、冒頭の「この文書で分かること」で示すにとどめる（今回の状態）。
- F001: 過去の actor の対応表をガイドから外した。記録として残す場合はプロジェクト側の運用メモ（pm-orchestrator-playbook.md）へ移す。外した対応は、`orchestrator`・`claude-orchestrator` → `specdojo-orchestrator`、`codex-expert-executor` → `sol-executor`、`manual`・`PO` → 一意に対応しない、と個人の旧名 1 件（cli の Git 履歴の旧版で確認できる）。
- F007・F018: 「専用ブランチへの同期（v0.10.0）」を「状態遷移とコマンド」の下から、「専用ブランチを `register_sync` から `sync` へ移し替える」を「例外対応と特殊な運用」から、新しい章「専用ブランチの運用」へ移した。どちらも見出しの文言は変えず、番号と階層だけを変えた。見出し名で参照しているほかの文書の修正は要らない。「actor の指定」は番号を付け、「状態遷移とコマンド」の末尾へ移した。
- 正本どうしの差: pre-push の検査の入口を、`specdojo:command-reference` は `tools/check-register-push.mjs` と書き、本ガイドは `tools/specdojo-pre-push.mjs` と書いている。前者は SpecDojo 本体の lefthook.yml、後者は配布する scaffold の入口で、実装上はどちらも存在する。リファレンスで両者を区別して書くかを検討する（ほかの文書のため変更していない）。
- F008 の関連: 夜間実行の Job と routine の YAML 例はガイドに載せたが、`rtn-exec-watch-scan` と `rtn-nightly-integration-tests` の定義も配布物の templates/routines/ に無い。F006 の判断と合わせて、配布するか例を示すかを検討する。
- 作業用の tmp/edit-guide.py・tmp/job-night-approved-register.yaml・tmp/rtn-night-approved-register.yaml は、削除に承認が要るため worktree に残っている。commit の対象外で、削除してよい。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（`pjr-*.md`・plan.md・result.md）を変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は cli リポジトリの docs/ja/specdojo/ だけで、docs/ja/projects/ 配下の成果物を変更していない）

## 4. 進め方と型の適用

指摘への対応は次の方針で行いました。コマンドの仕様は本ガイドに再掲せず、正本である `specdojo:command-reference` などへの参照にしました。event の記録範囲と `--status-only` の項目は、実装に合わせて記述を直しました。専用ブランチの同期と移し替えの説明は、1 つの章にまとめました。過去の actor の対応表は、個人の旧名を含むためガイドから外しました。外した対応の内容と移し先の案は申し送りに記録しています。F006 は、解消に文書の分割が必要で今回の範囲を超えるため、直していません。次のアクションは、申し送りに示した選択肢から方針を決めることです。
