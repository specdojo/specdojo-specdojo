---
specdojo:
  id: prj-0001:xer-pjr-53bv-20261226t153131z-10b98b13
  type: exec-result
  task_id: PJR-53BV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-53BV/20261226T153131Z-10b98b13/plan.md
  started_at: "2026-12-26T15:31:45.318Z"
  completed_at: "2026-12-26T15:52:45.053Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 採点で要修正になった 5 文書の重い指摘 12 件のうち 10 件を直し、2 件は直していない（plan-result-lifecycle-guide の F004 は判断待ち、exec-outcome-guide の F006 は章の移動が要るため）。英語版 3 件を同じ内容に直し、翻訳元のハッシュを更新した。6 ガイドの日英の突き合わせで食い違いは無かった。確かめ方はコードと文書の読み比べで、動かした再現はしていない。足したテスト 1 行は未実行で、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/deliverable-authoring-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 変更
- `cli:docs/ja/specdojo/guides/deliverable-authoring-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/standards/test-document-scope-standard.md`: 変更
- `cli:tests/src/exec/run-records.test.ts`: 変更

## 3. 申し送り

- 直さなかった重い指摘 1: `plan-result-lifecycle-guide` の F004（移行の章の分割）。個票の完了条件のとおり判断待ちとして残した。分けるかどうかを人が判断する。
- 直さなかった重い指摘 2: `exec-outcome-guide` の F006（運用・検証の章が本文の 35%）。数えられたのは「検証結果の判定」の章で文書の主題そのものであり、削るには章を別の文書へ移す必要がある。この項目では章の移動をしないため直していない。判定を主題にする文書へこの指標を当てるかの見直しが要る。
- 根拠のコードの場所: review 不合格の `todo` が `waiting` になるのは `cli:src/exec/run/register-post-review.ts` の `registerPostReviewDisposition`。`waiting` の項目を流し直せるのは `cli:src/exec/register.ts` の `requireRunnableRegisterItem`。再開時の `target_coverage` の検査は `cli:src/exec/evidence.ts` の `validateResumedTargetCoverage` と `cli:src/exec/run/agent.ts` の `resumedTargetCoverageFailure`（`agent-pipeline.ts` と `schedule-task.ts` が呼ぶ）。プロダクトの変更がない edit と権限拒否の検査は `cli:src/exec/run/agent-pipeline.ts` の `editOutcomeFailure` で、`schedule-task.ts` と `in-place.ts` は呼ばない。`--records-only` だけのイベントの検査は `cli:src/exec/commands.ts` の `validate` の action と `cli:src/exec/event-records.ts`。post-review の run のディレクトリ名は `cli:src/shared/run-records.ts` の `SHORT_RUN_DIRECTORY` と `runDirectoryName`。再採番の部分適用は `cli:src/register/renumber.ts` の `renumberPjrItem`。
- 日英の突き合わせ: exec 設定・exec 運用・型の活用・register 運用・routine・全体概要の 6 ガイドに食い違いは無かった。比べた基準は導入済みの公開版 0.21.0 の package の文書で、`cli` の Git の操作が許可されなかったため tag の `v0.21.0` とは直接比べていない。
- 迷った点 1: `plan-result-lifecycle-guide` の日本語版と `sysd-critical-flows` は `status` が `ready` だが、完了条件が名指しで直すことを求めているため本文を直した。`status` は変えていない。確定済みの文書への変更として人の確認が要る。
- 迷った点 2: post-review で `waiting` になった項目の再開の手順は正本のガイドに専用の節が無く、実装から読める 2 つの道（`exec run --register &lt;PJR-ID&gt; --worktree --post-review` で流し直す、作業内容の表を合わせて `register close` する）を書いた。実際に流しては確かめていない。
- 迷った点 3: CF-U04 の当面の復旧方法は、PJR-Q11G の再現の記録と書き込みが途中まで適用されることから「作業ツリーを Git で再採番前へ戻してから再実行する」とした。部分適用を直すか制約として受け入れるかは ARC と PO の判断待ちのままである。
- 軽い指摘（minor）は対象外とした。ただし `plan-result-lifecycle-guide` の F001〜F003・F006・F007 は F005 の中身のため直した。`deliverable-authoring-guide` の F012（`*-authoring` の 2 件目以降の `--target` の扱い）は書き足していない。
- CHANGELOG に書く事項: なし。文書の訂正とテストの追加だけで、利用者から見える動きは変わらない。
- 5 文書の再採点は行っていない。executor は grade を起動できないため、人またはオーケストレーターが `grade run` を流す。
- 作業用の `tmp/pjr-53bv/`（`findings.cjs`・`diff.sh`）は削除のコマンドが許可されず残っている。commit の対象外だが、worktree の撤去までに消してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script が無い。cli には script があるが、cli では履歴蓄積ファイルを変えていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-53BV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-53BV` | `cli`      | `feature/review-1227` | `exec/prj-0001-PJR-53BV` | merged    | not applicable | `bc855ef957e30eecd0a27810abaf86dbc950d5b5` | 2026-12-26T15:53:24.033Z |
| `prj-0001:PJR-53BV` | `vscode`   | `develop`             | `exec/prj-0001-PJR-53BV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T15:53:24.033Z |

<!-- markdownlint-enable MD013 -->
