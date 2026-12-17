---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-xydp-20261217t034438z-6c95ed2c
  type: exec-result
  task_id: T-DOC-GRADE-1216-XYDP
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-XYDP/20261217T034438Z-6c95ed2c/plan.md
  started_at: "2026-12-17T03:44:51.049Z"
  completed_at: "2026-12-17T03:51:33.598Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md
---

# Edit Result

## 1. 実施内容

- 採点の指摘17件のうち16件を `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md` で直した。major の3件（F002・F010・F011）はすべて含まれる。
- F008（保守向けの内容の分割）は文書の分割が必要なため直さず、申し送りにした。対象の章の冒頭には保守者向けの注記だけを加えた。
- 整形と markdownlint（executor 実行）、`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`test:docs`・`validate:schema`（runner 実行）は成功した。変更の種類に該当しない検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 対象読者に本体の保守者を加え、commit の方針と承認の聞き方を指示本文に合わせた。起動スクリプトの表は scaffold が追加する8件（Copilot を含む）に差し替え、worktree 用スクリプトは本体のリポジトリにだけあると明記した。agy の前提条件、Codex 拡張で渡す本文のパス、`guarded-push` の引き渡しを行う対象も直した。push の範囲、project の解決順序、plan モードの説明、内部用の環境変数の説明は重複や詳細を削り、参照や表にまとめた。章の冒頭で設定の配置を先に案内し、番号のない見出し2件に番号を付け、参照の表示名を統一した。

## 3. 申し送り

- 判断が要る指摘（F008）: guide の `設定ファイルの構成` にある同期手順と skill の配布原本の検査は本体の保守者だけの主題で、`sysd-orchestrator-agent-settings` の `保守` にも本文の同期手順がある。選択肢: (1) 同期手順以降を sysd の `保守` へ移し、guide は参照だけにする。(2) 今回の注記（保守者向けの章）のまま guide に残す。移すには別文書の編集が要るため、今回は行っていない。
- 判断が要る食い違い: プロダクトリポジトリへの push。`.agents/specdojo-orchestrator.agent.md` の `基本方針` は「そのリポジトリへの push は行わず、利用者へ引き渡す」とし、送れる範囲も `project/&lt;project-id&gt;/develop` と `feature/&lt;project-id&gt;/*` だけとする。一方 git-branching-standard の `対話型オーケストレーターの push の範囲` は `guarded-push --repo &lt;name&gt;` での送信と、統合ブランチ `develop` を認める。選択肢: (1) 指示本文を標準に合わせて `--repo` と `develop` を加える。(2) 標準の側を狭める。guide は標準への参照にとどめた。
- ほかの文書の古い記述: `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の `npm スクリプト` の表は、`package.json` にも scaffold にもない `:work` 付き・`orch:qwen`・`orch:gemma` を載せている。`起動方法` の「SpecDojo から agy を起動する経路と scaffold の選択肢は復元せず」も、現在の実装と、同じ文書の `保守` の記述と食い違う。`実行フロー` の「実行予定コマンドを提示」も現在の承認の聞き方と異なる。guide から参照しているため、別タスクで直す必要がある。
- project の worktree に、使わなかった編集スクリプト `tmp/edit_guide.py` が残っている。削除に承認が要るため消せなかった。git status には出ず、commit の対象外。不要なので削除してよい。

## 4. 進め方と型の適用

rulebook・recipe・sample は plan 上で `_MISSING_` のため、適用する型はない。指摘を照らす根拠として executor が挙げたのは、`cli:src/shared/provider-scaffold.ts` の `ORCHESTRATOR_NPM_SCRIPTS`、`cli:src/orchestrator/launch.ts`、`cli:package.json`、`cli:.agents/specdojo-orchestrator.agent.md`、`cli:templates/antigravity/README.md`、git-branching-standard、command-reference、waza-guide、sysd-orchestrator-agent-settings である。これらには plan の宣言された参照範囲の一覧にない実装・文書も含まれる。 主な判断は次のとおり。 - F002・F003: commit の方針と承認の聞き方は、指示本文に合わせた。 - F005・F006: 参照先に同じ情報があることを確かめたうえで、再掲を削って正本への参照にした。 - F007: plan モードの段落から名前と自動削除の説明を削り、表にまとめた。 - F010・F011・F012: 起動スクリプトの表を scaffold の生成内容に合わせ、`:work` 付き・`orch:qwen`・`orch:gemma` を削除して Copilot を追加した。 - F013: 見出し名は変えず、3.1.1. と 3.1.2. の番号を付けた。 - F014: 内部用の環境変数の説明は、設計書への参照に置き換えた。 - F016: 表示名は、参照先の H1 と同じ「CLIコマンドリファレンス」に統一した。 - 安全と権限の章にあった `exec run` の承認の段落は、対話の進め方の手順4に統合して削除した。 - F008: 文書の分割は本タスクの範囲外のため、注記の追加にとどめた。
