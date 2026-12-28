---
specdojo:
  id: prj-0001:pjr-9kay-exec-audit-minor-findings-0230
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T17:36:30Z"
  due_on: "2026-12-31"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/next-0230: docs/en/specdojo/references/command-reference-orchestra…"
  derived_from:
    - PJR-KCT1
---

# PJR-9KAY 0.23.0 の監査の低い指摘 4 件（列の状態・統合先の決め方・調べるだけの項目の案内・並列の列の待ち方）を直す

## 1. 概要

PJR-KCT1 の指摘 3・4・7・9。止まり方や表示の食い違いで、データの消失は無い

## 2. 入力

- 場所・再現の筋道・直し方の案は PJR-KCT1 の「指摘」の表の 3・4・7・9

## 3. 完了条件

- 指摘 3: 続ける設定の列では、走る段が残る間は `exec queue status` が走行中を示す
- 指摘 4: `git integrate --repo` の統合先の決め方が `exec run` と同じになる。`main`・`master`・`exec/`・同期用の枝を拒む守りは弱めない
- 指摘 7: 調べるだけの項目の指示が食い違わない。変更の検査は弱めない
- 指摘 9: 並列の列に schedule の段を混ぜたときの待ち方を、リファレンス（日英）に書いてある。翻訳元のハッシュを更新してある
- 3・4・7 の場合分けのテストがある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 4 件を直し、テストと説明を足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
