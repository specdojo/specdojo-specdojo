---
specdojo:
  id: prj-0001:pjr-rnwg-schema-v1-compat-policy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-20T13:05:50Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-20T15:35:48Z"
  conclusion: スキーマの互換の方針（v1 は追加だけ、壊す変更は v2、検査の正本は CLI）を command-reference に明記し、版管理標準を引いた。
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                       |
| --- | -------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | スキーマの互換の方針を設定リファレンスに書く | DEV  | done | 公開処理と版管理標準を確認し、CLI リファレンスに追記した。 |

## 5. 対応結果

- [[specdojo:command-reference|CLIコマンドリファレンス]] に互換方針、公開 URL と CLI の検査の関係を記載した。
- `cli:packages/docs-site/.vitepress/schema-assets.ts` で stable のみ `v1` を公開することを確認した。残課題はない。
- CHANGELOG に書く事項（区分: Changed）: YAML schema の互換方針と、公開 schema と導入済み CLI の検査結果が異なりうることを明記。

オーケストレーターの確かめ（2026-12-21 未明）: 1 回目で通った。command-reference.md のスキーマの説明に、v1 では互換を保つ追加だけを行い壊す変更は v2 に分けること、公開 URL は最新の stable であり古い CLI の project ではエディタの表示と CLI の検査がずれうること、検査の正本は導入済みの CLI の schema であることを書き、既存の Schema 版管理標準（schema-versioning-standard）を引いた。親の検証は通った。cli の develop に --no-ff で取り込んだ。

## 6. 関連ドキュメント

- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
