---
specdojo:
  id: prj-0001:pjr-n12p-audit-0220-changes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2026-12-27T06:29:00Z"
  due_on: "2026-12-30"
  block_reason: "executor reported incomplete: 0.22.0 の監査で、公開を止める問題は見つからなかった。公開の前に直す指摘が 2 件（F1: 本文の統合済みの行の偽装で未統合の branch が消える、F2: pre-merge-commit hook が統合前の作業ツリーを見る）、後でよい指摘が 4 件、変更履歴の直しが 3 件ある。cli で Git を実行できず、完了条件の差…"
---

# PJR-N12P 0.22.0 の公開の前に、12/27 のコードの変更を監査する

## 1. 概要

0.22.0 の公開の前に、まだ監査していない 2026-12-27 のコードの変更を、書いた agent と別の agent が読み、公開を止める問題が無いかを確かめる。

## 2. 入力

- PJR-D0KX の完了条件の 1 つ。それより前の変更は PJR-CMAN で監査済み

## 3. 完了条件

- 対象は、cli の `develop` にある 2026-12-27 の変更（PJR-EN3C・PJR-VDET・PJR-9212・PJR-VKB5・PJR-TWKF・PJR-797D・PJR-CRMQ・PJR-5VSS・PJR-68P7）。`git diff 44c67173..HEAD` を読む。個票と result の説明でなく、コードと実際の動きを根拠にする。
- 次を重点に調べる。(1) 1 件の commit での統合（`src/exec/worktree-ops-merge.ts`）で、変更が失われる・統合先を壊す・途中で落ちた後に再開できない場合。並行する統合、hook の拒否、記帳の競合、統合先が進んだ場合を含む。(2) 統合済みの判定（`Integrated-Exec-Commit:`）の誤りで、未統合の worktree や branch を消す場合。commit の本文に同じ行を agent が書けるかを含む。(3) 取り込みの見送りで、古い個票で実行する場合。(4) executor が書く題名と本文が、`Refs:` などの行の偽装や、commit の書式の破壊に使える場合。(5) `push-range` と許可の設定で、確認なしに送信できる場合。(6) 0.21.0 で始めた run を 0.22.0 で再開する場合。
- 指摘ごとに、重さ（公開を止める・公開の前に直す・後でよい）、場所、起きる条件、再現の手順か根拠、直し方の案を書く。再現は一時のリポジトリだけで行い、できなかったものは「読んだだけ」と書く。指摘が無い観点も、何を見たかを書く。
- 変更履歴の `[Unreleased]` の節を、0.21.0 から上げる利用者の目で読み、実際の動きと合わない説明・抜けている移行の注意・読む順の悪さを挙げる。
- コードと文書は直さない。結果は対応結果に書く。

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
