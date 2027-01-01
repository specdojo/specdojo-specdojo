---
specdojo:
  id: prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2027-01-01T15:30:48Z"
  completed_at: "2027-01-01T15:48:58Z"
  conclusion: 29 文書を見直した。指摘 35 件のうち 32 件は直り、3 件は決定待ち。今すぐ ready にできる 18、決定の後 9、軽い直しが要る 2。人が決めることを 14 件（D-01〜D-14）にまとめた
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-086N
    - PJR-R5J0
  read_only: true
---

# PJR-8WP9 業務の流れの 2・3 分野目の 29 文書を、直した後に Fable で見直す

## 1. 概要

PJR-086N と PJR-R5J0 で直した後の文書が ready にできるかを、Fable が確かめ直す。文書は変えない

## 2. 入力

- 対象: PJR-BDBK の 14 文書と PJR-FG8N の 15 文書（各個票の「文書ごとの判定」の表）
- 直した内容: PJR-086N と PJR-R5J0 の対応結果
- 人が決めること（PJR-BDBK の J-01〜J-08、PJR-FG8N の J-01〜J-06）は indie がまだ決めていない。見直しでも決めない
- 前例: PJR-5MJ5（1 分野目の見直し）

## 3. 完了条件

- 指摘（PJR-BDBK の F-01〜F-18、PJR-FG8N の F-01〜F-17）の 1 件ごとに、直った・直っていない・決定待ちのどれかと、確かめた箇所が表にある。
- 直しで変わった章と、その章を参照する文書を読み、新しい誤りや食い違いの有無を書いてある。図は番号と説明の対応も見ている。
- 承認済みの `bac-task-completion` に PJR-086N が入れた 3 点と、PJR-086N の 2 つの仮説が正しいかを、根拠とともに書いてある。
- 29 文書の 1 つごとに、「今すぐ `ready` にできる」「決定の後に `ready` にできる（どの決定か）」「直しが要る」のどれかが表にある。
- 人が決めることを、重なりをまとめて 1 つの表にしてある（決めること、選べる案、お勧めと理由、決まると `ready` にできる文書）。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                                        |
| --- | ------------------------------------------ | ---- | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 指摘が直ったかを確かめる                   | QA   | done | 35 件のうち 32 件が直り、3 件（PJR-BDBK の F-10、PJR-FG8N の F-11・F-12）は決定待ち。直っていない指摘は無い |
| 2   | 新しい誤りの有無を見て、文書ごとに判定する | QA   | done | 新しい食い違いは軽い 2 件（N-01・N-02）。29 文書は、今すぐ 18、決定の後 9、直しが要る 2                     |
| 3   | 人が決めることを 1 つの表にまとめる        | QA   | done | 2 つの個票の 14 件を、重なりをまとめて 13 件にし、PJR-086N の仮説から 1 件を足した（D-01〜D-14）            |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `develop`（`fd5366ac`）で、PJR-086N の commit `fb757d53` と PJR-R5J0 の commit `34511ad3` の差分を読み、直した章の今の本文と、その章を参照する文書の該当箇所を確かめた。全文を読み直したのは `cdfd-exec-cycle`・`bps-task-completion`・`bps-task-judgment-integration`・`bps-task-edit`・`bps-deliverable-evaluation`・`bps-routine-required`・`bes-index`・`bac-task-completion`・`stsd-task-execution` である。`cdfd-orchestrator`・`cdfd-routine` は図の定義を除く全文、`cdfd-schedule`・`cdfd-uc-schedule`・`cdfd-uc-routine` は `P-09`・`P-10` と直した図・表を読んだ。
- 動きの根拠として、specdojo-cli の `src/exec/review-completion.ts`、`src/review/grade.ts`、`src/exec/run/schedule-prepare.ts`、`src/exec/finalize-gate.ts`、`src/exec/events.ts`、`src/exec/run/job.ts`、`src/job/job.ts`、`src/exec/worktree.ts`、`src/exec/executor-outcome-checks.ts`、`src/exec/run/job-lock.ts`、`src/routine/definition.ts`、`docs/specdojo/schemas/v1/routine.schema.yaml` の該当箇所を確かめた。
- 直す前の言い回しの残り（「複数の段（`task.steps`）」「review を開始しない」「Orchestrator の評価要求」「Action グループ」「Check グループ」「未作成」「単発の着手」）を、業務仕様と業務受入条件の全文書で検索した。対象の 29 文書と `bac-task-completion` には残っていない。
- 確かめていない範囲がある。直しで変わらなかった文書（`bes-task-ready-selected`・`br-actor-assignment`・`br-execution-result-judgment`・`bes-routine-due`・`bes-derived-content-requested`・`bps-routine-job-run`・`br-routine-action-routing`・`bps-planning-catalog-strategy-update`・`bps-planning-schedule-event-update`）は、未決の印の行と、直した文書から参照される箇所だけを見た。判定は PJR-BDBK・PJR-FG8N の判定を引き継いでいる。実際に Job や review を動かす確かめはしていない。
- 完了条件についての仮説は置いていない。個票の完了条件をそのまま基準にした。J-01〜J-08・J-01〜J-06 は決めていない。

### 5.2. 指摘の結果（PJR-BDBK の F-01〜F-18）

直った 17 件、決定待ち 1 件。直っていない指摘は無い。

| ID   | 結果     | 確かめた箇所                                                                                                                                                                                                                                                 |
| ---- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| F-01 | 直った   | `bps-task-completion` の概要・`S-03`・出力・受入観点が、人の確定のタスクの result の確定判断と、その完了・中断で書かれている。`stsd-task-execution` の `T-06` の共通条件、`src/exec/finalize-gate.ts`（`finalize.require_approval`、差し戻しは拒否）と合う   |
| F-02 | 直った   | `bps-task-completion` の終了点・処理の後の文・`E-03`・受入観点「人の確定が無い未充足」。`src/exec/review-completion.ts` は `incomplete` で後ろの確定のタスクが 0 件のときだけ中断の理由を返し、理由に直す点と起票の案内を入れる                              |
| F-03 | 直った   | `bps-task-completion` の `T-01`・前提条件・`E-01`・`E-02`・受入観点。`src/review/grade.ts` の `REVIEW_GRADE_MAX_ATTEMPTS` は 3、保留の verdict（3 種）は runner が中断にする。`br-review-verdict` の `U-03` は事実の文だけ直り、未決のまま残っている（D-01） |
| F-04 | 直った   | `cdfd-exec-cycle` の `P-11-02`・「対象別の適用」・タスク完了の図の説明・差し戻しの図・「状態遷移の参照」・`E-11-04`・未決事項。未決は事実の文だけ直り、閉じていない（D-02）                                                                                  |
| F-05 | 直った   | `bps-task-judgment-integration` の終了点・`S-02`・`S-05`・出力・`E-04`・受入観点。`src/exec/run/job.ts` の `acceptsJobReview`（成功は `complete` か `complete-with-findings`、部分成功は `complete-with-findings` だけ、verdict なしは受け入れない）と合う   |
| F-06 | 直った   | `cdfd-exec-cycle` の `P-11-01` の起動条件・データストア（実行計画）・タスク完了の図の説明、`bes-index` の `bes-completion-request-ready`、`cdfd-overview` の `P-11`。3 か所が同じ文言になった                                                                |
| F-07 | 直った   | `bps-deliverable-evaluation` の開始点・`T-01`〜`T-03`・入力・出力。`bes-index` の `bes-evaluation-requested`（実行サイクル、または人間の参加者）と合う                                                                                                       |
| F-08 | 直った   | `bps-task-completion` の `E-04` と受入観点「完了したタスクの差し戻し」。`cdfd-exec-cycle` の `E-11-03`、`src/exec/events.ts`（`reopen requires a human actor`、後続の確認）と合う                                                                            |
| F-09 | 直った   | `bps-task-selection-preparation` の `S-01` と受入観点「範囲指示の選択」が、着手の記録で確かめると書いている                                                                                                                                                  |
| F-10 | 決定待ち | `bps-task-selection-preparation` の「未決事項」に印と当面の扱い（実行中に検知する）が足され、`S-03`・`E-01` からそこを指している。本文の条件は残っている（D-03）。`br-actor-assignment` の同じ論点の印と向きが合う                                           |
| F-11 | 直った   | `bps-task-edit` の `S-04`・`E-02`・受入観点「申告と事実の食い違い」。`cdfd-exec-cycle` の `E-07-04`、`src/exec/executor-outcome-checks.ts`（変更の無い対象、権限の拒否）と合う                                                                               |
| F-12 | 直った   | `bps-task-edit` の処理の後の文。`src/exec/run/job.ts` は、`--by` が無く executor と reporter の両方が指名されたときだけ 2 段にする。未決事項の章は消えている                                                                                                 |
| F-13 | 直った   | `bps-task-verification` の未決事項の章が消えている。この章を参照する文書は無い                                                                                                                                                                               |
| F-14 | 直った   | `bes-index`「個別仕様への詳細化」が、2 件とも作成済みで双方向の参照があると書き、`bes-task-ready-selected` の制限を実在する章の名前で指している                                                                                                              |
| F-15 | 直った   | `cdfd-orchestrator` の図の番号が 1〜33 の順に並び、起動元へ返す線（30）がある。図の説明の経路（対話型は 1・3〜12・14〜29・31〜33、自動運転は 2〜3・13・17・24・30 と 20）が、線の番号と 1 本ずつ合う。入出力の表にも起動元への終了の結果がある               |
| F-16 | 直った   | `cdfd-orchestrator`「プロセス領域」の表の後の文。読み方の当否は「PJR-086N の 2 つの仮説」に書いた                                                                                                                                                            |
| F-17 | 直った   | `br-task-selection-strategy` の適用範囲・対象外・「着手タスクの決定」。`bes-task-ready-selected` の起点区分（単発は指名、自動は次の 1 件）と合う                                                                                                             |
| F-18 | 直った   | 2 文書の frontmatter の `based_on` が成果物カタログ（`prj-0001:dct-business-model-bps`）の `depends_on` と同じになり、プロセス領域が「実行サイクルの…」、トリガーが業務イベントの ID を持つ                                                                  |

### 5.3. 指摘の結果（PJR-FG8N の F-01〜F-17）

直った 15 件、決定待ち 2 件。直っていない指摘は無い。対象の外の 2 点（`bes-index` の「未作成」、`cdfd-exec-cycle` の `E-07-07`）も直っている。

| ID   | 結果     | 確かめた箇所                                                                                                                                                                                                                                              |
| ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-01 | 直った   | `cdfd-uc-schedule` のデータストアの表と、「進捗の可視化報告」「派生情報の閲覧提供」の図。`P-09` が定期実行定義・Schedule・登録簿・実行記録・評価結果を、`P-10` が稼働構成・カタログ・成果物・進捗報告を読む。`cdfd-schedule` のデータストアと入出力に合う |
| F-02 | 直った   | `bps-routine-required` の概要・前提条件・入力・`S-01`・出力・`E-01`・受入観点「ジョブを介さない操作」。`routine.schema.yaml` の `specdojoAction` の説明（agent を呼ばず、読み取りと生成だけ）と合う                                                       |
| F-03 | 直った   | `bps-routine-required` の `S-03`・出力、`bps-routine-register-schedule-cycle` の入力。schema の `policy.overlap`（効果なし）と `policy.lease`（既定は使う）に合う                                                                                         |
| F-04 | 直った   | `bps-routine-required` の `S-04`・`E-01`・`E-02`・例外の表の後の文。書式の検証と、担当による参照先・入力の確かめに分かれている                                                                                                                            |
| F-05 | 直った   | `bps-routine-required` の対象者が、判定は `P-05-02` と書いている                                                                                                                                                                                          |
| F-06 | 直った   | `bps-routine-required` の `S-05`・受入観点。schema は `description` を持ち、未知の項目を受け付けない                                                                                                                                                      |
| F-07 | 直った   | `cdfd-routine` の `E-05-03` と `E-05-10`。`src/routine/definition.ts` の `cronOccurrences` は、処理済みの予定時刻がある「最新の 1 回」「全回」で 1000 件を超えると例外にする。`bps-routine-register-schedule-cycle` の `E-05`、`cdfd-uc-routine` とも合う |
| F-08 | 直った   | `cdfd-routine` の `P-05-01`・`P-06-01` の起動条件、定義の図の 9・10 と説明、入出力、委譲の行。`cdfd-exec-cycle` の委譲の行、`cdfd-uc-routine`「例外時の戻り」の図の 2 本の線と合う。BPS の側に受け口が 1 つ無い（N-01）                                   |
| F-09 | 直った   | `cdfd-uc-routine`「例外時の戻り」の後の文が、全体概要の「適用範囲」の例外を指している                                                                                                                                                                     |
| F-10 | 直った   | `cdfd-uc-routine` の適用範囲・プロセス領域・「サイクル到来から job run の計画まで」の図（起点が 2 つ）と説明                                                                                                                                              |
| F-11 | 決定待ち | `cdfd-schedule` の未決事項は変わっていない（D-09）                                                                                                                                                                                                        |
| F-12 | 決定待ち | `cdfd-schedule` の `P-10-02` とデータストアは変わっていない（D-13）                                                                                                                                                                                       |
| F-13 | 直った   | `bps-routine-register-schedule-cycle` の `S-02`、`cdt-routine-action-kind`、`cdfd-exec-cycle` の `E-07-07`。`src/exec/run/job-lock.ts` は `task.steps` があれば待つ                                                                                       |
| F-14 | 直った   | `bps-derived-project-scoped` の処理の表の後の文が、`P-09-01`・`P-09-02` を `bps-reporting-monitoring-detection` の責務としている                                                                                                                          |
| F-15 | 直った   | `bps-derived-document-wide` の入力、`bps-derived-standalone` の入力・出力が、登録簿の表示を進捗報告としている                                                                                                                                             |
| F-16 | 直った   | 2 文書の未決事項が、`bps-derived-project-scoped` の「未決事項」を文書名で指している                                                                                                                                                                       |
| F-17 | 直った   | `cdfd-uc-schedule`「管理対象の確定から計画展開まで」の図の線が「agent 名簿」になり、図の後の文に人のメンバーとロールの扱いがある                                                                                                                          |

### 5.4. 直した章と、それを参照する文書で見つけたこと

重い食い違いは無い。軽い食い違いが 2 件ある。

| ID   | 文書                   | 章               | 何が食い違うか                                                                                                                                                                                                                                    | 根拠                                                                                                                                           | 直し方                                                                                                                                   | 重さ |
| ---- | ---------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| N-01 | `bps-routine-required` | トリガー、開始点 | `cdfd-routine` の `P-05-01` の起動条件に「実行サイクルから、参照できない対象 Job が返された」が足されたが、この BPS のトリガーは `T-01` だけで、受け口が無い。`P-06-01` の側は `bps-routine-job-run` の `T-03` が受けている                       | `cdfd-routine` の `P-05-01`・定義の図の 10、`cdfd-uc-routine`「例外時の戻り」の図、`bps-routine-job-run` の `T-03`                             | トリガーに「実行サイクルから、参照できない対象 Job が返された」を足し、`S-01` から直す流れに入ると書く                                   | 軽い |
| N-02 | `bac-task-completion`  | BAC-06 の操作    | 「どちらも再計画要求を Plan へ引き渡す」と書く。人の確定のタスクが無い場合、`bps-task-completion` の `E-03` は、直す点と登録簿への起票の案内を理由に残すとだけ書き、Plan への引き渡しを書いていない。実装も、項目を自動では作らず、理由に残すだけ | `bps-task-completion` の `E-03`、`src/exec/review-completion.ts`、`bac-task-completion`「メモ / 将来課題」の BAC-06 の行（引き渡す処理がない） | 「無ければ、runner が review を中断にし、直す点と起票の案内を理由に残す」で文を切る。承認済みの文書なので、直すかどうかは indie が決める | 軽い |

指摘に数えていない点は次のとおり。

- 図の番号と説明の対応: `cdfd-orchestrator`（1〜33）、`cdfd-routine` の定義の図（1〜10。9 は 2 から、10 は 6 からやり直す）、`cdfd-exec-cycle` のタスク完了の図（2・4・5、3、6・8、7 の区分と、15 の中身）は、線と説明が合っている。番号の無い図（`cdfd-exec-cycle` の差し戻しの図、`cdfd-uc-routine`・`cdfd-uc-schedule`）は、線のラベルと本文・表を照らし、食い違いは無い。
- `cdfd-routine` の `P-05-01`・`P-06-01` の起動条件に足した「実行サイクルから返された」は、全体概要の起点イベントには無い。戻りの経路であり、新しい起点ではないので、全体概要は変えなくてよい。
- `bps-task-judgment-integration` の `S-01` は、結果を書く者を「記録の担当の AI Agent」とだけ書く。`bps-task-edit` に足した「単一の agent が作業から結果の記述まで受け持つ」場合は、同じ agent が記録の担当を兼ねると読めるので、食い違いにはしていない。
- `bac-task-completion` の BAC-05 は、PO の判断をどこに書くか（人の確定のタスクの result）を書いていない。`bps-task-completion` と矛盾はしない。
- 前からある軽い粗さが 1 つある。`cdfd-uc-schedule` のデータストアの表は、成果物を読む `P-03`・`P-04`（`cdfd-schedule` では入力文書と対象文書の有無）と、評価結果を読む `P-04`（Kata の grade）を挙げていない。PJR-R5J0 の完了条件（`P-09`・`P-10`）の外で、横断の文書の粒度の差とも読める。

### 5.5. 承認済みの `bac-task-completion` に PJR-086N が入れた 3 点

3 点とも、今の BPS・CDFD・実装に合っている。直した方がよい言い回しが 1 つある（N-02）。判定例（C-01〜C-11）と期待する件数は変わっていない。

| 点                                                                            | 正しいか                  | 根拠                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| BAC-01・BAC-07 の操作から「Orchestrator の」を外した                          | 正しい                    | `bes-index` の `bes-evaluation-requested` の主体は「実行サイクル、または人間の参加者」。review の時点の評価は runner が起動する（`src/exec/run/schedule-prepare.ts` が `ensureReviewGrade` を呼ぶ）。直した後の `bps-deliverable-evaluation` の `T-01`〜`T-03` と合う                                                                                        |
| BAC-06 に、人の確定のタスクが無い未充足では review の中断と理由が残ると足した | 正しい（言い回しは N-02） | `src/exec/review-completion.ts` は、`incomplete` で後ろに確定のタスクが無いときに review を中断にする。`stsd-task-execution` の `T-06` を記録しない 1 つ目の場合、`cdfd-exec-cycle` の `E-11-04`、`bps-task-completion` の `E-03` と合う。期待結果と判定方法の分け方も合う                                                                                   |
| BAC-07 に、保留の verdict を完了可否の verdict の確定に数えないと足した       | 正しい                    | `PENDING_REVIEW_VERDICTS`（`grade-stale`・`grade-unavailable`・`changed-during-review`）は、result が書けても runner が中断にする。`cdfd-exec-cycle` の `P-11-01` の完了条件（保留の verdict でない）と合う。評価が 3 回とも失敗したときは、verdict によらず runner が中断にする。保留の verdict そのものを書くのは review の担当である（BAC-03 の不足の行） |

BAC-07 の C-05〜C-07 の「完了判断を開始せず」「評価を待つ」は、review を始めて保留の verdict を残す今の動きと、足した 1 文でつながっている。D-01 で「始めない」と決めた場合は、足した 1 文を直す。

### 5.6. PJR-086N の 2 つの仮説

| 仮説                                                                                                              | 正しいか                             | 根拠                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-16: プロジェクトの開始に当たらない対話の開始を、「PDCA の各サイクルが到来した」のうち条件の成立による到来とした | 矛盾は無い。裏付けは片側だけ         | 全体概要の `P-14` の起点は 2 つだけで、`bes-index` の `bes-cycle-arrived` は主体を「時間の経過または条件の成立」とし、時期による到来と条件による到来を別の場合として確かめると書く。この読み方はどちらとも矛盾しない。ただし `bes-cycle-arrived` の発生条件は「サイクルの時期または条件が定められている」で、利用者が対話を始めることがその条件に当たるとは、どの文書も書いていない。人が決める（D-14）                                                                                                          |
| F-05: `E-04` の再開条件（同じ実行機会の実行指示のやり直し）は、残した作業場所を使い直す処理から読んだ             | コードの読みでは正しい。実行は未確認 | `src/exec/run/job.ts` は、受け入れられないと統合せず作業場所を残す。やり直すと、親は統合先に job run の記録が無いので処理済みとせず、`src/exec/worktree.ts` の `ensureExecWorktree` が登録済みの同じ作業場所を返す。子は作業場所の記録を読み、成功・部分成功なら作業を繰り返さず（`src/job/job.ts`）、失敗なら試行を足す。親は続けて review をやり直し、受け入れられれば統合する。手動の実行で予定時刻（`--scheduled-at`）を省くと起動時刻が使われ、別の実行機会になる。本文の「同じ実行機会」はこれを含んでいる |

F-05 の仮説は、実際に Job を動かして確かめるには agent の起動が要るので、ここでは動かしていない。`bps-routine-register-schedule-cycle` の `E-03`（同じ Run を再開する）とも向きが合う。

### 5.7. 文書ごとの判定

今すぐ `ready` にできる 18、決定の後に `ready` にできる 9、直しが要る 2。「今すぐ」は、残る未決の印に当面の扱いがあり、決定を待たなくてよいという意味である。

| 文書                                   | 判定                                      | 理由                                                                                                                                                                         |
| -------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-exec-cycle`                      | 今すぐ `ready` にできる                   | F-04・F-06 が直り、未決の事実の文が今の動きと合う。D-02 を決めると未決が消える。`cdfd-schedule` の未決（D-09）が、本書の確定時を決定時期にしている                           |
| `cdfd-orchestrator`                    | 今すぐ `ready` にできる                   | F-15・F-16 が直り、図と説明が合う。未決（D-08）は流れを変えない。対話の開始の読み方（D-14）が変われば 1 文を直す                                                             |
| `bes-index`                            | 決定の後（D-07）                          | F-14 は直った。同書が、PO の承認と QE の照合が済むまで完了条件の充足を宣言しないと書いている                                                                                 |
| `bes-task-ready-selected`              | 今すぐ `ready` にできる                   | 前回の合格のまま。`br-task-selection-strategy` の語がこちらに合った                                                                                                          |
| `bps-task-selection-preparation`       | 決定の後（D-03）                          | F-09 は直った。`S-03`・`E-01` の本文に、今の実装が満たさない着手前の条件が残り、未決を指している                                                                             |
| `bps-task-edit`                        | 今すぐ `ready` にできる                   | F-11・F-12 が直り、未決が無い                                                                                                                                                |
| `bps-task-verification`                | 今すぐ `ready` にできる                   | F-13 が直り、未決が無い                                                                                                                                                      |
| `bps-task-judgment-integration`        | 今すぐ `ready` にできる                   | F-05 が直り、`E-04` の再開条件はコードの読みと合う                                                                                                                           |
| `bps-task-completion`                  | 決定の後（D-01）                          | F-01〜F-03・F-08・F-18 が直り、状態定義・CDFD・実装と合う。前提条件が、review を始めるかどうかの確定を `br-review-verdict` の `U-03` に委ねている。案 A なら本文は変わらない |
| `bps-deliverable-evaluation`           | 今すぐ `ready` にできる                   | F-07・F-18 が直り、未決が無い                                                                                                                                                |
| `br-task-selection-strategy`           | 今すぐ `ready` にできる                   | F-17 が直り、未決が無い                                                                                                                                                      |
| `br-actor-assignment`                  | 直しが要る（D-03・D-04 の決定も要る）     | 変わっていない。register の再開で前回の担当の記録が無い場合と、直接指定の in-place 実行の規則は、実装を調べて規則と判定例を足す作業が残る。未決 4 点は承認の条件である       |
| `br-execution-result-judgment`         | 決定の後（D-05）                          | 変わっていない。同書が `U-01`〜`U-03` を `ready` の前に決めると書いている                                                                                                    |
| `br-review-verdict`                    | 決定の後（D-01・D-05・D-06）              | `U-03` の事実の文は直った。同書が `U-01`〜`U-05` の決定を承認の条件にしている                                                                                                |
| `cdfd-routine`                         | 今すぐ `ready` にできる                   | F-07・F-08 が直り、図の 9・10 と説明・入出力・委譲が合う。未決が無い                                                                                                         |
| `cdfd-uc-routine`                      | 今すぐ `ready` にできる                   | F-09・F-10 が直り、未決が無い                                                                                                                                                |
| `cdfd-schedule`                        | 決定の後（D-09。D-13 は決めなくてもよい） | F-11・F-12 が残る。実行計画を作る時期の未決が、BPS と食い違って見える。決定の後に、未決の行と `P-04-03`・`P-10-02` を直す                                                    |
| `cdfd-uc-schedule`                     | 今すぐ `ready` にできる                   | F-01・F-17 が直り、`P-09`・`P-10` の読み書きが `cdfd-schedule` と合う。未決が無い                                                                                            |
| `bes-routine-due`                      | 決定の後（D-10）                          | 変わっていない。発生時点の定義が仮定の印のまま残る                                                                                                                           |
| `bes-derived-content-requested`        | 決定の後（D-11）                          | 変わっていない。対象の範囲・境界・数え方の 3 件が未決で、同書が確定入力にしないと書いている                                                                                  |
| `bps-routine-required`                 | 直しが要る（N-01）                        | F-02〜F-06 は直った。CDFD に足した戻りの経路の受け口が、トリガーに無い。軽い 1 件である                                                                                      |
| `bps-routine-job-run`                  | 今すぐ `ready` にできる                   | 前回の合格のまま。`T-03` が `cdfd-routine` の `P-06-01` の新しい起動条件と合う                                                                                               |
| `bps-routine-register-schedule-cycle`  | 今すぐ `ready` にできる                   | F-13 が直り、入力と `E-05` が CDFD と合う。未決（D-08）は外部スケジューラとして書いてある                                                                                    |
| `br-routine-action-routing`            | 決定の後（D-12）                          | 変わっていない。同書が `U-01` の決定を承認の条件にしている                                                                                                                   |
| `bps-planning-catalog-strategy-update` | 今すぐ `ready` にできる                   | 前回の合格のまま。未決（D-13）は当面の扱いがある                                                                                                                             |
| `bps-planning-schedule-event-update`   | 今すぐ `ready` にできる                   | 前回の合格のまま。未決が無い                                                                                                                                                 |
| `bps-derived-document-wide`            | 今すぐ `ready` にできる                   | F-15・F-16 が直った。重なりの数え方（D-11）は当面の扱いがある                                                                                                                |
| `bps-derived-project-scoped`           | 今すぐ `ready` にできる                   | F-14 が直った。未決 2 件は当面の扱いがある                                                                                                                                   |
| `bps-derived-standalone`               | 今すぐ `ready` にできる                   | F-16 が直り、登録簿の表示の区分も合った。未決（D-13・D-11）は当面の扱いがある                                                                                                |

未決・仮定の印は、PJR-BDBK・PJR-FG8N の表から次の 3 点だけ変わった。`bps-task-edit` と `bps-task-verification` は 1 から 0、`bps-task-selection-preparation` は 1 から 2（F-10 の分）。`_TODO_`・`_CONTEXT_` はどの文書にも無い（`br-execution-result-judgment` の `_TODO_` は規則の説明である）。

### 5.8. 人が決めること

PJR-BDBK の J-01〜J-08 と PJR-FG8N の J-01〜J-06 を、重なり（定時の起動の主体）をまとめて並べ、PJR-086N の仮説から 1 件を足した。代わりに決めていない。お勧めは案である。元の列の「B-」は PJR-BDBK、「G-」は PJR-FG8N の番号を指す。

| ID   | 元                    | 決めること                                                                                                   | 選べる案                                                                                                                                                        | お勧めと理由                                                                                                                                                 | 決まると `ready` にできる文書                                                                                                 |
| ---- | --------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| D-01 | B-J-01                | 評価結果が最新にならないとき、review を始めるか（`br-review-verdict` の `U-03`）                             | A: 今のとおり、始めて保留の verdict を残す。B: 実装を変え、始めない                                                                                             | A。CDFD・BPS・BR・実装・`bac-task-completion` がそろっており、止まった理由が result に残る                                                                   | `bps-task-completion`。`br-review-verdict` は D-05・D-06 も要る                                                               |
| D-02 | B-J-02                | 人間の完了の判断を、人の確定のタスクの完了・中断で表すと確定するか（`cdfd-exec-cycle` の未決）               | A: 確定し、未決を閉じる。B: 未決のまま残す                                                                                                                      | A。状態定義がすでにその規則を持つ。人の確定のタスクを置かない schedule の扱いだけが残る                                                                      | 決めなくても `cdfd-exec-cycle` は `ready` にできる。決めると同書と `bps-task-completion` の参照の文が消える                   |
| D-03 | B-J-03                | 利用制限を着手の前に確かめるか                                                                               | A: 今のとおり、実行中に検知して待機・切替する。B: 着手の前に確かめる実装を足す                                                                                  | A。利用制限は実行してみないと分からない場合が多い。A なら `S-03`・`E-01` から利用制限を外して未決を消す                                                      | `bps-task-selection-preparation`。`br-actor-assignment` は D-04 と調査も要る                                                  |
| D-04 | B-J-04                | `br-actor-assignment` の残りの未決（自動選択でロールを絞るか、起動経路による差、事後レビューの既定の alias） | A: 3 点とも今のまま。B: 点ごとに変える                                                                                                                          | A。判定例が今の規則から導ける。alias の設定化は別の項目にする                                                                                                | `br-actor-assignment`（D-03 と、規則を足す調査の後）                                                                          |
| D-05 | B-J-05                | `br-execution-result-judgment` の `U-01`〜`U-03`（`br-review-verdict` の `U-05` は `U-02` と同じ）           | `U-01`: 今の二節のまま / 全必須節を検査。`U-02`: 止めない / 止める。`U-03`: 隔離なしの順 / schedule 系の隔離の順                                                | `U-01` は今のまま、`U-02` は止める（実装の直しは PJR-R9C2）、`U-03` は schedule 系の隔離の順。`U-03` の確かさは低い                                          | `br-execution-result-judgment`。`br-review-verdict` は D-01・D-06 も要る                                                      |
| D-06 | B-J-06                | `br-review-verdict` の `U-01`・`U-02`・`U-04`                                                                | `U-01`: 今の規則の順 / 欠落・不一致を先。`U-02`: `note` だけでも `complete-with-findings` / `complete`。`U-04`: review task の `owner` / QE                     | 3 点とも今の実装のまま（今の順、今のまま、`owner`）                                                                                                          | `br-review-verdict`（D-01・D-05 の後）                                                                                        |
| D-07 | B-J-07                | `bes-index` の確定の前提（PO の範囲・制限の承認、QE の照合、事実データの照合）                               | A: 留保を制限事項として残して `ready` にし、照合は別の項目にする。B: 照合が済むまで `draft` のままにする                                                        | A。同書が、確定後も留保は制限事項として扱うと書いている                                                                                                      | `bes-index`                                                                                                                   |
| D-08 | B-J-08、G-J-06        | 定時の起動を発行する主体                                                                                     | A: 外部のスケジューラとする。B: 夜間の運転を担う Orchestrator とする。C: 今は決めず、未決のまま `ready` にする                                                  | A。今の運用で、BPS もそう書いている。決めると 4 文書の印が同時に消える。`cdfd-orchestrator` の未決のうち起動周期・停止・再開の定め方は、A だけでは決まらない | 決めなくても `ready` にできる（`cdfd-orchestrator`・`bps-routine-register-schedule-cycle`）。`bes-routine-due` は D-10 が要る |
| D-09 | G-J-01                | Schedule のタスクの実行計画を、いつ作るか（`cdfd-schedule` の未決）                                          | A: 必要な時（実行の指示ごと）に作る。B: 展開の時にまとめて作る。C: 未決のまま残す                                                                               | A。BPS がすでに今の動きとして書いている。決定時期は `cdfd-exec-cycle` の確定時で、同書を `ready` にする前に決めるのがよい                                    | `cdfd-schedule`（F-11 を直した後）                                                                                            |
| D-10 | G-J-02                | 定期実行の期限到来の発生時点を、判定の時点とするか（`bes-routine-due` の仮定）                               | A: 判定の時点とする。B: 予定時刻とする                                                                                                                          | A。定時の起動が無ければ期限到来は観測されず、実装も判定の時点でだけ回を確定する                                                                              | `bes-routine-due`                                                                                                             |
| D-11 | G-J-03                | 派生成果物の生成要求の、対象の範囲と数え方                                                                   | A: 入口の起動 1 回を 1 回と数え、後続の段へ渡すことは数えず、重なりは別々に数える。対象の組は 3 つの BPS の出力から拾う。B: 未決のまま `draft` に残す           | A。3 つの BPS と実装が入口をすでに決めている                                                                                                                 | `bes-derived-content-requested`。`bes-index` と 3 つの BPS の同じ印も消える                                                   |
| D-12 | G-J-04                | 待つ Job が待ち時間を超えた回を、busy と同じく流し直すか（`br-routine-action-routing` の `U-01`）            | A: 流し直さない。B: 流し直す（実装と `stsd-routine-run` を変える）                                                                                              | A。すでに最大 1 時間待っており、流し直すと次の回と重なりやすい                                                                                               | `br-routine-action-routing`                                                                                                   |
| D-13 | G-J-05                | サイト生成・変更監視と、成果物ファイルの雛形作成を、CDFD のどこに置くか                                      | A: サイトは `P-10-02` の出力、変更監視は `P-10-01` の起動の 1 つ、雛形作成は `P-03-02` の出力とする。B: 未決のまま残す                                          | A。全体概要がサイトビルド出力を派生ビュー・索引に入れており、雛形作成は `SF-PLAN-01` が `P-03` に対応付けている                                              | 決めなくても `ready` にできる。決めると `cdfd-schedule` の F-12 を直せ、2 つの BPS の印が消える                               |
| D-14 | 新（PJR-086N の仮説） | プロジェクトの開始に当たらない対話の開始を、「PDCA の各サイクルが到来した」の条件の成立による到来と読むか    | A: そう読み、`bes-index` の `bes-cycle-arrived` に、利用者が運転を求めたことも条件の成立に当たると 1 文足す。B: 全体概要の `P-14` に 3 つ目の起点イベントを足す | A。全体概要と業務イベント一覧の行を増やさずに済む。B は済んだ `cdfd-overview` と `bes-index` の行の追加になる                                                | 決めなくても `cdfd-orchestrator` は `ready` にできる。B なら同書の 1 文と `bes-index` を直す                                  |

決める順のお勧めは、D-01・D-03・D-09 を先にする。3 つとも今の動きを認める案で、決まると `bps-task-completion`・`bps-task-selection-preparation`・`cdfd-schedule` が動く。

### 5.9. 変えていないものと残課題

- 対象の 29 文書と `bac-task-completion`、その `status` は変えていない。変えたのは、この個票の作業内容・対応結果・関連ドキュメントだけである。
- 必要な変更（ここでは変えていない）: N-01（`bps-routine-required` のトリガー）、N-02（`bac-task-completion` の BAC-06 の 1 文。承認済みの文書）、`br-actor-assignment` の 2 点の調査と規則の追加、D-09・D-13 の決定の後の F-11・F-12。直す項目は起票していない。
- `ready` にする人が知っておくとよい点: `cdfd-exec-cycle` を `ready` にすると、`cdfd-schedule` の未決（D-09）の決定時期が来る。`bps-task-judgment-integration` の `E-04` の再開は、コードの読みだけで確かめている。
- 完了条件についての仮説は置いていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-bdbk-fable-review-business-flow-2]]、[[prj-0001:pjr-fg8n-fable-review-business-flow-3]]、[[prj-0001:pjr-086n-fix-fable-findings-business-flow-2]]、[[prj-0001:pjr-r5j0-fix-fable-findings-business-flow-3]]、[[prj-0001:pjr-s00j-fable-recheck-business-flow-1]]
- 見直した文書（2 分野目）: [[cdfd-exec-cycle]]、[[cdfd-orchestrator]]、[[bes-index]]、[[bes-task-ready-selected]]、[[bps-task-selection-preparation]]、[[bps-task-edit]]、[[bps-task-verification]]、[[bps-task-judgment-integration]]、[[bps-task-completion]]、[[bps-deliverable-evaluation]]、[[br-task-selection-strategy]]、[[br-actor-assignment]]、[[br-execution-result-judgment]]、[[br-review-verdict]]
- 見直した文書（3 分野目）: [[cdfd-routine]]、[[cdfd-uc-routine]]、[[cdfd-schedule]]、[[cdfd-uc-schedule]]、[[bes-routine-due]]、[[bes-derived-content-requested]]、[[bps-routine-required]]、[[bps-routine-job-run]]、[[bps-routine-register-schedule-cycle]]、[[br-routine-action-routing]]、[[bps-planning-catalog-strategy-update]]、[[bps-planning-schedule-event-update]]、[[bps-derived-document-wide]]、[[bps-derived-project-scoped]]、[[bps-derived-standalone]]
- 相手として確かめた文書: [[bac-task-completion]]、[[stsd-task-execution]]、[[cdfd-overview]]、[[cdt-routine-action-kind]]、[[bps-reporting-monitoring-detection]]、[[prj-0001:dct-business-model-bps]]
- 追跡先: [[prj-0001:pjr-2f91-fable-review-to-ready]]、[[prj-0001:pjr-r9c2-review-without-verdict-completes]]
