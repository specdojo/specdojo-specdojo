---
specdojo:
  id: prj-0001:pjr-rnwg-schema-v1-compat-policy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-20T13:05:50Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-2SHA
---

# PJR-RNWG YAML のスキーマの互換の方針を明記する

## 1. 概要

公開する schemas/v1 は最新の stable の内容のため、古い CLI の project ではエディタと CLI の検査がずれうる。v1 の中では足すだけ・壊すなら v2・CLI の検査が正本、という方針をリファレンスに書く。

## 2. 入力

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- オーケストレーターの判断: 版ごとの URL は、版を上げるたびに全ファイルの modeline を書き換える（0.19.1 で 2,600 件超）ため勧めない。方針の明記で足りる。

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
