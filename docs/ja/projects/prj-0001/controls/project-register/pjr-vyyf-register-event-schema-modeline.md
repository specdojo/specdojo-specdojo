---
specdojo:
  id: prj-0001:pjr-vyyf-register-event-schema-modeline
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-09T12:04:11Z"
  derived_from:
    - PJR-4FZY
---

# PJR-VYYF 登録簿の event のファイルの schema のパスを置き場に合わせる

## 1. 概要

SPL-05。event のファイルの 1 行目の yaml-language-server の schema のパスが固定の 6 段上を指し、specdojo-specdojo では切れている

## 2. 入力

- 直し方の案は 4FZY の対応結果（`REGISTER_EVENTS_SCHEMA_MODELINE` を event のパスからの相対で求める。呼び出しは 4 か所。同期ブランチの既存の event の扱いも決める）
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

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
