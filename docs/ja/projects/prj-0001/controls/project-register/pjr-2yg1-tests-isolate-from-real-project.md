---
specdojo:
  id: prj-0001:pjr-2yg1-tests-isolate-from-real-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T16:45:14Z"
  due_on: "2026-12-31"
  block_reason: "executor reported incomplete: 共通環境のカーソル変数と Git 設定を隔離したが、警告を出したテストの特定と実領域へのアクセスを拒む検査が未完了。"
  derived_from:
    - PJR-YH30
    - PJR-2R1E
---

# PJR-2YG1 統合テストが、実行した人の本物のプロジェクトの .git に触れないようにする

## 1. 概要

PJR-YH30 の実行中に、本物の .git/specdojo/register-changes/prj-0001.json を更新しようとした警告が 2 回出た。どのテストが触れるかを調べ、使い捨ての場所だけを使うようにする

## 2. 入力

- PJR-YH30 の「残ること」と、PJR-2R1E の「残課題」（テストが利用者のグローバルの Git の設定を読む）
- この環境は `GIT_CONFIG_GLOBAL` が本物の設定を指す。試しでは必ず一時のファイルへ向ける

## 3. 完了条件

- 本物のプロジェクトの `.git/specdojo/` に触れるテストと、触れる理由が分かっている
- テストの共通の準備で、使い捨ての場所と一時のグローバルの設定だけを使うようにしてある。環境変数（`SPECDOJO_PROJECT` などの引き継ぎ）も確かめてある
- 触れようとしたら落ちることを確かめる検査がある
- 製品の不具合が原因なら、製品を直してある
- 対応結果に「CHANGELOG に書く事項」がある（無ければ「なし」）。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 触れているテストと理由を調べる | QA   | open | -    |
| 2   | 隔離を直し、検査を足す         | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
