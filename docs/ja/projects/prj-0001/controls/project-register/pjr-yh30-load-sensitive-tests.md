---
specdojo:
  id: prj-0001:pjr-yh30-load-sensitive-tests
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
  registered_at: "2026-12-28T03:11:09Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-28T13:52:11.922Z"
  derived_from:
    - PJR-0RHH
    - PJR-453M
  commit_type: fix
  commit_scope: tests
---

# PJR-YH30 機械の負荷で揺れるテストを直す

## 1. 概要

変更と関係しないテストの失敗で run が止まり、流し直しに時間がかかるのを減らす。

## 2. 入力

- 2026-12-28 の親の検証で、変更と関係しないテストが、機械の負荷で続けて落ちた。単独ではどれも通る。そのたびに run が止まり、流し直しに 10〜20 分かかる
- 落ちたもの
  - 時間切れ（30 秒）: `register-branch-push`・`sync-lock-batch`・`sync-worktree-root` の統合テスト、`product-commit-hooks` の統合テスト
  - `agent-file-survey` の統合テスト: 存在しない引数を渡した `git blame` の出力が 1 回だけ違い、外のファイルを読んだと数えた
  - `register-plan-escape` の単体テスト: 同じ条件で 2 回作った plan の、共通規約のパスの表し方が違った
- 入れる版: 0.23.0

## 3. 完了条件

- 挙げたテストのそれぞれについて、負荷で落ちる理由を調べ、テストの側か製品の側かを分けてある。`register-plan-escape` のパスの違いが製品の問題なら、製品を直してある。
- `agent-file-survey` は、コマンドが起動できなかった・引数の誤りで終わった場合を、外のファイルを読んだと数えない。守りを弱めないことを、わざと抜け道を作って確かめてある。
- 時間切れの直しは、待ち時間を延ばすだけで済ませず、遅い理由を書いてある。延ばす場合は、値の根拠を書いてある。
- 負荷をかけた状態で、挙げたテストを 10 回ずつ流して通ることを確かめ、結果を対応結果に書いてある。
- 親の検証で落ちたテストだけを流し直す仕組みが要るかの案を、利点と欠点とともに対応結果に書いてある。実装はしない。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
