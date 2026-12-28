---
specdojo:
  id: prj-0001:pjr-604y-nfr-cbt-kata-recheck
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:53:01Z"
  due_on: null
  derived_from:
    - PJR-DYN7
  depends_on:
    - PJR-XVJM
  commit_type: fix
  commit_scope: kata
---

# PJR-604Y 非機能要件と契約テストの型 14 種の直しを、Fable で見直す

## 1. 概要

直しが意図どおりで、新しい食い違いが無いことを確かめ、indie が確定できる状態にする。

## 2. 入力

- 由来: PJR-5WRB・PJR-RS77（Fable のレビュー）と、その直しの PJR-DYN7・PJR-XVJM
- 目的: 直しが済んだ非機能要件の型 9 種と契約テストの型 5 種を、indie が確定できる状態にする
- 対象: `cli:docs/ja/specdojo/` の `nfr-*` と `cbt-*` の型と、対応する英語版
- 残っている食い違い: `nfr-performance` の rulebook の「位置づけ」の表が、`sac-*` を必須としている。`nfr-integrity`・`nfr-reliability` と同じく、`cbt-contracts`（必須）と `sac-*`（受入条件を設ける場合は必須）に分ける
- 入れる版: 0.23.0

## 3. 完了条件

- 上の残っている食い違いを直してある。
- PJR-5WRB の D2〜D4・F1〜F4 と、PJR-RS77 の「直すことの一覧」の 3 件が、意図どおりに直っていることを、今の本文で 1 件ずつ確かめてある。
- 直したことで新しい食い違い（rulebook と sample、型どうし、`nfr-index` と分冊、契約一覧と要件）が生まれていないことを確かめてある。
- 見つけた直し漏れと新しい食い違いは、数行で済むものは直し、選ぶことがあるものは選択肢とお勧めを対応結果に書いてある。言い回しは直さない。
- 型ごとに「確定してよい」「indie が決める」のどちらかを、理由とともに表にしてある。recipe の要否（PJR-SQNJ）と template の追加は後で行うため、この判定では待たない。
- 直した場合は英語版をそろえ、翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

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
