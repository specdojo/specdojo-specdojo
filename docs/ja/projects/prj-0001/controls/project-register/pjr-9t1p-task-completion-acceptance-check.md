---
specdojo:
  id: prj-0001:pjr-9t1p-task-completion-acceptance-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: QE
  registered_at: "2026-12-24T23:20:24Z"
  completed_at: "2026-12-25T22:10:39Z"
  conclusion: 確認待ちの 8 条件を照合し、満たすのは BAC-04 だけと分かった。不足は 7 件（PJR-S7X7・XFPZ・VJP2・HA7H と、判断の PJR-715Z・FC8T・Q6GK）で扱う
  derived_from:
    - PJR-MFS4
---

# PJR-9T1P タスク完了の「確認待ち」の受入条件を実装・設計と照合する

## 1. 概要

設計の対応表で「確認待ち」の受入条件（BAC-02〜04・06〜09 の一部）を実装・設計と照合し、確認状況を更新する

## 2. 入力

- 2026-12-25 の [[prj-0001:pjr-gvmg-tza8-triage-docs]] の照合で、設計の未決の追跡先が無いことが分かり、起票した
- 追跡の元: [[bac-task-completion]] の、設計の対応表の留保

## 3. 完了条件

- 「確認待ち」の条件ごとに、照合した設計と実装の場所、満たすかどうかを書いてある。
- 対応表の確認状況を、照合の結果に合わせてある。
- 足りないものは直さず、登録の候補として対応結果に挙げてある。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                       |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | BAC-02〜09 を cli の実装・テスト・設計と照合した。直すのは対応表と留保だけと決めた                         |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | [[bac-task-completion]] を直した。完了条件のとおり実装は直さず、テストの変更はない。この文書に英語版はない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形と markdownlint を通し、照合の結果と登録の候補を対応結果に書いた                                       |

## 5. 対応結果

「確認待ち」が残っていた BAC-02〜09 を照合した。概要にない BAC-05 も、[[prj-0001:pjr-7d61-regrade-fix-round2]] で確認待ちに改められていたため含めた。照合は実装とテストの記述を読んで行い、テストの実行と実際のタスクでの試行はしていない。

### 5.1. 照合の結果

実装の場所は cli リポジトリのパスで示す。満たす範囲と足りない理由は [[bac-task-completion]] の対応表の確認状況に書いた。

| 条件   | 照合した実装                                                                                                                                                                                      | 照合した設計                                                                                                   | 満たすか                                                                |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| BAC-02 | `src/grade/target-discovery.ts` の `selectGradeTargets`、`src/grade/targets.ts` の `gradeSourceHashes`、`src/review/grade.ts` の `classifyReviewGrade`                                            | [[bps-deliverable-evaluation]] の `S-01`。評価結果のデータの設計はない                                         | 一部不足。選定の指定では検出できるが、review の前の判断は内容しか見ない |
| BAC-03 | `src/grade/run.ts` の `runGradeUnlocked`、`src/review/grade.ts` の `ensureReviewGrade`、`src/exec/review-completion.ts` の `reviewCompletionBlockReason`                                          | [[bps-deliverable-evaluation]] の `E-01`、[[bps-task-completion]] の `E-02`、[[stsd-task-execution]] の `T-07` | 一部不足。完了は保留するが、停止範囲と補完担当の記録がない              |
| BAC-04 | `src/grade/run.ts` の `assertCurrentContext`、`src/review/grade.ts` の `ensureReviewGrade`                                                                                                        | [[bps-deliverable-evaluation]] の `E-02`                                                                       | 満たす                                                                  |
| BAC-05 | `src/exec/events.ts` の `canCompleteTask`、`src/exec/run/schedule-task.ts` の `finalize`                                                                                                          | [[bps-task-completion]] の `S-02`・`S-03`、[[stsd-task-execution]] の `T-06`                                   | 一部不足。完了の記録が完了条件・verdict・PO の判断を照合しない          |
| BAC-06 | `src/exec/review-completion.ts` の `PENDING_REVIEW_VERDICTS`、`src/exec/worktree-ops-commit.ts` の `assertNoAgentReadyPromotion`                                                                  | [[bps-task-completion]] の `E-03`、[[specdojo:exec-human-finalize-standard]]                                   | 一部不足。`incomplete` でも完了が記録される                             |
| BAC-07 | `src/review/grade.ts` の `decideReviewGradeAction`、`src/exec/review-kata.ts` の `enforceKataReviewVerdict`、review の手順の `docs/ja/specdojo/exec-templates/xrp-common-conventions-template.md` | [[bps-task-completion]] の `E-01`、[[stsd-task-execution]] の `T-07`                                           | 一部不足。C-05・C-06 は満たし、C-07・C-08 に足りない部分がある          |
| BAC-08 | `src/grade/run.ts` の `runGradeUnlocked`、`src/exec/run/schedule-prepare.ts` の `gradeBeforeReviewPlan`                                                                                           | [[bps-deliverable-evaluation]] の「前提条件」。実装の設計はない                                                | 不足。editor との照合がない                                             |
| BAC-09 | `src/exec/core.ts` の `runLockedEventCommand`、`src/exec/events.ts` の `canClaimTask`・`canCompleteTask`・`canReopenTask`                                                                         | [[stsd-task-execution]] の共通条件、[[stsd-register-entry]] の `M-01`                                          | 一部不足。操作の権限は見るが、PO・PM の判断の権限は見ない               |

### 5.2. 登録の候補

どれも直していない。種別は案である。

| No  | 候補                                                | 足りないことと決めること                                                                                                                                                   | 種別の案 | 条件                   |
| --- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------- |
| 1   | 未充足の判断が残るタスクの完了の扱いを決める        | review の verdict が `incomplete` のときも、確定用の result が差し戻しのときも、完了を記録できる。止めるか、後の人の確定に任せるかと、再計画要求を Plan へ渡す方法を決める | decision | BAC-05・BAC-06         |
| 2   | review の鮮度の判断に評価コンテキストを加える       | review の前の判断が `content_hash` だけを見る。依存先・Kata の変化でも評価し直し、review の手順の鮮度の確認にも Kata の変化を加える                                        | issue    | BAC-02、BAC-07 の C-07 |
| 3   | 完了を記録する前に、runner が対象の内容を確かめ直す | review 中の変更の検出が、review の担当の確認に頼る                                                                                                                         | issue    | BAC-07 の C-08         |
| 4   | 評価者が editor と同じ主体なら評価を始めない        | 照合がない。先に「同じ主体」の範囲（同じ agent 名、同じモデル、同じ起動のどれか）を決める                                                                                  | decision | BAC-08                 |
| 5   | 評価不能の記録に停止範囲・補完担当を残す            | 欄がない。完了条件の定義がない成果物を評価不能にするかも決める                                                                                                             | todo     | BAC-03                 |
| 6   | 完了の判断者・記録者の権限を照合するか決める        | PO・PM の役割を見ない。人が行うタスクを agent の名前で完了にできる                                                                                                         | decision | BAC-09                 |
| 7   | 評価結果のデータの設計を書く                        | [[cdsd-execution]] に評価結果のデータストアがなく、対応表の設計の列が埋まらない                                                                                            | todo     | BAC-01〜04・BAC-08     |

### 5.3. 残ること

- 登録の候補を起票したら、[[bac-task-completion]] の留保の追跡先を、起票した項目に差し替える。差し替えずに本項目を close すると、追跡先が完了した項目になる。
- 完了条件の設計の充足（DC-003）は、候補の扱いが決まるまで満たしたと扱わない。

## 6. 関連ドキュメント

- 影響先: [[bac-task-completion]]
- 根拠: [[bps-deliverable-evaluation]]、[[bps-task-completion]]、[[stsd-task-execution]]、[[stsd-register-entry]]、[[specdojo:review-guide]]
- 後続: [[prj-0001:pjr-mjc2-task-completion-representative-trial]]、[[prj-0001:pjr-my8z-decision-material-progress-and-acceptance]]
