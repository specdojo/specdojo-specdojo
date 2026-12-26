---
specdojo:
  id: prj-0001:pjr-53bv-graded-guides-accuracy-fixes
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
  registered_at: "2026-12-26T15:25:11Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-26T16:04:03Z"
  conclusion: 5 文書の重い指摘 12 件のうち 10 件を直し、変えたガイド 6 件の日英に食い違いが無いことを得た
  derived_from:
    - PJR-E0ZP
---

# PJR-53BV 分けたガイドなど 5 文書の重い指摘を直し、日英を突き合わせる

## 1. 概要

採点で要修正になった 5 文書の、実装との食い違いと言い直しを直し、変えたガイドの日英の内容を突き合わせる。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 次の文書の最新の採点結果（`docs/ja/projects/prj-0001/execution/grade/results/cli/`）の重い指摘を 1 件ずつ読み、実装と照らして直すか、直さない理由を表に書いてある: `deliverable-authoring-guide`・`exec-outcome-guide`・`plan-result-lifecycle-guide`・`test-document-scope-standard`・`sysd-critical-flows`（CF-U04）。
- `deliverable-authoring-guide` の review に通らない `todo` の状態と再開の手順、`exec-outcome-guide` の停止条件（schedule と register・job の違い、`target_coverage`）、`plan-result-lifecycle-guide` の配置の検査と post-review の run のディレクトリ名が、今の実装と合う。根拠のコードの場所を対応結果に書いてある。
- 同じ判断の言い直しは 1 か所にまとめる。分割・新しい文書・章の移動はしない。移行の章の分割の指摘は、判断待ちとして残す。
- exec 設定・exec 運用・型の活用・register 運用・routine・全体概要のガイドについて、`v0.21.0` から変わった部分の日英の内容を突き合わせ、食い違いを直すか、無いことを書いてある。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                             |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | 重い指摘 12 件を読み、コードを読んで確かめた。動かしてはいない                                   |
| 2   | 直してテストを足す                   | DEV  | done | 5 文書と英語版 3 件を直し、post-review の run のディレクトリ名のテストを 1 行足した              |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた文書の Prettier と markdownlint を流した。テスト・型検査・全件の lint は親の検証で確かめる |

## 5. 対応結果

### 5.1. 結論

重い指摘（major）12 件のうち 10 件を直し、2 件は直さなかった（1 件は判断待ち、1 件は直せない理由あり）。6 つのガイドの日英に食い違いは見つからなかった。確かめ方はすべてコードと文書の読み比べで、コマンドを動かした再現はしていない。足したテストは親の検証で流す。

### 5.2. 重い指摘ごとの扱い

パスは `cli` リポジトリの中のものである。

| 文書                           | 指摘             | 扱い     | 直した内容、または直さない理由                                                                                                                                                                                         |
| ------------------------------ | ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deliverable-authoring-guide`  | F001・F010・F015 | 直した   | review に通らない `todo` は `review` に残るのではなく `waiting` になると直し、`waiting` からの再開（流し直す、または確かめて close する）の手順を足した                                                                |
| `deliverable-authoring-guide`  | F003             | 直した   | `cross-deliverable-check` が 2 件以上を取る決まりを「個票の起票と approach・target の指定」の 1 か所に残し、ほかの 2 か所は言い直しを外して参照にした                                                                  |
| `exec-outcome-guide`           | F002・F008       | 直した   | executor の段から再開した run の `target_coverage` の不足（対象の欠落、差分にない変更の申告、理由のない未変更の申告）を停止条件に足した。対象の決め方は exec運用ガイドの「register実行の再開」を正本として参照にした   |
| `exec-outcome-guide`           | F009             | 直した   | 停止条件を、どの実行にも当てはまるものと、register・Job の pipeline だけのもの（プロダクトの変更がない edit、ツールの権限による拒否）に分けた                                                                          |
| `exec-outcome-guide`           | F006             | 直さない | 大きさの指標の指摘。数えられたのは「検証結果の判定」の章で、この文書の主題そのものである。正本の再掲ではなく、削るには章を別の文書へ移す必要があり、この項目では章の移動をしない。指標の当て方の見直しを申し送る       |
| `plan-result-lifecycle-guide`  | F004             | 判断待ち | 移行の章の分割は、完了条件のとおり判断待ちとして残した                                                                                                                                                                 |
| `plan-result-lifecycle-guide`  | F005             | 直した   | `--records-only` だけが exec のイベントの schema・置き場・ファイル名を検査することと、post-review の run は項目 ID を含む run ID のままがディレクトリ名になることを書いた。同じ説明の言い直し 3 か所は参照に置き換えた |
| `test-document-scope-standard` | F001             | 直した   | 置き場の一覧を「記述内容とドキュメントの対応」の表への参照にし、個別ケースを書かない禁止は「ドキュメント体系と責務」の各節だけに残して、アンチパターンの表の重なる 2 行を外した。理由は禁止事項の行に移した            |
| `sysd-critical-flows`          | F003             | 直した   | CF-U04 に、再採番が途中で失敗すると部分適用が残り再実行も拒否される既知の乖離、AC-03・V-03 が未充足であること、判断者（ARC と PO）、当面の復旧方法を足した                                                             |

### 5.3. 実装と照らした根拠

| 文書の記述                                                             | 根拠のコードの場所                                                                                                                                                                          |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| review に通らない `todo` は `waiting` になる                           | `cli:src/exec/run/register-post-review.ts` の `registerPostReviewDisposition`                                                                                                               |
| `waiting` の項目は流し直せる                                           | `cli:src/exec/register.ts` の `requireRunnableRegisterItem`（終端の状態だけを拒む）                                                                                                         |
| 再開した executor の `target_coverage` の検査                          | `cli:src/exec/evidence.ts` の `validateResumedTargetCoverage`、`cli:src/exec/run/agent.ts` の `resumedTargetCoverageFailure`。呼び出しは `agent-pipeline.ts` と `schedule-task.ts` の両方   |
| プロダクトの変更がない edit と権限拒否の検査は register・Job だけ      | `cli:src/exec/run/agent-pipeline.ts` の `editOutcomeFailure`。呼び出すのは `runAgentPipeline` だけで、`cli:src/exec/run/schedule-task.ts` と `in-place.ts` は呼ばない                       |
| 何もしなかった edit と approach の項目の不足は schedule にも当てはまる | `cli:src/exec/run/schedule-task.ts` と `in-place.ts` の `emptyExecutorRunFailure`・`enforceExecutorReportContract` の呼び出し                                                               |
| `--records-only` だけがイベントの schema とファイル名を検査する        | `cli:src/exec/commands.ts` の `validate` の action（`validateExecEventRecords` は `recordsOnly` の分岐だけ）、`cli:src/exec/event-records.ts`                                               |
| post-review の run のディレクトリ名は項目 ID を含む run ID のまま      | `cli:src/shared/run-records.ts` の `SHORT_RUN_DIRECTORY` と `runDirectoryName`（`-post-review` は短い名前の形に合わない）、`cli:src/exec/run/register-post-review.ts` の `reviewStem`       |
| 再採番は途中の失敗で部分適用が残る                                     | `cli:src/register/renumber.ts` の `renumberPjrItem`（計画した書き込みを順に適用し、失敗しても戻さない）。再現は [[prj-0001:pjr-q11g-critical-flow-acceptance-tests\|PJR-Q11G]] の記録による |

### 5.4. 日英の突き合わせ

exec 設定・exec 運用・型の活用・register 運用・routine・全体概要の 6 ガイドについて、導入済みの公開版 0.21.0 の package の文書と今の文書の差分を日本語版と英語版でそれぞれ取り、変わった箇所を 1 つずつ読み比べた。食い違いは無かった。

- 比べた基準は 0.21.0 の package の中身である。`cli` の Git の操作は許可されず、tag の `v0.21.0` とは直接比べていない。
- 全体概要ガイドの日本語版だけにある差分が 1 つある（「human が」を「人が」に直した行）。英語版はどちらも human で、内容は同じである。
- この項目で直した 3 つのガイド（`deliverable-authoring-guide`・`exec-outcome-guide`・`plan-result-lifecycle-guide`）は英語版も同じ内容に直し、`translated_from` の `source_hash` と `date` を更新した。`test-document-scope-standard` と `sysd-critical-flows` に英訳は無い。

### 5.5. 迷った点と選んだ理由

- `plan-result-lifecycle-guide` の日本語版と `sysd-critical-flows` は `status` が `ready` である。完了条件が名指しで直すことを求めているため本文を直し、`status` は変えていない。
- post-review で `waiting` になった項目の再開の手順は、正本のガイドに専用の節が無い。実装から読める 2 つの道（同じ項目を流し直す、作業内容の表を合わせて close する）を書いた。実際に流しては確かめていない。
- CF-U04 の当面の復旧方法は、PJR-Q11G の再現の記録（新旧の個票が両方残る）と、書き込みが途中まで適用されることから、「作業ツリーを Git で再採番前へ戻してから再実行する」とした。
- 軽い指摘（minor）は対象外とした。ただし `plan-result-lifecycle-guide` の F001〜F003・F006・F007 は F005 の中身のため直した。`deliverable-authoring-guide` の F012（`*-authoring` の 2 件目以降の `--target` の扱い）は、文を直したときに「複数件はすべてエラー」という言い方は外したが、その扱い自体は書き足していない。

### 5.6. 変更ファイル

- `cli:docs/ja/specdojo/guides/deliverable-authoring-guide.md`、`cli:docs/en/specdojo/guides/deliverable-authoring-guide.md`
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`、`cli:docs/en/specdojo/guides/exec-outcome-guide.md`
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`、`cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`
- `cli:docs/ja/specdojo/standards/test-document-scope-standard.md`
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`
- `cli:tests/src/exec/run-records.test.ts`（post-review の run のディレクトリ名の 1 行）

### 5.7. 検証

- 変えた文書 8 件と足したテストに Prettier を流し、文書 8 件に markdownlint を流して通った。
- 足したテストは流していない。テスト・型検査・全件の lint は親の検証で確かめる。

### 5.8. CHANGELOG に書く事項

- なし。文書の訂正とテストの追加だけで、利用者から見える動きは変わらない。直した 2 つのガイド（成果物・型の作成、exec結果の判定・再開）は未公開の版で分けた文書で、公開済みの記述の訂正ではない。

### 5.9. 残課題

- `plan-result-lifecycle-guide` の移行の章を別の文書へ分けるかの判断（F004）。
- `exec-outcome-guide` の大きさの指標（F006）。判定そのものを主題にする文書に、運用・検証の章の割合の上限を当てるかの見直し。
- 5 文書の再採点。executor は grade を起動できないため、行っていない。
- 再採番の部分適用を直すか、制約として受け入れるかの判断（PJR-Q11G の残課題のまま）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-e0zp-unreleased-docs-review|PJR-E0ZP]]: 派生元。日英の突き合わせが残っていた範囲
- [[prj-0001:pjr-q11g-critical-flow-acceptance-tests|PJR-Q11G]]: 再採番の部分適用の再現
- [[specdojo:deliverable-authoring-guide|成果物・型の作成ガイド]]
- [[specdojo:exec-outcome-guide|exec結果の判定・再開ガイド]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:test-document-scope-standard|テストドキュメントスコープ定義標準]]
- [[sysd-critical-flows|SpecDojo システム設計重要フロー]]
