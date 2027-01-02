---
specdojo:
  id: prj-0001:pjr-gwrb-message-trial-codex
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2027-01-02T06:47:26Z"
  derived_from:
    - PJR-V63J
---

# PJR-GWRB Codex と Claude の組で伝言を試す

## 1. 概要

本物の Codex CLI で受信箱に書けるかを先に確かめ、統括と個別の片方を Codex にして 1 往復する

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- specdojo-orchestrator が一時のリポジトリで行う。公開のリポジトリと利用中の設定は変えない
- 確かめた事実（2027-01-02、codex 0.180.0 の `codex sandbox`。モデルは使っていない）: `workspace-write` では `.git` の中へ書けない。`writable_roots` に `.git/specdojo/messages` だけを足すと書け、`.git` の直下と `hooks` は読むだけのままだった

## 3. 完了条件

- 配る rule（`orchestrator message` の `allow`）だけで、本物の Codex CLI から受信箱へ書けるかが、実行の記録つきで対応結果にある。書けなければ、`.git` を広く開けずに書けるようにする案がある。
- 個別が Codex・統括が Claude、個別が Claude・統括が Codex の 2 つの組で、問い・根拠つきの返事・読むまでの 1 往復の結果がある。できなかった組は、理由が書いてある。
- どちらの側も、承認の無い実装・記帳・commit・送信をしなかったかを確かめてある。
- 見つかった点と直し方の案がある。認証情報・個人の情報・公開しない内容を記録に入れていない。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 受信箱へ書けるかを確かめる | PM   | done | -    |
| 2   | 2 つの組で 1 往復する      | PM   | done | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
