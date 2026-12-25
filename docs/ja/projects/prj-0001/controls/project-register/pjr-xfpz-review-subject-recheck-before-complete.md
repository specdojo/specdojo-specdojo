---
specdojo:
  id: prj-0001:pjr-xfpz-review-subject-recheck-before-complete
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:01:24Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T23:38:16Z"
  conclusion: review の間に対象が変わったことを runner が内容のハッシュで見つけ、完了を記録せずに止める
  derived_from:
    - PJR-9T1P
  commit_type: fix
  commit_scope: exec
---

# PJR-XFPZ 完了を記録する前に、review の対象が変わっていないかを runner が確かめない

## 1. 課題内容

review 中に対象の文書が変わったことの検出が review の担当の確認に頼っていて、変わった文書を完了と記録しうる

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: BAC-07 の C-08 に足りない。`changed-during-review` の判定は review の agent が書く

## 3. 影響範囲

| 観点         | 影響                            |
| ------------ | ------------------------------- |
| スコープ     | review のタスクの完了の記録     |
| スケジュール | 影響なし                        |
| コスト       | 小さい                          |
| 品質         | 古い根拠での合格や完了を防ぐ    |
| 関係者       | review を含む schedule を使う人 |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 変化の検出が review の担当の申告に頼る                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 対応策   | runner が開始時と完了前の内容を比べる                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 完了条件 | 1. review の開始時と完了の記録の前に、runner が対象の内容のハッシュを比べる。変わっていれば完了を記録せず、`changed-during-review` として理由と次の操作を示す。 2. review が自分で書く result・記録の変更では止まらない。対象が複数の場合とプロダクトのリポジトリの場合も扱う。 3. テストと日英の文書がそろう。 共通: `CHANGELOG.md`・保護された設定・文書の `status` は変えず、文案と設定の案を対応結果に書く（設定の案は報告の `handoff` にも書く）。日英の文書とテストをそろえ、変えた範囲の検査を流す。全件のテストと lint は親の検証で確かめる。 |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/exec/review-subject.ts`（新規）: 対象の内容のハッシュを取り、開始時と完了の記録の前で比べる。変わっていれば、変わった文書・場所と次の操作を含む理由を返し、result の verdict を `changed-during-review` に書き換える。
- `cli:src/exec/run/schedule-prepare.ts`・`schedule-task.ts`・`in-place.ts`: 対象は grade の評価対象、タスクの `target_local_ids` のすべて、型の整備の schedule の型。隔離実行では統合先の作業ツリーと task worktree の両方を、in-place では作業ツリーを比べる。プロダクトのリポジトリの文書（`<repo>:<path>`）も同じに扱う。
- `cli:src/exec/pipeline-state.ts` と `pipeline-state.schema.yaml`: 開始時のハッシュを任意項目 `review_subjects` に残す。reporter・統合の段からの再開でも、最初の開始時と比べる。
- 文書: レビューガイドと exec運用ガイドの日英、[[bac-task-completion|業務受入条件（タスクの評価と完了）]] の BAC-07 の確認状況。
- テスト: `cli:tests/src/exec/review-subject.test.ts` と `cli:tests/src/exec/run/review-subject-recheck.test.ts`（新規）、`kata-review-stage.integration.test.ts` と `pipeline-state.test.ts`（追加）。

### 5.2. 判断した点

- 対象が変わった block には再開の情報（`pipeline_stage`）を付けず、`exec resume` で続けられないようにした。exec branch に変更前の内容が残り、再開すると古い内容で合格しうるため。次の操作は `exec release` と最初からの実行とした。
- 統合先の未 commit の編集も変化に数える。grade の鮮度の判定が作業ツリーの内容を見るのと合わせた。
- ハッシュは grade の `content_hash` と同じ規則とし、改行だけの違いは変化とみなさない。
- 登録簿の post-review は対象に含めていない。影響範囲が review のタスクで、post-review は統合した commit の差分を見るため。job run の review には、出力の変更を検出する処理がすでにある。

### 5.3. 残る制約

- pipeline を使わない review を、統合先が変わった後に同じ worktree で再開した場合は、最初の開始時の記録がないため、再開より前の変化は見つけられない。

### 5.4. CHANGELOG に書く事項

- 不具合修正: schedule の review の間に対象の文書が変わったとき、runner が内容のハッシュで見つけ、完了を記録せず `changed-during-review` として止めるようにしました。続けるには `exec release` の後に review を最初から実行します（PJR-XFPZ）。

保護された設定の変更は要らない。

## 6. 関連ドキュメント

- [[bac-task-completion|業務受入条件（タスクの評価と完了）]]: BAC-07 の C-08
- [[specdojo:review-guide|レビューガイド]]: 「完了の記録の前の対象の照合」
- [[prj-0001:pjr-9t1p-task-completion-acceptance-check|PJR-9T1P]]: 照合の結果
