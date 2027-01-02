---
specdojo:
  id: prj-0001:pjr-s8j3-agent-screens-and-terms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: PM
  registered_at: "2027-01-02T02:31:02Z"
  derived_from:
    - PJR-7T8H
---

# PJR-S8J3 CLI ごとの画面の見分けと、1 行の知らせを入れてよい条件を確かめる

## 1. 概要

Copilot と Antigravity の画面を録って待ち受け・処理中・承認の確認を見分けられるかを調べ、codex の新しい版で今の型が当たるかと、利用条件を確かめる

## 2. 入力

- 今の型: cli:src/orchestrator/attach-idle.ts と tests/fixtures/orchestrator-attach/
- 入っている版（2027-01-02）: Copilot CLI 1.0.129、agy 1.6.7、codex 0.180.0
- agy は 2027-01-04 02:26 UTC まで利用上限で使えない
- 実機の CLI を動かすため、オーケストレーターが行う

## 3. 完了条件

- Copilot CLI と Antigravity CLI の、待ち受け・処理中・承認の確認の画面の録りと、確実に見分けられるかの判断が対応結果にある。録れなかった画面は、そう書いてある。
- codex 0.180.0 の待ち受けと処理中の画面に、今の型が当たるかを確かめてある。
- Antigravity・Copilot の利用条件の下で、公式 CLI を端末で包んで 1 行を入れる使い方が認められるかを、公式の文書の箇所と調べた日を添えて書いてある。はっきりしない点は、そう書いてある。
- 録りに、認証情報・個人の情報・公開しない内容が入っていない。

## 4. 作業内容

| No  | 作業                          | 担当 | 状態 | メモ           |
| --- | ----------------------------- | ---- | ---- | -------------- |
| 1   | Copilot と codex の画面を録る | PM   | open | -              |
| 2   | 利用条件を調べる              | PM   | open | -              |
| 3   | Antigravity の画面を録る      | PM   | open | 上限の解除の後 |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
