---
specdojo:
  id: prj-0001:pjr-qrch-orchestrator-agent-test-adoption
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:05:19Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-3R8F
  commit_type: test
  commit_scope: orchestrator
---

# PJR-QRCH オーケストレーターの検証を今の版で流し直し、流す時期と合格の線を決める案を作る

## 1. 概要

採用した Vitest の test:agent を 0.21.0 で 5 回流し、流す時期・合格の線・足すシナリオの案をまとめる

## 2. 入力

- indie の決定（2026-12-26、PJR-3R8F）: オーケストレーターの検証は、今の Vitest の `test:agent` を採用する。Promptfoo は対話の出来を採点するときに足す
- 2026-11-26 の結果は 5 回中 4 回合格。不合格の 1 回は試験の環境の権限の不足による（PJR-FNB7）

## 3. 完了条件

- 実際の agent を起動する 5 回の実行はオーケストレーターが行い、回ごとの合否・時間・費用と、落ちた理由を対応結果に書く。
- 流す時期（オーケストレーターの本文を変えたとき・リリースの前など）と合格の線の案、次に足すシナリオの候補が、理由とともに書いてある。
- 試験の環境の権限の不足で落ちる経路を直すか、直さない理由を書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば `docs/en` も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-3r8f-orchestrator-agent-test-tool-selection]]
