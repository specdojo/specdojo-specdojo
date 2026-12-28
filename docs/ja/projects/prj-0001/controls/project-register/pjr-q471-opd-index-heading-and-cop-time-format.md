---
specdojo:
  id: prj-0001:pjr-q471-opd-index-heading-and-cop-time-format
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-28T15:17:39Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T15:21:41Z"
  conclusion: opd-index の 11 章の見出しを応答目標にそろえ、cop の例の時刻を T-60分 に直した。日英に反映し、0.23.0 に入る。
  derived_from:
    - PJR-AJCV
---

# PJR-Q471 opd-index の問い合わせの章の見出しを応答目標にそろえ、cop の時刻の書式を直す

## 1. 概要

PJR-AJCV の U1 と N1。opd-index の 11 章の見出しの「SLA」を「応答目標」に変え、cop の良い例の「T-60m」を「T-60分」にする。日英の型・見本・成果物の一覧に反映する

## 2. 入力

- 2026-12-29、indie が案 B（見出しを「問い合わせ運用方針（窓口・分類・応答目標）」に変える）を承認した
- 直すのはオーケストレーターが行う。入れる版は 0.23.0

## 3. 完了条件

- `opd-index` の rulebook・sample と成果物の一覧の見出しが、日本語版と英語版とも応答目標になっている
- `cop` の rulebook の良い例の時刻が `cop-index` の書式と同じである
- 英語版の翻訳元のハッシュが、直した後の日本語版と一致する
- 文書の検査と schema の検査が通る

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ |
| --- | -------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | 日英の型・見本・一覧を直し、検査して 0.23.0 のブランチへ入れる | ARC  | done | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
