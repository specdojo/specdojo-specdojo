---
specdojo:
  id: prj-0001:pjr-79ft-operations-kata-heading-align
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: ARC
  registered_at: "2026-12-29T00:51:11Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-29T01:08:44Z"
  conclusion: opr の template と sample 7 件の見出しを rulebook に合わせ、otp-index・sld・uis の重なる例を日英で外した。0.23.0 に入る。
  derived_from:
    - PJR-AJCV
---

# PJR-79FT 運用の型の見出しをそろえ、Frontmatter の章の重なる例を外す

## 1. 概要

opr の template と sample 7 件の「概要」を rulebook に合わせ、otp-index・sld・uis の YAML の例を外す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `opr` の template と sample 7 件の最初の見出しが、日英とも rulebook の「概要（`<term>`）」に合っている
- `otp-index`・`sld`・`uis` の rulebook の Frontmatter の章が、日英とも表だけになっている
- 上のほかの内容は変えていない。文書の検査と schema の検証が通る

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ                                         |
| --- | -------------------- | ---- | ---- | -------------------------------------------- |
| 1   | 日英を直して検査する | ARC  | done | 日英 22 ファイル。文書と schema の検査は成功 |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
