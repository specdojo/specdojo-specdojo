---
specdojo:
  id: prj-0001:pjr-ff88-schedule-single-integration-commit
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:16:02Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T07:37:27Z"
  conclusion: schedule のタスクの成功した 1 回の実行で、成果の commit を 1 件にした。タスク 1 つの commit は 4 件から 3 件に減る。イベントの commit の題名に、タスクの名前と起きたことが入る。0.23.0 に入る。
---

# PJR-FF88 schedule の実行の commit を 1 件にまとめ、題名でタスクがわかるようにする

## 1. 概要

schedule のタスクは 1 回の実行で 4〜6 件の commit を作り、題名も ID だけで中身がわからない。成果と統合を 1 件にまとめ、記帳の題名を読めるようにする。

## 2. 入力

- indie の承認（2026-12-28、案 A とメッセージの改善）。2026-12-10 以降の 107 タスクのうち 78 が 4 件（claim・成果・merge・complete）、19 が 6 件（block・unblock が加わる）だった。登録簿の項目の実行では、統合を 1 件にする形を導入済みである。入れる版は 0.23.0

## 3. 完了条件

- schedule のタスクの成功した 1 回の実行で、プロジェクトリポジトリの統合先に入る成果の commit が 1 件になる。形と、merge commit に戻す例外の条件は、登録簿の項目の実行と同じにし、同じ処理を使う
- 統合の commit の本文に、登録簿の項目と同じ要点（実行の要点・途中の commit の題名・統合した先端・参照）が入る
- schedule のイベントの commit（claim・complete・block・unblock・release など）の題名から、ID を見なくても、どのタスクが、どうなったかがわかる。タスクの名前を入れ、長いときは、今ある題名の切り詰めの決まりに従う。`output_locale` の言語に合わせるかは、登録簿の記帳の題名にそろえる
- 開始の記録（claim）は、残す。完了の記録をまとめる案 B は、この項目では行わない
- 途中で落ちた run の再開、二重の着手の防止、統合済みの判定、`register history`・`register log`・`exec status` などの読み取りが、まとめた後も、前からある履歴でも、同じ結果になる
- 履歴を書き換えない。push 済みの commit を変えない。登録簿の専用ブランチを使う設定と使わない設定の両方で確かめてある
- 使い捨てのリポジトリで実際に流し、直す前と後の commit の件数と題名を表にしてある。場合分けをテストで確かめてある
- 関係するガイド・リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                          |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | 今の commit を作る場所と件数を調べる | DEV  | done | 着手・成果・merge・完了の 4 件。登録簿の専用ブランチを使わない設定では 3 件                   |
| 2   | 直してテストを足す                   | DEV  | done | 登録簿の項目と同じ統合の処理に切り替え、題名の組み立てを 1 か所にした。テストの実行は親の検証 |
| 3   | 前と後を比べ、対応結果にまとめる     | DEV  | done | 使い捨てのリポジトリで 16 通りを流した                                                        |

## 5. 対応結果

### 5.1. 実施内容

- 統合: schedule のタスクの統合を、登録簿の項目の実行と同じ処理（`mergeWorktreeIntoCurrent` の `linear`）に切り替えた。プロジェクトリポジトリの統合先に入る成果の commit は 1 件になる。merge commit に戻す例外（競合、統合先に無い commit の取り込み、有効な `pre-merge-commit` hook、古い Git など）も同じ条件である。
- 統合の commit の本文: 実行の要点、`Executor`・`Reporter`、途中の commit の題名（`Folded-Exec-Commits`）、統合した先端（`Integrated-Exec-Commit`）、参照（`Refs`）を入れる。
- イベントの commit の題名: `docs(exec <task-id>): 着手: <タスクの名前（成果物の名前）>` の形にした。長い題名は登録簿の記帳と同じ関数で切り詰め、言語も同じく `output_locale` に従う。本文には `Exec-Event` と `Refs` を入れる。
- 専用ブランチを使わない設定: run の終わりの記帳の commit も同じ題名の形にした。複数のタスクが入るときは、起きたことごとに名前を並べる。
- 開始の記録（claim）は残し、完了の記録をまとめる案 B は行っていない。既存の commit を書き換える処理も足していない。
- worktree の撤去: 統合済みの先端を判定し、1 件にまとめた後の撤去で不要な退避を作らないようにした。

### 5.2. 前と後の比較

使い捨てのリポジトリで、直す前（導入済みの 0.22.0）と後（この変更）の `exec run` を流した。件数は、統合先と専用ブランチの commit の合計である。

| 専用ブランチ | 場面                       | 前  | 後  | 後の内訳                                               |
| ------------ | -------------------------- | --- | --- | ------------------------------------------------------ |
| 使う         | 成功                       | 4   | 3   | 統合 1、着手、完了                                     |
| 使う         | 失敗の後に再開             | 7   | 6   | 統合 1、着手、中断、再開、完了、専用ブランチの取り込み |
| 使う         | 統合の後の撤去で失敗し再開 | 7   | 6   | 同上                                                   |
| 使う         | `pre-merge-commit` hook    | 4   | 4   | 例外により merge commit に戻る                         |
| 使わない     | 成功                       | 3   | 2   | 統合 1、完了                                           |
| 使わない     | 失敗の後に再開             | 4   | 4   | run の記録の競合により merge commit に戻る             |
| 使わない     | 統合の後の撤去で失敗し再開 | 4   | 3   | 統合 1、記帳 2                                         |
| 使わない     | `pre-merge-commit` hook    | 3   | 3   | 例外により merge commit に戻る                         |

題名は次のとおり変わった。

| commit             | 前                                                      | 後                                                         |
| ------------------ | ------------------------------------------------------- | ---------------------------------------------------------- |
| 成果と統合         | `exec(T-TEST-doc-010): Local pipeline document` が 2 件 | 同じ題名が 1 件                                            |
| 着手               | `docs(exec): claim T-TEST-doc-010`                      | `docs(exec T-TEST-doc-010): 着手: Local pipeline document` |
| 中断               | `docs(exec): block T-TEST-doc-010`                      | `docs(exec T-TEST-doc-010): 中断: Local pipeline document` |
| 再開               | `docs(exec): unblock T-TEST-doc-010`                    | `docs(exec T-TEST-doc-010): 再開: Local pipeline document` |
| 完了               | `docs(exec): complete T-TEST-doc-010`                   | `docs(exec T-TEST-doc-010): 完了: Local pipeline document` |
| run の終わりの記帳 | `exec(run): record execution events and run records`    | `docs(exec T-TEST-doc-010): 完了: Local pipeline document` |

### 5.3. 確かめたこと

- 読み取り: 前と後の CLI が作った履歴を、専用ブランチを使う設定と使わない設定のそれぞれで、両方の CLI から読んだ。`exec status`、生成した状態、`register log`、`exec validate` の結果は 4 通りとも一致した。
- 二重の着手: 終わったタスクをもう一度流すと、4 通りとも「already done; nothing to run」で終わった。
- 再開: 統合の後で落ちた run を再開しても、統合の commit は増えなかった。
- `register history` は、個票の履歴だけを読み、今回の commit の形に依存しないことをコードで確かめた。実行しての比較はしていない。
- 比較の実行は、`node` の直接の起動が許可されなかったため、`cli/tmp/ff88` に置いた使い捨ての vitest ファイルから行った。
- 場合分けのテスト（題名、本文、1 件の統合、例外、再開、撤去）を足し、既存のテストを新しい形に直した。executor はテストを実行していない。親の検証で確かめる。
- 日本語と英語のガイド・標準・コマンドリファレンス 6 組を直し、英語版の翻訳元のハッシュを更新した。システム設計の重要フローも直した。

### 5.4. 残課題

- 専用ブランチを使わない設定で、失敗の後に再開すると、run の記録が競合して merge commit に戻る。登録簿の項目の実行と同じ例外であり、件数は前と同じである。
- job の実行と、手動の `exec worktree merge` の統合の形は変えていない。
- cli などのプロダクトリポジトリの統合の commit の文は変えていない。
- 比較に使った `cli/tmp/ff88` は、削除の操作が許可されなかったため残っている。Git の管理外であり、worktree の撤去で消える。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: schedule のタスクの実行で、プロジェクトリポジトリの統合先に入る成果の commit を、登録簿の項目の実行と同じく 1 件にまとめた。merge commit に戻す例外の条件も同じである。
- 行の文案: schedule のイベントの commit の題名を `docs(exec <task-id>): 着手: <名前>` の形に変え、タスクの名前と起きたことが読めるようにした。題名の言語は `output_locale` に従う。以前の `docs(exec): claim <task-id>` や `exec(run): record execution events and run records` の題名で commit を探している場合は、`Refs: <project-id>:<task-id>` で探す形に直す。

## 6. 関連ドキュメント

- [[specdojo:schedule-operation-guide]]
- [[specdojo:exec-worktree-guide]]
- [[specdojo:branch-workflow-guide]]
- [[specdojo:register-operation-guide]]
- [[specdojo:git-branching-standard]]
- [[specdojo:command-reference-exec]]
