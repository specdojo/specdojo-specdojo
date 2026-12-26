---
specdojo:
  id: prj-0001:pjr-sgwc-guide-recovery-steps-accuracy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T23:01:39Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-26T23:14:25Z"
  conclusion: 止まった列の続け方と、親の検証の再開の説明を、実装に合わせた
  derived_from:
    - PJR-53BV
---

# PJR-SGWC 列の再開と親の検証の再開の説明を、実装に合わせる

## 1. 概要

採点し直しで残った、実装と違う再開の手順と親の検証の説明を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 次の文書の最新の採点結果（`docs/ja/projects/prj-0001/execution/grade/results/cli/`、2026-12-27）の重い指摘を実装と照らし、直すか、直さない理由を表に書いてある: `deliverable-authoring-guide`・`exec-outcome-guide`・`sysd-critical-flows`。
- `deliverable-authoring-guide`: post-review で止まった `exec queue` の列について、項目を close した後と流し直した後に実際にできる手順だけを書いてある。同じ列の再実行が失敗する場合は、残りの段で列を作り直す手順にする。
- `exec-outcome-guide`: reporter の再開と親の検証（設定の変更、結果の欠落、統合先の取り込みで commit が増えた場合）の説明が、今の実装と `exec-operation-guide` に合う。正本は 1 か所にし、ほかは参照にする。
- 直した説明ごとに、根拠のコードの場所を対応結果に書いてある。周りの同じ種類の説明も実装と照らし、食い違いがあれば合わせて直す。
- 大きさの指標だけの指摘と、移行の章の分割は直さない。章の移動・新しい文書は作らない。コードは変えない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                              |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 3 文書の採点結果の重い指摘 7 件を実装と照らした                                   |
| 2   | 直してテストを足す                   | DEV  | done | 文書 3 件の日英を直した。完了条件が「コードは変えない」ため、テストは足していない |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 整形と catalog の検査を流した。全件のテストと lint は親の検証で確かめる           |

## 5. 対応結果

### 5.1. 重い指摘の扱い

| 文書                          | 指摘             | 扱い     | 内容・理由                                                                                      |
| ----------------------------- | ---------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `deliverable-authoring-guide` | F009・F014       | 直した   | post-review で止まった列の続け方を、実際にできる手順に書き直した                                |
| `exec-outcome-guide`          | F002・F008・F009 | 直した   | 「reporter の再開と親検証」を実装に合わせて表に書き直し、この章を正本にした                     |
| `exec-outcome-guide`          | F006             | 直さない | 大きさの指標だけの指摘のため（完了条件の対象外）                                                |
| `sysd-critical-flows`         | F006             | 直さない | 大きさの指標だけの指摘のため（完了条件の対象外）。重い指摘はこの 1 件だけで、文書は変えていない |

### 5.2. 直した説明と根拠

パスは `cli` リポジトリのルートからの相対である。

| 直した説明                                                                                            | 根拠のコード                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 止まった列の `exec queue run` は、失敗した段から流し直す                                              | `src/exec/queue.ts` の `stepNeedsRun` と `runQueue`                                                                                                                                |
| post-review に通らない run は失敗で終わり、列が `stopped` になる                                      | `src/exec/run/register-post-review.ts`（`incomplete` は `waiting`・`failure`）、`src/exec/register.ts` の `registerRunExitCode`                                                    |
| `done` の項目の `exec run --register` はエラーになる                                                  | `src/exec/register.ts` の `requireRunnableRegisterItem`                                                                                                                            |
| 統合済みで `waiting` の項目は、`--resume` なしで流し直せる                                            | `src/exec/run/register-worktree.ts`（再開できる run の保護は worktree が残る場合だけ）                                                                                             |
| 列を作り直すときは別の ID にする（同じ ID は拒否）。止まった列は取り消せる                            | `src/exec/queue-command.ts`（`Queue already exists`）、`src/exec/queue.ts` の `cancelQueue`                                                                                        |
| 保存済みの親検証は、現在の設定と並びまで合い、失敗が無いときだけそのまま使う                          | `src/exec/run/agent-pipeline.ts` の `refreshParentValidationsForReporterResume`、`src/exec/parent-validation.ts` の `hasRecordedParentValidations`・`failedParentValidationReason` |
| 設定の変更・結果の欠落・失敗では、親検証を流し直すだけで、executor からやり直さず再開も拒否しない     | 同上。呼び出しは `src/exec/run/schedule-task.ts`（schedule）と `src/exec/run/register-resume.ts`（register）                                                                       |
| register の再開で統合先から新しい commit を取り込むと、成功済みでも変更の種類で絞らずにすべて流し直す | `src/exec/run/register-resume.ts`（`syncedIntegrationTargets` を `force` に渡す）、`agent-pipeline.ts`（`force` のとき `selection` を渡さない）                                    |
| 流し直しは runner の結果をすべて置き換え、executor 由来の検証は残す                                   | `src/exec/parent-validation.ts` の `replaceParentValidationResults`                                                                                                                |
| `paths` により流さなかった検証は `not_applicable` の記録が残り、流し直しを求めない                    | `src/exec/parent-validation.ts` の `runParentValidationBatch`                                                                                                                      |
| executor evidence が欠けると、schedule は新しい executor run、register は再開を拒否する（運用ガイド） | `src/exec/run/schedule-task.ts`、`src/exec/register-resume.ts`（`succeeded executor evidence is missing or invalid`）                                                              |

### 5.3. 周りの説明

- `exec-operation-guide` の説明は実装と合っていた。親検証をそのまま使うか流し直すかの説明 3 か所（「executor / reporter pipelineの実行と復旧」の reporter の再開、「register実行の再開」の取り込みの順と reporter 段の再開）を、`exec-outcome-guide` の「reporter の再開と親検証」への参照に置き換えた。
- 列の再開を説明するほかの文書（`command-reference-exec` の「exec queue」など）に、実装との食い違いは見つからなかった。

### 5.4. 迷った点と選んだ理由

- 親検証の再開の正本は `exec-outcome-guide` の章にした。運用ガイドでは同じ説明が 4 か所に分かれ、判定の詳細はすでに `exec-outcome-guide` を正本としているためである。運用ガイドには、段ごとの対処の表の「親検証だけ再実行される」など、手順に要る短い記述だけを残した。
- 列の続け方は、直しが要る場合に同じ列を流し直す手順にした。止まった段のコマンドが項目の流し直しと同じためである。close した場合と、列の外で流し直して `done` にした場合は、残りの段で列を作り直す手順にした。
- 英語版の `exec-operation-guide` の翻訳元のハッシュは、直す前の値が最新の採点結果（2026-12-26）の `content_hash` と同じことまで確かめた。sandbox から Git の差分を読めず、その後の日本語版の変更の有無は確かめていない。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed（文書）
- 文案: 成果物・型の作成ガイドの、post-review で止まった `exec queue` の列を続ける手順を直した。close した項目を含む列は、残りの段で作り直す。
- 文案: exec結果の判定・再開ガイドの、reporter の再開と親検証の説明を実装に合わせた。設定の変更や結果の欠落では親検証を流し直すだけで、executor からのやり直しや再開の拒否はしない。

### 5.6. 変更したファイルと検証

- `cli:docs/ja/specdojo/guides/deliverable-authoring-guide.md`、`cli:docs/en/specdojo/guides/deliverable-authoring-guide.md`
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`、`cli:docs/en/specdojo/guides/exec-outcome-guide.md`
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`、`cli:docs/en/specdojo/guides/exec-operation-guide.md`
- 英語版 3 件は、日本語版の整形後の SHA-256 で `translated_from.source_hash` を更新した。
- Prettier を上の 6 件とこの個票に流した。lint と全件のテストは親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:deliverable-authoring-guide]]
- [[specdojo:exec-outcome-guide]]
- [[specdojo:exec-operation-guide]]
- [[sysd-critical-flows]]
