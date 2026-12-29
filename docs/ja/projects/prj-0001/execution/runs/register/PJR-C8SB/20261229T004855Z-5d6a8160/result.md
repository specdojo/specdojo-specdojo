---
specdojo:
  id: prj-0001:xer-pjr-c8sb-20261229t004855z-5d6a8160
  type: exec-result
  task_id: PJR-C8SB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C8SB/20261229T004855Z-5d6a8160/plan.md
  started_at: "2026-12-29T00:49:06.258Z"
  completed_at: "2026-12-29T01:07:25.846Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- sf-execution-guard の仕様を新しく書き、sf-index に SF-EXEC-03 の行を足した。sf-task-execution の保護の記述は新しい仕様への参照に置き換え、nfr-security-safety の関連文書の未作成の表記をリンクに替えた。実装と食い違う 6 点は、仕様を弱めずに個票の対応結果に挙げた。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`: 変更
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`: 追加

## 3. 申し送り

- 実装と食い違う点（仕様は要件に合わせたまま）: (1) `G-13`（commit・統合の直前の Git 設定の比べ直し、`nfr-sec-005`）は未実装で、既知の例外 `nfr-sec-ex-002`（PJR-WNF1）。(2) `G-11` の `commit-scope: integration blocked` の行は標準出力へ出る（`cli:src/exec/worktree-ops-commit.ts` の `assertCommitScope`）。標準エラーに機構名が出るかは未確認。(3) `G-12`（`ready` への昇格）は例外を投げるだけで、申し送りへの自動の記録が無く機構名も無い（`assertNoAgentReadyPromotion`）。(4) `G-07`（review の段が product を変更）は標準エラーの `blocked:` の行だけで、申し送りへの自動の記録が無い（`cli:src/exec/run/agent.ts`）。(5) worktree で流す job の親のプロセスが `G-04`・`G-05` で止めたとき、申し送りに残らない（`cli:src/exec/run/job.ts`。子の記録は残る）。(6) `G-14`（`worktree-git-pointer`）が申し送りに残る経路があるかは未確認。
- 次のアクション: 食い違いの 2〜6 は、実装を直すか `nfr-sec-017` の範囲を決め直すかの判断が要る。設計 `sysd-execution-security`（PJR-7QG0）での照合に渡す。本タスクでは起票していない。
- 仕様の未決事項: `Q-01`（`G-13` の未実装）、`Q-02`（in-place の実行で commit の前の守り `G-10`〜`G-12` に当たる確かめをどこで行うかを追えなかった）、`Q-03`（`G-01` と実行受入の BPS のステップ、`G-07`・`G-12` の申し送りの形が上流と未照合）、`Q-04`（要件ごとの今の実装の合否は未判定）。
- 完了条件に明記の無い変更が 2 つある。`sf-task-execution` の「権限・保護・耐障害性」の保護の記述を新しい仕様への参照に置き換えた（直す前は「即時停止」と書いていたが、実装と exec設定ガイドは agent の終了の後の比較で止める）。`nfr-security-safety` の関連文書の `sf-execution-guard`（未作成）をリンクに替えた。不要なら戻してよい。
- `sf-index` の `SF-EXEC-03` の BPS の対応は、例外フロー（`bps-task-edit` の `E-01`、`bps-task-judgment-integration` の `E-02`）だけを確かめた。PJR-AK5V の照合には含まれない旨を本文に書いた。機能 ID `SF-EXEC-03` は executor が採番した。
- 個票の作業内容 No 1 を `done` にし、対応結果（実施内容・実装と食い違う点・残課題）と関連ドキュメントを記入した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C8SB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C8SB` | `cli`      | `feature/next-0230` | `feature/security-guard-spec` | merged    | not applicable | `7d560133973b633392dcb64bae48aa17f8ed9c70` | 2026-12-29T01:07:56.183Z |
| `prj-0001:PJR-C8SB` | `vscode`   | `develop`           | `feature/security-guard-spec` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T01:07:56.183Z |

<!-- markdownlint-enable MD013 -->
