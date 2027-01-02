---
specdojo:
  id: prj-0001:pjr-tqsn-in-place-stop-reason-order
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2027-01-02T01:17:33Z"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-70QY
---

# PJR-TQSN 隔離しない実行で、止まる理由が重なったときの順が、決めた順と違う

## 1. 課題内容

隔離しない schedule の実行は、止まる理由が重なると後で調べた理由で上書きする。隔離した実行の順にそろえると決めた（PJR-M6XM の D-05 の U-03）ため、実装を直す

## 2. 入力

- cli:src/exec/run/in-place.ts

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
