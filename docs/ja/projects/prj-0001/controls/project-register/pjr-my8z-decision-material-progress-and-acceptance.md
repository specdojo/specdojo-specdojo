---
specdojo:
  id: prj-0001:pjr-my8z-decision-material-progress-and-acceptance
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
  registered_at: "2026-12-25T15:27:42Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-NGHM
  commit_type: docs
  commit_scope: decision
---

# PJR-MY8Z 週次進捗報告と受入の未決 6 件の、判断の材料をそろえる

## 1. 概要

indie が朝に答えられるよう、選択肢とお勧めをまとめる。決定はしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した

## 3. 完了条件

- 対象: PJR-3W9E・PJR-68Y6・PJR-K0QZ（週次進捗報告）、PJR-CD9K（証跡の版の互換性）、PJR-MJC2・PJR-PV38（タスク完了と実行の受入）。
- 項目ごとに、いまの状態・決めないと困ること・選択肢（利点と欠点）・お勧めとその理由・決めた後に要る作業を表にしてある。根拠にした文書・コード・外部の資料の場所を示す。
- 決めるのは indie なので、決定として書かない。ほかの個票の状態・本文・期限も変えない。
- もう決める必要が無い、または先に試さないと決められないものは、そう書いて理由を示す。
- 冒頭に、indie が 5 分で答えられる形（項目・お勧め・はい／いいえで答えられる問い）の一覧を置く。
- コード・文書・設定・`CHANGELOG.md` は変えない。調べられなかったことは「未確認」と書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
