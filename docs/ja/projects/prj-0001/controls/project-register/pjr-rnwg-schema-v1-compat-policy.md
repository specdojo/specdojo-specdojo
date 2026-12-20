---
specdojo:
  id: prj-0001:pjr-rnwg-schema-v1-compat-policy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

- 設定リファレンスなど、スキーマの公開と modeline を説明している文書に、スキーマの互換の方針を書く: `schemas/v1/` の中では項目や値を足すだけにする、既存の値を消す・意味を変えるなど壊す変更は `v2` に分ける、公開の URL は最新の stable の内容である、検査の正本は CLI（`validate:schema` など）でありエディタの表示は補助である。
- 方針が既存の実装と合っていることを確かめる（`packages/docs-site/.vitepress/schema-assets.ts` が stable で `v1` を公開していること）。
- 確かめは `npm run lint:md`。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | スキーマの互換の方針を設定リファレンスに書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
