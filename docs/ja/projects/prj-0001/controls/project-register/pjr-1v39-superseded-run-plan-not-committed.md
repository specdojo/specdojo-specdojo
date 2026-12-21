---
specdojo:
  id: prj-0001:pjr-1v39-superseded-run-plan-not-committed
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T21:05:29Z"
  due_on: "2026-12-26"
---

# PJR-1V39 作り直した run の plan が commit されず、push の前の検査で止まる

## 1. 課題内容

親が途中で止まった run を作り直すと、置き換えた run の result だけが commit され、plan が無いため検査が失敗する

## 2. 入力

- 2026-12-21 の project の develop の push が、PJR-33R7 と PJR-C4KY の置き換えた run の plan が無いために 2 回止まった。手元の plan を commit して解消した（3f4434403）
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
