---
specdojo:
  id: prj-0001:pjr-p003-kata-finalize-by-orchestrator
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-12T15:07:16Z"
---

# PJR-P003 kata の残りの確定の段を、grade とオーケストレーターの判断で完了する

## 1. 背景

kata の 4 つの epic に残る完成版確定（finalize）を、grade の結果と今の rulebook・done_criteria に照らしたオーケストレーターの判断で完了し、ready に上げる。人の確定を前提とする Human Finalize 実行標準の例外として indie が承認した

## 2. 入力

- indie の判断（2026-12-13）: 案 C（grade ＋ オーケストレーターの判断）で、オーケストレーターが確定の段を完了・close する
- Human Finalize 実行標準は agent の実行を人の確定の代わりにしないと定める。今回はその例外で、範囲は kata-wave-1・kata-wave-3・project-kata・business-specs-kata-2 の確定の段に限る
- 確定は --by specdojo-orchestrator で記録し、どの grade の結果に基づいたかを result に残す。問題があれば ready に上げず todo を起票する。11 月から止まっている claim は解放してからやり直す。cli の変更は feature/kata へ入れる

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
