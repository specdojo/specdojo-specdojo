---
specdojo:
  id: prj-0001:xer-pjr-8wp9-20270101t153351z-6e85fddd
  type: exec-result
  task_id: PJR-8WP9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8WP9/20270101T153351Z-6e85fddd/plan.md
  started_at: "2027-01-01T15:34:03.398Z"
  completed_at: "2027-01-01T15:47:09.470Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- PJR-8WP9 の見直しを終えた。指摘 35 件のうち 32 件が直り、3 件（PJR-BDBK の F-10、PJR-FG8N の F-11・F-12）は決定待ち。新しい食い違いは軽い 2 件（N-01・N-02）。29 文書は、今すぐ `ready` にできる 18、決定の後 9、直しが要る 2。人が決めることは D-01〜D-14 の 1 つの表にまとめた。変えたのは個票の作業内容・対応結果・関連ドキュメントだけで、対象の文書と `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 完了条件についての仮説は置いていない。個票の完了条件をそのまま基準にした。PJR-BDBK の J-01〜J-08 と PJR-FG8N の J-01〜J-06 は決めていない。
- 必要な変更（read-only のため変えていない）N-01: `bps-routine-required` のトリガーに、`cdfd-routine` の `P-05-01` の起動条件「実行サイクルから、参照できない対象 Job が返された」の受け口を足し、`S-01` から直す流れに入ると書く。軽い。
- 必要な変更（read-only のため変えていない）N-02: 承認済みの `bac-task-completion` の BAC-06 の操作「どちらも再計画要求を Plan へ引き渡す」は、人の確定のタスクが無い場合に `bps-task-completion` の `E-03` と実装（理由に直す点と起票の案内を残すだけ）より強い。「無ければ、runner が review を中断にし、直す点と起票の案内を理由に残す」で文を切る案。直すかは indie が決める。軽い。
- `bac-task-completion` に PJR-086N が入れた 3 点（BAC-01・BAC-07 の発生元、BAC-06 の人の確定が無い未充足、BAC-07 の保留の verdict）は、`bes-index`、`stsd-task-execution`、`cdfd-exec-cycle`、`src/exec/review-completion.ts`、`src/review/grade.ts` に合っている。indie の確認が残る。
- PJR-086N の仮説 1（F-16: 対話の開始を `bes-cycle-arrived` の条件の成立による到来と読む）は、全体概要と `bes-index` に矛盾しないが、発生条件「サイクルの時期または条件が定められている」に当たると書いた文書は無い。人が決めることの D-14 とした（お勧めは、そう読み `bes-index` に 1 文足す案）。
- PJR-086N の仮説 2（F-05: `bps-task-judgment-integration` の `E-04` の再開条件）は、`src/exec/run/job.ts`・`src/job/job.ts`・`src/exec/worktree.ts` の読みでは正しい。実際に Job を動かす確かめは、agent の起動が要るためしていない。手動の実行で `--scheduled-at` を省くと別の実行機会になる。
- `br-actor-assignment` は直しが要る。register の再開で前回の担当の記録が無い場合と、直接指定の in-place 実行の規則を、実装を調べて規則と判定例に足す作業が残る（D-03・D-04 の決定も要る）。
- `cdfd-schedule` の F-11・F-12 は、D-09（実行計画を作る時期）と D-13（サイト生成・変更監視・雛形作成の置き場）の決定の後に直す。`cdfd-exec-cycle` を `ready` にすると、D-09 の決定時期（実行サイクルの CDFD の確定時）が来る。
- 決める順のお勧めは D-01・D-03・D-09 を先にする。3 つとも今の動きを認める案で、決まると `bps-task-completion`・`bps-task-selection-preparation`・`cdfd-schedule` が動く。
- 直しで変わらなかった 9 文書（`bes-task-ready-selected`・`br-actor-assignment`・`br-execution-result-judgment`・`bes-routine-due`・`bes-derived-content-requested`・`bps-routine-job-run`・`br-routine-action-routing`・`bps-planning-catalog-strategy-update`・`bps-planning-schedule-event-update`）は、未決の印の行と、直した文書から参照される箇所だけを見た。判定は PJR-BDBK・PJR-FG8N を引き継いでいる。
- N-01・N-02 を直す項目と、D-01〜D-14 を決める項目は起票していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8WP9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                               | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-8WP9` | `cli`      | `develop`          | `feature/fable-recheck-business-flow-2-3` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T15:47:37.447Z |
| `prj-0001:PJR-8WP9` | `vscode`   | `develop`          | `feature/fable-recheck-business-flow-2-3` | unchanged | not applicable | not applicable (no changes) | 2027-01-01T15:47:37.447Z |

<!-- markdownlint-enable MD013 -->
