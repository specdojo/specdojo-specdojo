---
specdojo:
  id: prj-0001:pjr-93c8-grade-criteria-duplicate-id
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T21:54:07Z"
  due_on: "2026-12-26"
---

# PJR-93C8 文書の場所が変わった後に採点すると、判定条件の ID が重なって作業ツリーを作れなくなる

## 1. 課題内容

前の場所の判定条件のファイルが残り、同じ ID が 2 件になる。表示ページの組み立てが失敗し、その後の run と採点が始められない

## 2. 入力

- 2026-12-22 の採点（run-id deliv-r2-1222）で、リポジトリを分ける前の記録と 16 文書以上で重なった。記録の commit を戻して復旧した（822c46d5d）。直るまで製品の文書 30 件の採点を保留している
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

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
