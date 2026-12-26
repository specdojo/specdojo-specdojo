---
specdojo:
  id: prj-0001:pjr-cr0d-agent-planning-commands-allowed
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T15:25:33Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-E0ZP
---

# PJR-CR0D 計画の todo が使うコマンドを、agent の環境で通す

## 1. 概要

agent の環境でコマンドを拒む変更で、catalog と strategy の計画の todo が進められない（再現済み）。通すコマンドの判断を待つ。

## 2. 入力

- indie の承認（2026-12-27）: 計画の todo で agent が使う 5 つのコマンド（catalog plan prompt・catalog plan scaffold・catalog scaffold・schedule strategy generate・schedule build）を通す。commit の付いた形は拒む。ほかのコマンドへは広げない

## 3. 完了条件

- 始める前に、利用者（indie）が agent に通すコマンドを決めてある。
- `catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` を、`catalog-planning`・`strategy-planning` の todo を受けた agent が完了条件の手順どおりに流せるか、runner が生成する形に変えてある。通すときは、commit などの付いた形を拒む。
- plan の文に出る SpecDojo のコマンドが、すべて agent の環境で通ることをテストで固定してある。リファレンスの一覧も合う。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
