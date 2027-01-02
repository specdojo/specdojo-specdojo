---
specdojo:
  id: prj-0001:pjr-r9c2-review-without-verdict-completes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T14:07:58Z"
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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
