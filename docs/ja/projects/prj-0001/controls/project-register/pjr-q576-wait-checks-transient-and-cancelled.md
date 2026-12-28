---
specdojo:
  id: prj-0001:pjr-q576-wait-checks-transient-and-cancelled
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
  registered_at: "2026-12-28T17:36:22Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-KCT1
---

# PJR-Q576 CI の検査を待つコマンドが、1 回の通信の失敗や取り消された古い実行で失敗しないようにする

## 1. 概要

PJR-KCT1 の指摘 1・2。wait-checks と guarded-push --wait-checks が、gh の 1 回の失敗で終わり、同じ commit の cancelled を失敗に数える

## 2. 入力

- 対象は `cli:src/git/github-checks.ts` の `gh`・待機のループ・`PASSED` と、`actions/runs?head_sha=` の取得
- 再現の筋道と直し方の案は PJR-KCT1 の指摘 1・2
- GitHub の実行機が割り当てられずに失敗した例もある（2026-12-28、"The job was not acquired by Runner"）。これは本物の失敗として扱い、今のまま止める

## 3. 完了条件

- 要求の一時的な失敗は、連続の回数の上限まで続けて待つ。認証・`gh` が無い・引数の誤りは、今までどおりすぐ止まる
- 同じ workflow の新しい実行が通っているときは、古い `cancelled` を失敗に数えない。新しい実行が無い `cancelled` は、失敗のままにする
- ほかのブランチで起きた同じ commit の実行の扱いを決め、理由とともに書いてある。失敗を見落とす側に倒さない
- 上の場合分けのテストがある。実際の GitHub へは問い合わせない
- `gh` の認証は起動する側の環境で行い、`.env` は読まないことを、リファレンス（日英）に書き、翻訳元のハッシュを更新してある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 待機と判定を直し、テストを書く | DEV  | open | -    |
| 2   | リファレンスを日英で直す       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
