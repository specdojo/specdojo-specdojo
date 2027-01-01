---
specdojo:
  id: prj-0001:pjr-v8pv-worktree-build-dashboard-slow
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-31T16:40:13Z"
  due_on: "2027-01-05"
  completed_at: "2027-01-01T00:30:17Z"
  conclusion: 作業場所の用意から dashboard の生成を外し、用意の時間を 1 件約 4 分から約 33 秒に縮めた
  derived_from:
    - PJR-1HKX
---

# PJR-V8PV タスクの作業場所の用意が 1 件 4 分かかり、schedule の並列が効かない

## 1. 課題内容

schedule のタスクごとに作業場所で specdojo build を通しで流すため、dashboard build が 96〜170 秒かかり、用意は 1 件ずつ直列なので並列の数が効かない。評価の記録 1 件ごとに設定を読み直し、git check-ref-format を起動していた

## 2. 入力

- 2027-01-01 の full-docs の実行で測った: 用意の build 146〜217 秒、うち dashboard 96 秒以上。直した後の dashboard build は 107 秒から 30 秒

## 3. 影響範囲

| 観点         | 影響                                                                               |
| ------------ | ---------------------------------------------------------------------------------- |
| スコープ     | schedule・登録簿の項目の実行で、タスクの作業場所を用意する処理と、dashboard の生成 |
| スケジュール | 用意が 1 件約 4 分・直列だったため、並列の数を増やしても進みが変わらなかった       |
| コスト       | なし                                                                               |
| 品質         | 成果物の中身には影響しない                                                         |
| 関係者       | `exec run` を並列で流す利用者                                                      |

## 4. 対応方針

| 項目     | 内容                                                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 用意のたびに `specdojo build` を通しで流し、dashboard まで作っていた。dashboard は評価の記録 1 件ごとに git を起動していた                     |
| 対応策   | 作業場所では dashboard を作らない。ブランチ名の検査の結果を同じ処理の中で使い回す                                                              |
| 依存事項 | なし                                                                                                                                           |
| 完了条件 | 用意で dashboard を作らず、検証に要る生成物はそろう。project の無いリポジトリと、設定を読めない場合は今までの build を使う。全件のテストが通る |

## 5. 対応結果

cli の `5d13f604` で直し、`31d630e3` で `develop` へ取り込んだ（未送信）。

- 用意の build は、2027-01-01 の full-docs の実行で測って、146〜217 秒から 1 件あたり平均約 33 秒（product リポジトリの分を含む）になった。
- dashboard の生成は 107 秒から 30 秒になった。
- 直した版で下書きと手直しを 50 件以上流し、作業場所の生成物が足りないための検証の失敗は無かった。
- 全件のテスト 12,162 件が通った（skip 5 件）。project の無いリポジトリ、置き場の一部が無い project、読めない設定のテストを足した。
- 最初の版は、project の無い product リポジトリで用意に失敗し、14 件の着手が取り消された。成果は失われていない。同じ場合をテストに足した。

CHANGELOG に書く事項: タスクの作業場所の用意から dashboard の生成を外し、並列の実行の待ち時間を短くした。dashboard の生成も速くした。利用者の作業は要らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-1hkx-full-docs|PJR-1HKX]]: 遅さを見つけた作業
- 仕様: [[specdojo:exec-worktree-guide]] の作業場所を用意する手順
