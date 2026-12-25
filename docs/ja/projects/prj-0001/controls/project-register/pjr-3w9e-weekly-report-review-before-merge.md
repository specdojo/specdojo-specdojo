---
specdojo:
  id: prj-0001:pjr-3w9e-weekly-report-review-before-merge
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: medium
  owner: PO
  registered_at: "2026-12-24T23:19:51Z"
  completed_at: "2026-12-25T22:10:21Z"
  conclusion: 案 A。`job-weekly-report` に統合前の review を宣言し、書く agent と報告の担当も指名する。
  derived_from:
    - PJR-MFS4
---

# PJR-3W9E 週次進捗報告の統合前の確認の要否を決める

## 1. 背景

job-weekly-report は統合前の review を宣言しておらず、AI Agent が書いた報告が統合されるまでの確認経路が無い。Job の task.review で宣言するかを決める

## 2. 入力

- 2026-12-25 の [[prj-0001:pjr-gvmg-tza8-triage-docs]] の照合で、設計の未決の追跡先が無いことが分かり、起票した
- 追跡の元: [[prj-0001:bds-progress-report]] の「統合前の確認」
- 決める前に、今の動きと影響する文書・実装、選べる案の利点と欠点をまとめる

## 3. 検討した選択肢

| 選択肢                                            | 利点                                                     | 欠点                                                               |
| ------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| A. `task.review` を宣言し、agent も指名（お勧め） | 合格した報告だけが統合される。不合格なら worktree に残る | 週 1 回、review の分の枠を使う。`waiting` になれば人の手当てが要る |
| B. review なしで、人が読んでから commit する      | 枠を使わない                                             | 毎週の手作業が要り、忘れると未 commit の変更が残る                 |
| C. worktree で動かすだけで review を省く          | -                                                        | 選べない。今の実装では worktree で動く Job には必ず review が付く  |

## 4. 決定内容

案 A。`job-weekly-report` に統合前の review を宣言し、書く agent と報告の担当も指名する。

## 5. 採択理由

- 報告は agent の判断を含む。採点と夜間実行の Job 3 件が同じ形を使っている。
- 指名の無い今の定義は、翻訳用の agent を選ぶ。

## 6. 承認

| 項目     | 内容                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------- |
| 決定者   | indie（PO）                                                                                       |
| 決定日   | 2026-12-26                                                                                        |
| 承認方式 | commit                                                                                            |
| 証跡     | 2026-12-26 の会話での承認。材料は [[prj-0001:pjr-my8z-decision-material-progress-and-acceptance]] |

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                                  |
| ---------- | ------------------------------------------------------------------------------------- |
| 影響範囲   | 週次進捗報告の Job と帳票仕様                                                         |
| 必要な対応 | 設計と Job の定義の案への反映。Job の定義は保護された設定なので、差分を示して取り込む |
| 追跡先     | PJR-9QKS                                                                              |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
