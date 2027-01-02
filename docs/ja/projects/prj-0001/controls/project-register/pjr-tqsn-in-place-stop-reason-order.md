---
specdojo:
  id: prj-0001:pjr-tqsn-in-place-stop-reason-order
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2027-01-02T01:17:33Z"
  completed_at: "2027-01-02T03:10:17Z"
  conclusion: 隔離しない実行でも、止まる理由が重なったら決めた順の最初の理由を残すようにした
  derived_from:
    - PJR-70QY
---

# PJR-TQSN 隔離しない実行で、止まる理由が重なったときの順が、決めた順と違う

## 1. 課題内容

隔離しない schedule の実行は、止まる理由が重なると後で調べた理由で上書きする。隔離した実行の順にそろえると決めた（PJR-M6XM の D-05 の U-03）ため、実装を直す

## 2. 入力

- cli:src/exec/run/in-place.ts

## 3. 影響範囲

| 観点         | 影響                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| スコープ     | 隔離しない実行の review で、止まる理由が重なったときに残る理由だけが変わる |
| スケジュール | なし                                                                       |
| コスト       | なし                                                                       |
| 品質         | 先に直すべき理由が記録に残る。blocked とする条件は変わらない               |
| 関係者       | 停止の理由から次の手を選ぶ PM と task owner                                |

## 4. 対応方針

| 項目     | 内容                                                                                     |
| -------- | ---------------------------------------------------------------------------------------- |
| 原因     | 隔離しない実行は、理由を調べるたびに前の理由へ上書きする                                 |
| 対応策   | 隔離した実行の順（PJR-M6XM の D-05 の `U-03`、`br-execution-result-judgment`）にそろえる |
| 依存事項 | -                                                                                        |
| 完了条件 | 下の 3 点                                                                                |

- 隔離しない実行で、止まる理由が 2 つ以上重なったとき、残る理由が隔離した実行と同じ順で選ばれる。組み合わせをテストで確かめている。
- verdict が無い・知らない値のレビューが、隔離しない実行でも中断になり、理由に読めなかった値と次の操作が残る。result が未記入のときも上書きされない。テストで確かめている（PJR-R9C2 で、この経路のテストが無いと分かったため）。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 5. 対応結果

- 解決内容: `cli:src/exec/run/in-place.ts` を、review の保留、review 中の対象の変更、result の未記入の順に調べ、止まった後は次を調べない形に直した。verdict を読めないときだけの特別な扱いは、この順に含まれるため外した。
- 隔離した実行と同じになる点: review の保留で止まったときは対象の変更を調べない。そのため、対象も変わっていた場合でも、verdict は `changed-during-review` へ置き換わらない。
- テスト: 保留の 6 通り（grade の失敗、`grade-stale`、`incomplete`、verdict なし、知らない値、`_TODO_` のまま）に、対象の変更と frontmatter の改変を重ねた表を `cli:tests/src/exec/run/review-stop-reason-cases.ts` に置いた。隔離しない実行（`inplace-stop-reason.test.ts`）と隔離した実行（`review-subject-recheck.test.ts`）が同じ表を使う。
- 対象の変更だけが当たる場合: 理由が `changed-during-review` になることを、同じ表に足した。隔離しない実行では、この組み合わせのテストが無かった。
- 型の整備の review: 隔離しない実行で型が review 中に変わると、型の grade も古くなるため、`changed-during-review` ではなく `grade-stale` の理由が残る。決めた順のとおりなので実装は変えず、`kata-review-stage.integration.test.ts` の期待とテスト名を直した。
- 隔離した実行との違い（コードで確認）: 調べる順は同じだが、型の grade の鮮度は task worktree の内容で調べる。task worktree の型が変わった場合は、同じく `grade-stale` になる。統合先の型だけが変わった場合は、task worktree の grade が最新のままなので `changed-during-review` になる。上の結合テストと同じ場面（統合先の型の変更）では、理由が異なる。
- 残る食い違い: `br-review-verdict` は、対象の変更（`R-01`）を `grade-stale`（`R-03`）より先に置き、`E-03` で「対象の変更は常に `R-01`」とする。`review-guide` も、対象が変われば verdict を `changed-during-review` に書き換えると説明する。どちらも、型の整備の review の上の結果と合わない。この項目では直していない。次の手は、決定（`U-03`）に合わせて 2 つの文書を直すかを PO が決めること。
- 文書: `cli:CHANGELOG.md` の未公開の節に 1 行足した。`br-execution-result-judgment` のメモから、実装が本書の順と異なるという記述を外した。`status` は変えていない。
- 確認結果: executor は整形の検査だけを行った。足したテスト、型の検査、全テストは、executor では流さず親の検証で確かめる。
- 再発防止策: 2 つの実行が同じ表のテストを使うため、片方だけ順が変わると失敗する。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。直しを 2 か所とも 1 つずつ外すと、足したテストが 12 件・15 件落ちた。統合先で対象のテスト 61 件が通った。
- 型の整備の review のテストは、決めた順に合わせて期待を直した。実装は変えていない。
- 残ること: `br-review-verdict` と `review-guide` が、対象の変更を先に置く説明のまま。どちらに合わせるかを indie に聞く。全テストは develop へ取り込む前に流す。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-m6xm-business-flow-decisions-2|PJR-M6XM]]、[[br-execution-result-judgment|ビジネスルール（実行結果判定）]]
- 関連: [[prj-0001:pjr-r9c2-review-without-verdict-completes|PJR-R9C2]]
