---
specdojo:
  id: prj-0001:pjr-m35w-redact-after-control-codes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T01:33:25Z"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-A13V
---

# PJR-M35W 実行の記録の伏せ字を、端末の制御コードを除いてから行う

## 1. 概要

証跡の要約とログで、伏せ字の前に端末の制御コードを除くようにそろえる。0.23.1 に入れる安全の直し

## 2. 入力

- PJR-A13V で足した抜粋（`cli:src/exec/validation-evidence.ts`）は、制御コードを除いてから伏せ字にしている。既存の `summary` とログは、その順になっていない
- 伏せ字の処理は `cli:src/shared/record-paths.ts` と `cli:src/exec/evidence.ts` にある
- 統合先は `cli` の `hotfix/0.23.1`

## 3. 完了条件

- 証跡の要約・最終メッセージ・差分の要約と、`executor.log`・reporter のログ・親の検証のログ・`integrate.log` のどれも、端末の制御コードの有無にかかわらず、対象の値が伏せ字になる
- 伏せ字の入口を 1 つにそろえ、呼び出し元ごとに順番が違わない
- 途中で切れた秘密鍵のブロックも伏せ字になる
- 伏せ字の対象でない文は変わらない。ログに制御コードを残すか除くかを決め、理由を報告に書いてある
- 上を自動テストで確かめてある。テストには実在の形の本物の値を使わない
- CHANGELOG は変えず、載せる文案を申し送りに書いてある。文案と個票には、回避の具体的な手順を書かない
- 全体の検査は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 伏せ字の入口をそろえて直す | DEV  | open | -    |
| 2   | 自動テストを足す           | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
