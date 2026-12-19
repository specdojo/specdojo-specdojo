---
specdojo:
  id: prj-0001:pjr-angj-release-v0-19-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-19T15:23:25Z"
  derived_from:
    - PJR-6CEY
    - PJR-01H2
---

# PJR-ANGJ 0.19.1 をリリースする

## 1. 概要

ダッシュボードの全体計画ガントチャートを外す直し（PJR-6CEY）と、worktree が引き継いだ手元設定で宣言の無い project を読み飛ばす直し（PJR-01H2）を、skill prj-0001-release の手順で 0.19.1 として公開する。

## 2. 入力

- PJR-6CEY・PJR-01H2 は確かめて cli の develop に取り込んだ（2026-12-20、7dcfd3c・f049663）。dashboard は experimental のため、変更をパッチで出す（indie の判断、2026-12-19）。
- 0.19.1 を公開すると、specdojo-specdojo の文書の公開の workflow の失敗（12/18 から）と、prj-0002 の手元設定の回避（`SPECDOJO_LOCAL_CONFIG=none`、lp の repos を外した）が要らなくなる見込み。公開の後に specdojo-specdojo の依存を 0.19.1 に上げ、lp の repos を戻すかを決める。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
