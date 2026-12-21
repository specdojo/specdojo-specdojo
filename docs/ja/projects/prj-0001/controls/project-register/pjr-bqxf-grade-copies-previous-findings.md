---
specdojo:
  id: prj-0001:pjr-bqxf-grade-copies-previous-findings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T12:16:17Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-R2SE
---

# PJR-BQXF 再採点で、前回の指摘が確かめられないまま写される

## 1. 課題内容

grade の再採点で、採点者が plan の「前回の指摘」を本文と照らさずに一字一句写し、直した指摘や本文に無い話の指摘が残り続ける。点と verdict が仕上がりを表さなくなる

## 2. 入力

- 観測（2026-12-21、run-id `kinuya-samples-grade-r4-1221`、`luna-review-executor`）: `kinuya-accounting-bac-sample` は指摘 16 件すべて、`kinuya-accounting-cdfd-overview-sample` は 20 件のうち 19 件が、前回の文と一字一句同じだった。bac の指摘は「販売プロセスとの接続」を求めるが、この文書に「販売プロセス」の語は無い（2 回目の採点 `kinuya-samples-grade-r2-1221` で初めて付いた）
- 比較（同じ日、run-id `kinuya-expert-r4c-1221`、`sol-review-executor`）: 同じ bac と `kinuya-accounting-cdfd-bridge-sample` で写しは 0 件。bridge は luna が 2 回目に指摘 0 件・100 点としたが、sol は本文と照らして正しい major を 2 件出した
- 仕組み: `cli:src/grade/plan.ts` が前回の指摘を渡し、未解消なら message を一字一句変えずに含めるよう指示する（PJR-X40M の設計）。解消を確かめた根拠を求めておらず、写しを機械で見分ける段も無い。採点者が写したというのは文の一致からの推測
- luna は同じ日に、bridge で出力の形の崩れを 3 回続けた（1 回の流し直しと、その中の再試行を含む）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
