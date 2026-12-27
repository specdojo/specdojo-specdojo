---
specdojo:
  id: prj-0001:pjr-y2x5-audit-0220-messages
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
  registered_at: "2026-12-27T06:40:40Z"
  due_on: "2026-12-30"
  block_reason: "executor reported incomplete: 監査の結果を個票の対応結果に書いた。公開を止める指摘は無く、公開の前に直す指摘が 2 件（A-1・A-2、一時のリポジトリで再現済み）、後でよい指摘が 6 件、変更履歴の指摘が 7 件。完了条件の `git diff 44c67173..HEAD` は、executor の環境で cli の worktree を指す Git が許可されず…"
---

# PJR-Y2X5 0.22.0 の公開の前に、commit の題名と表示と送信範囲の変更を監査する

## 1. 概要

0.22.0 の公開の前に、commit の題名・表示・送信範囲・skill の変更を、書いた agent と別の agent が読み、公開を止める問題が無いかを確かめる。

## 2. 入力

- PJR-D0KX の完了条件の 1 つ。統合と取り込みは PJR-N12P

## 3. 完了条件

- 対象は、cli の `develop` にある 2026-12-27 の変更（PJR-EN3C・PJR-VDET・PJR-9212・PJR-VKB5・PJR-TWKF・PJR-797D・PJR-CRMQ・PJR-5VSS・PJR-68P7）。`git diff 44c67173..HEAD` を読む。個票と result の説明でなく、コードと実際の動きを根拠にする。
- PJR-TWKF・PJR-5VSS・PJR-68P7・PJR-VDET を重点に調べる（統合と取り込みは PJR-N12P が受け持つ）。(1) executor が書く題名と本文が、`Refs:`・`Integrated-Exec-Commit:` などの行の偽装や、commit の書式の破壊、履歴から渡す題名を通じた指示の混入に使える場合。(2) 言語と用語の判定、`(run N)`・`fixup` の組み合わせで、誤った題名になる・run が止まる場合。(3) `register log` が項目や commit を落とす・取り違える場合。(4) `push-range` と許可の設定で、確認なしに送信できる場合。(5) 新しい skill と指示文が、今の動きや設定リファレンスと食い違う点。(6) 0.21.0 の設定のまま使ったときの動き。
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
