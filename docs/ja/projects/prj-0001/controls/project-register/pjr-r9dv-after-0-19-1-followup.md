---
specdojo:
  id: prj-0001:pjr-r9dv-after-0-19-1-followup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T12:03:16Z"
  derived_from:
    - PJR-ANGJ
---

# PJR-R9DV 0.19.1 の後に、文書の公開の workflow と lp の repos の回避を確かめる

## 1. 概要

specdojo-specdojo の develop を push した後に Publish project documents site が通るかを確かめ、prj-0002 の手元設定の回避（SPECDOJO_LOCAL_CONFIG=none、lp の repos を外した）を戻すかを決める。

## 2. 入力

- PJR-ANGJ の入力: 0.19.1 を公開すると、specdojo-specdojo の文書の公開の workflow の失敗（12/18 から）と、prj-0002 の手元設定の回避が要らなくなる見込み（PJR-01H2 の直しが入るため）。
- prj-0001 は 2026-12-20 に 0.19.1 へ上げ、modeline を URL に書き換えた（develop に取り込み済み、push はまだ）。

## 3. 完了条件

- 0.19.1 へ上げた develop の push の後に、文書の公開の workflow（Publish project documents site）が成功する。
- prj-0002 の作業ツリーで、`SPECDOJO_LOCAL_CONFIG=none` を付けずに設定を読める。lp のリポジトリが設定から見える。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ              |
| --- | ------------------------------------------------------ | ------------------ | ---- | ----------------- |
| 1   | 公開の workflow と prj-0002 の設定の読み込みを確かめる | オーケストレーター | done | 2026-12-22 に確認 |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
