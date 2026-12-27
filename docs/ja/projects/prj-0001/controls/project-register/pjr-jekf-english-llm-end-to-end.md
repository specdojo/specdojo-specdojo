---
specdojo:
  id: prj-0001:pjr-jekf-english-llm-end-to-end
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
  registered_at: "2026-12-27T14:08:36Z"
  due_on: null
  derived_from:
    - PJR-D0KX
  commit_type: docs
  commit_scope: i18n
---

# PJR-JEKF 英語の環境で、実際の LLM を使って起票から close まで通す

## 1. 概要

英語版は初期化から記録の検証までしか自動で確かめていない。実際の LLM と英語の会話で一連の流れを通し、問題を洗い出す。

## 2. 入力

- 由来: indie が 2026-12-27 に共有した、ChatGPT による v0.22.0 のレビュー。オーケストレーターが指摘を実物で確かめ、indie が起票を承認した
- 今の英語版の検査は、初期化・設定・登録簿への登録・実行記録の検証まで。実際の LLM を使った通しは、レビューで未検証とされた
- 英語圏へ広げる前に 1 回通しておく（オーケストレーターの提案）
- 使う provider とモデルは決まっていない

## 3. 完了条件

- 公開版の `specdojo` を入れた使い捨てのリポジトリを、`output_locale` と `kata_locale` を `en` にして用意し、英語の会話で、導入・起票・`exec run`・review・close までを通してある。
- 起票した内容・個票・plan・result・commit の文・CLI の案内のうち、日本語が混ざった箇所と、英語で意味が通らない箇所を一覧にしてある。
- 英語の会話の利用者の側を誰が担うか、使った provider・モデル・版・日時を、対応結果に書いてある。
- 途中で止まった所と、人が手を入れた所を書いてある。
- 見つけた問題はこの項目で直さず、起票の案を対応結果に書く。
- agent を起動するため、オーケストレーターか利用者が行い、`exec run --register` では流さない。
- 認証の情報を記録に残さない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ |
| --- | ----------------------------------- | ---- | ---- | ---- |
| 1   | 使う環境と provider を決める        | DEV  | open | -    |
| 2   | 英語の会話で起票から close まで通す | DEV  | open | -    |
| 3   | 見つけた問題と起票の案をまとめる    | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
