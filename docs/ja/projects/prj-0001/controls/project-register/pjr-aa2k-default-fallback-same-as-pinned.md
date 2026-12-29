---
specdojo:
  id: prj-0001:pjr-aa2k-default-fallback-same-as-pinned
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
  registered_at: "2026-12-29T17:30:00Z"
  block_reason: "parent validation failed: cli:test-integration"
---

# PJR-AA2K 代わりの実行役の既定値が、いま使う実行役と同じだと、再開が始まらない

## 1. 概要

exec run の再開で、設定の代わりの実行役（fallback_executor_by）が記録された実行役と同じとき、エラーで止まる。既定値が同じだけのときは、代わりなしで進める。

## 2. 入力

- 2026-12-30 に prj-0003 の PJR-5J9K で起きた。最初は `--executor-by opus-executor --fallback-executor-by sol-executor` で流し、`--resume --resume-from executor` で再開すると「Fallback executor must differ from the pinned agent」で止まった。再開は代わりの指定を引き継がず、設定の既定値 opus-executor を使ったためである。
- 止まる前に `--resume-note` の文が plan へ書き足されていた。直して再開すると、同じ文が 2 度入る。
- 該当の判定は `cli:src/exec/run/shared.ts` の `resolvePinnedRateLimitRunOptions` にある。

## 3. 完了条件

- 代わりの実行役・報告役が設定の既定値から来ていて、いま使う agent と同じときは、エラーにせず、代わりなしとして進める。そのことが 1 行で分かる。
- `--fallback-executor-by`・`--fallback-reporter-by` で明示した名前が同じときは、今までどおりエラーにする。
- この種の指定の誤りで再開が止まるときは、`--resume-note` の文を plan へ書き足す前に止まる。難しければ、同じ文を 2 度足さない。
- 上の 3 点のテストがある。関係するガイドかコマンドの説明が今の動きと違えば直す。英語版がある文書は両方を直す。
- 変更履歴は書かず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ |
| --- | ---------------- | ---- | ---- | ---- |
| 1   | 直してテストする | DEV  | open | -    |
| 2   | 差分を確かめる   | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
