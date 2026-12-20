---
specdojo:
  id: prj-0001:pjr-8qpr-docs-site-menu-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-19T23:30:31Z"
  due_on: "2026-12-24"
---

# PJR-8QPR 文書サイトのメニューに載っていない guide・standard 7 件を載せる

## 1. 概要

guide 3 件（coordinator-orchestrator・job-sequence・record-event-versioning）と standard 4 件（exec-human-finalize・job-definition・philosophy-authoring・schema-versioning）が文書サイトのメニューに無い。メニューに載せ、詰め込みすぎの「技で回す」の群の分け方も見直す。

## 2. 入力

- 12/20 の読み取りの見直しで見つけた。壊れた wikilink は 0 件（420 id）。
- coordinator-orchestrator は experimental。載せる場所と experimental の示し方を決める。

## 3. 完了条件

- specdojo-cli の文書サイトのメニュー（`packages/docs-site/.vitepress/sidebar-config.ts`）に、guide 3 件（coordinator-orchestrator・job-sequence・record-event-versioning）と standard 4 件（exec-human-finalize・job-definition・philosophy-authoring・schema-versioning）を載せる。
- 載せる群は、各文書の内容と、同じ群の既存の文書との並びから決め、決めた理由を個票の対応結果に書く。
- coordinator-orchestrator は experimental であることがメニューの表示名か文書の冒頭で分かるようにする。示し方は既存の experimental の機能の書き方に合わせる。
- 「技で回す」の群は、載せる文書が増えても一覧で探せるように分け方を見直す。分けるかどうかと分け方は executor が決め、理由を対応結果に書く。既存の文書をメニューから外さない。
- メニューに載っていない guide・standard・reference・philosophy が、意図して外したもの以外に残っていないことを確かめ、残りと外す理由を対応結果に書く。
- 検査: specdojo-cli で `npm run typecheck`、`npm run lint:ts`、`npm run docs:build` を通す（親の検証で）。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
