---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-qpxq-20261217t033103z-adf4d428
  type: exec-result
  task_id: T-DOC-GRADE-1216-QPXQ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-QPXQ/20261217T033103Z-adf4d428/plan.md
  started_at: "2026-12-17T03:31:17.151Z"
  completed_at: "2026-12-17T03:35:40.808Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-worktree-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md` の採点指摘を直し、executor は完了と報告しました。
- major の F001・F010・F011 は、ベースブランチの取り込みを、利用者が実行できる Git の手順に置き換えて解消しました。
- F003（note）は相手側の文書の修正が必要です。F007 は本書内の小見出し分割までとし、移設は申し送ります。
- executor は最終版への `markdownlint` が指摘なしと報告しました。runner の検証は、適用された検査がすべて passed で、ほかは変更内容により `not_applicable` でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 採点の指摘を反映しました（66 行追加、57 行削除）。ベースブランチの取り込みは `git status --short`、`git log`、`git merge` による手順にし、取り込み後は `specdojo build` で再生成すると記載しました。`npm run worktree:sync`、`SPECDOJO_WORKTREE_BASE_BRANCH`、`npm run build && npm run docs:generate` は、SpecDojo 本体の開発向けとして分けました。自動実行の merge の説明は本書内で小見出しに分けました。依存の install が失敗した場合は、worktree を撤去してやり直す手順を記載しました。`PJR-T01P`・`PJR-D209`・`PJR-CSRM` の表記は外しました。

## 3. 申し送り

- `prettier --write` の実行後に段落へ 1 文が追記されています。追記後の版で確認されたのは `markdownlint` で、`prettier` の再実行は evidence にありません。
- 判断が要る指摘 (F007): exec-worktree-guide の「自動実行の merge」は register・runner の統合規則で、手動の exec worktree merge (Schedule タスクのみ) の手順ではない。選択肢は (a) 本書の小見出しとして残す (今回の対応)、(b) exec-operation-guide へ移して本書は参照だけにする (他の文書の本文を変える必要がある)。
- F003: cli:docs/ja/specdojo/guides/schedule-operation-guide.md は「root index に stage 済み変更がある場合は merge 前に停止する」と記述している (表と、stage 済み変更による停止の段落)。実装の suspendStagedChanges と本書は、一時保存して merge 後に戻す。相手側の更新が必要。
- 実装の改善候補: exec worktree prepare が install の失敗で止まった後に再実行すると、既存の worktree を再利用するため npm ci と checkpoint commit が行われない (worktree-ops-lifecycle.ts の resumeCheckpoint)。本書には撤去してからやり直す手順を書いたが、実行して確かめてはいない (コードの読み取りに基づく)。
- F015 で本書から PJR-T01P・PJR-D209・PJR-CSRM の表記を外した。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:32:35.764Z に再開

## 4. 進め方と型の適用

rulebook・recipe・sample はいずれも指定がないため、`guide-authoring-standard` と対象成果物の既存の構成を基準にしました。 事実の確認には、cli の実装（`worktree-command.ts`、`worktree-ops-merge.ts`、`worktree-ops-lifecycle.ts`、`worktree.ts`、`task-repos.ts`、`tools/worktree/sync.sh`）と、`branch-workflow-guide`・`exec-config-guide`・`exec-operation-guide` を読み取り専用で参照しました。これらは plan の宣言範囲外ですが、指摘を実装・正本に照らすという plan の指示に従った参照です。 未解消として残すのは次の 2 件です。 - F003: `schedule-operation-guide` の記述が、実装の `suspendStagedChanges` および本書と食い違っています。次のアクションは相手側の文書の更新です。 - F007: 本書では小見出し分割で対応しました。`exec-operation-guide` へ移すかどうかは、他の文書の本文を変えるため判断が必要です。
