---
specdojo:
  id: prj-0001:pjr-r9c2-review-without-verdict-completes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T14:07:58Z"
  completed_at: "2027-01-02T01:20:14Z"
  conclusion: 判定の無い、または知らない値のレビューを、完了にせず中断にするようにした
  derived_from:
    - PJR-BDBK
---

# PJR-R9C2 判定の行が無いレビューのタスクが、止まらずに完了になる

## 1. 課題内容

schedule のレビューのタスクで、result に verdict が無いか読めない値だと、runner は止めずに完了を記録する。登録項目の事後レビューと Job のレビューは止まる

## 2. 入力

- コードで確かめた（2027-01-01）: cli:src/exec/review-completion.ts の reviewCompletionBlockReason は、verdict が undefined のとき何も返さない。reviewResultVerdict は、行が無い・知らない値のとき undefined を返す
- 止まる側の例: cli:src/exec/run/register-post-review.ts と cli:src/exec/run/job.ts の「review result has no verdict」
- 止めるかどうかは PJR-BDBK の J-05（U-02）で indie に確かめる。お勧めは止める

## 3. 影響範囲

| 観点         | 影響                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| スコープ     | schedule のレビューのタスク。登録項目の事後レビューと Job のレビューは、すでに止まるので変わらない |
| スケジュール | 0.24.0 に入れる                                                                                    |
| コスト       | 変わらない                                                                                         |
| 品質         | 判断の無いレビューが完了と記録され、確かめていない成果物が先へ進む                                 |
| 関係者       | `DEV`、`QA`                                                                                        |

## 4. 対応方針

| 項目     | 内容                                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------- |
| 原因     | `reviewCompletionBlockReason` が、verdict を読めない場合（`undefined`）に何も返さない                           |
| 対応策   | 止める（PJR-M6XM の D-05 の `U-02`）。verdict が無い・知らない値のとき、review を中断にし、理由と次の操作を残す |
| 依存事項 | 業務の文書は PJR-70QY が直すので、ここでは変えない                                                              |
| 完了条件 | 下の 5 点                                                                                                       |

- schedule のレビューのタスクで、result に verdict が無いときと、知らない値のときに、完了を記録せず中断にする。理由に、読めなかった値（無い場合は無いこと）と次の操作がある。2 つともテストで確かめている。
- 有効な verdict の扱い（完了・保留・未充足）は変わっていない。
- レビューでないタスクと、人のタスクの完了は変わっていない。
- 登録項目の事後レビューと Job のレビューの動きは変わっていない。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 5. 対応結果

schedule のレビューのタスクで verdict を読めないときは、完了を記録せず blocked にするようにした。

- 判定: `cli:src/exec/review-completion.ts` が、verdict の行が無い・値が空なら `review result has no verdict`、6 値でなければ `review result has an unknown verdict: <値>` を理由にし、`need=` に次の操作（着手を解放し、有効な値を書くよう review を実行し直す）を付ける。worktree と in-place のどちらの実行でも止まる。後ろに人の確定のタスクがあっても止める。
- in-place の実行（`cli:src/exec/run/in-place.ts`）: 雛形の `_TODO_` が残る場合も、この理由を「result が未記入」の理由で上書きしない。
- 変えていないもの: 有効な verdict の扱い、`mode` が `review` でないタスク、`exec complete` による人の完了、登録項目の事後レビューと Job のレビュー（別の実装で、触れていない）。
- schedule に無いレビュー（`exec run --plan` に渡した plan など）は、課題の範囲外なので今までどおり完了にする。
- テスト: `cli:tests/src/exec/review-completion.test.ts` で理由の文と対象外の場合を、`cli:tests/src/exec/run/review-subject-recheck.test.ts` で、無い場合と知らない値の場合に完了を記録せず block を記帳することを確かめる。実行は親の検証に任せた。
- 文書: `cli:CHANGELOG.md` の未公開の節に 1 行、レビューガイド（日本語・英語）に止まる条件を足した。業務の文書は変えていない。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。止める処理・読めなかった値の表示・schedule の外での扱いを 1 つずつ外すと、対応するテストが落ちた。
- 隔離しない実行で、理由を上書きしない処理を外してもテストは落ちなかった。この経路のテストは PJR-TQSN の完了条件に足した。
- 変更は cli の `feature/business-flow-decisions` にある。全テストは `develop` へ取り込む前に流す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-m6xm-business-flow-decisions-2]]: 止めることを決めた D-05 の `U-02`
- [[specdojo:review-guide|レビューガイド]]: 止まる条件の説明
