---
specdojo:
  id: prj-0001:xer-pjr-tqsn-20270102t023449z-9b09b5cb
  type: exec-result
  task_id: PJR-TQSN
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TQSN/20270102T023449Z-9b09b5cb/plan.md
  started_at: "2027-01-02T02:37:50.908Z"
  completed_at: "2027-01-02T02:48:57.735Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- 隔離しない実行で止まる理由が重なったとき、後で調べた理由で上書きせず、隔離した実行と同じ順で最初の理由を残すように直した。
- 理由が重なる組み合わせのテストを両方の実行に足し、CHANGELOG と業務ルールの文書を更新した。
- 親 runner の `test-integration` は失敗した。関連テストを選んで実行し、91 ファイル中 1 ファイル、1242 件中 1 件が失敗した。失敗したのは `tests/src/exec/kata-review-stage.integration.test.ts` の「records changed-during-review when a subject changes while the review runs」である。
- 親 runner の `typecheck`、`test-unit`（関連テストのみ）、`lint:ts`（エラー 0、警告 68 件）、`validate:schema` は通った。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 未公開の節に、この修正を 1 行追加した。
- `cli:docs/ja/product/010-business-specs/030-business-model/br-execution-result-judgment.md`: メモから、実装が本書の順と異なるという古い記述を外した。規則と `status` は変えていない。
- `cli:src/exec/run/in-place.ts`: review の保留（評価の失敗・verdict）、review 中の対象の変更、result の未記入の順に調べ、止まった後は次を調べないようにした。verdict を読めないときだけの特別な扱いは、この順に含まれるため外した。blocked になる条件は変わらない。
- `cli:tests/src/exec/run/review-subject-recheck.test.ts`: 隔離した実行にも、同じ組み合わせの表を使うテストを追加した。
- `cli:tests/src/exec/run/inplace-stop-reason.test.ts`: 隔離しない実行について、共通の組み合わせの表で残る停止理由を確かめるテストを追加した。
- `cli:tests/src/exec/run/review-stop-reason-cases.ts`: 止まる理由が重なる組み合わせの表を追加した。隔離しない実行と隔離した実行のテストが同じ表を使う。

## 3. 申し送り

- `test-integration` の失敗は未解消である。`tests/src/exec/kata-review-stage.integration.test.ts` の 505 行目は、出力に integration checkout の rulebook のパスが含まれることを期待している。実際の出力では run が `review verdict is grade-stale` で blocked になり、そのパスが含まれていない。停止理由の順を変えた影響かどうかを確かめ、実装かテストの期待値を直す必要がある。
- 足したテスト（`cli:tests/src/exec/run/inplace-stop-reason.test.ts` と `review-subject-recheck.test.ts` の追加分）と型の検査は、親の検証と重なるため executor では流していない。親の `cli:test-unit` と `cli:typecheck` の結果で確かめる。
- `ready` の文書 `br-execution-result-judgment` のメモから、実装が本書の順と異なるという古い記述だけを外した。規則と `status` は変えていない。差分の確認を求める。
- review の保留で止まったときは対象の変更を調べないため、対象も変わっていた場合でも verdict は `changed-during-review` へ置き換わらない。隔離した実行と同じ動きである。

## 4. 進め方

隔離した実行の停止理由の順（PJR-M6XM の D-05 の U-03 の決定）に `in-place.ts` をそろえ、両方の実行が同じ組み合わせの表でテストする形にした。
