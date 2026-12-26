---
specdojo:
  id: prj-0001:pjr-s3vz-task-completion-second-local-trial
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: PO
  registered_at: "2026-12-26T06:35:03Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-GP63
  depends_on:
    - PJR-7TJR
    - PJR-K609
    - PJR-NM1Q
  commit_type: docs
  commit_scope: product
---

# PJR-S3VZ タスク完了の受入の 2 回目の試行を、prj-0001 の実タスクで行う

## 1. 概要

手直しが要る文書 1 件の実タスクで、編集・review・確定・完了を通し、タスク完了の業務受入の 9 条件の合否を PO が決める

## 2. 入力

- indie が 2026-12-26 に承認した試行の案（PJR-GP63 の 5.1）に従う。手順・確認者・証跡の置き場も同じ節にある
- 合否は PO が決めるため、agent への実行の依頼だけでは完了しない

## 3. 完了条件

- 始める条件（先行の 3 件の実装が、試す版に入っている）を満たしている。
- 試す文書は、その時に手直しが要るものから PO が選んでいる。
- 先の試行の個票にある 2 回目の手順 1〜4 を行い、9 条件それぞれについて、確かめたことと記録の場所が対応結果に書いてある。
- 判定に使った評価結果の `content_hash`・`verdict`・時刻が、評価の直後に対応結果へ写してある。
- 故意に起こした異常の変更は、`main` に出ない作業ブランチで行い、終わった後に捨ててある。
- 編集も評価もしていない agent が記録と条件を照合し、PO が条件ごとに合否を決めている。
- タスク完了の業務受入条件の「手元の試行」の留保に、結果が反映されている。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                |
| --- | ----------------------------------- | ---- | ---- | ----------------------------------- |
| 1   | 試す文書を選ぶ                      | PO   | open | -                                   |
| 2   | 手順 1〜4 を行い、記録を写す        | DEV  | open | -                                   |
| 3   | 記録と 9 条件を照合する下書きを作る | QE   | open | 編集も評価もしていない agent が行う |
| 4   | 条件ごとに合否を決める              | PO   | open | -                                   |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
