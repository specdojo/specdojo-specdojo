---
specdojo:
  id: prj-0001:pjr-fftx-scenario-sample
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: scenario-sample
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-20T04:38:25Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-29T16:15:29Z"
  conclusion: きぬやの会計を題材に、型だけで通しの文書 18 件を作り、通しの sample として保存した
  derived_from:
    - PJR-4HRZ
---

# PJR-FFTX 通しの sample で主要な型を確かめる

## 1. 概要

変更シナリオ 1 つで prj から BAC までの主要な型を agent に通しで作らせ、型を直して作り直す周回で磨き、全件 pass したら通しの sample として保存する（PJR-4HRZ の決定）

## 2. 入力

- PJR-4HRZ で indie が案 B' を決めた（2026-12-20）。周回は 3 周を上限とし、超えたら残った課題を issue にする。
- 今の個別の sample は置き換えず並べて置く。プロファイルの sample は主要な型が ready になってから改めて判断する。

- indie の判断（2026-12-21）: 周回の「3 周を上限とする」を外す。上の行の上限より、この行を優先する。続けるか終えるかは回ごとに indie が決める。

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- シナリオのメモ（目的・関係者・制約・途中で入れる変更）が残っている。
- 型だけを手がかりに agent が作った通しの文書（prj → CDFD → BR → BPS → BES → BAC と、変更を入れた後の直し）が、全件 grade で pass している。
- 型をまたぐ ID・用語・トレースのつながりを確かめた結果が記録されている。
- うまくいかなかった点は、型（rulebook・recipe・template）を直す todo で直し、作り直して前と比べた。周回の回数に上限は置かず、続けるか終えるかは回ごとに indie が結果を見て決める。終えるときに残った課題は issue になっている。
- 通しの文書が、通しの sample としてシナリオのメモと一緒に cli に保存され、文書サイトから辿れる。今の個別の sample は置き換えていない。
- 子の項目がすべて done になっている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

2026-12-30 に完了を判断した。indie が了承した。

- 根拠: 18 文書の最新の採点がすべて pass で、cli の samples にシナリオの事実の一覧と一緒に保存してある。子の 2 件も done である。
- 残課題: なし。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
