---
specdojo:
  id: prj-0001:pjr-8a9p-contract-stability-table
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:26:02Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-XFVY
---

# PJR-8A9P 利用者が頼る約束ごとの区分を、リファレンスに示す

## 1. 概要

stable と experimental の一覧・意味・移行の道を 1 か所で分かるようにする

## 2. 入力

- 利用者の決定（indie、2026-12-18）: 形の検査と移行の道がそろったものだけを stable とする

## 3. 完了条件

PJR-XFVY の決定 1 に従う。材料は PJR-9KF7 の対応結果 5.1 とする。

- 利用者が頼る約束ごとの一覧が、`cli:docs/ja/specdojo/references/` の既存のリファレンスの 1 か所にあり、約束ごとごとに区分（stable / experimental）・形を確かめる手段・移行の道・正本の場所が分かる。新しい文書は作らない。置き場を選んだ理由を対応結果に書く。
- stable の意味（互換を壊す変更には必ず移行の道を付ける）と、experimental の意味が書かれている。
- stable にするのは、今の実装で、形を確かめる手段と移行の道の両方が実在するものだけとする。PJR-9KF7 の後に足した仕組み（event の移行の道、`doc-index.json` の schema、移行のお知らせ）を実物で確かめ、9KF7 の案から区分を変えたものは理由を対応結果に書く。
- コマンドの区分の正本は今の `src/shared/command-stability.ts` のままとする。表の基準に合わないコマンドがあれば、区分を変えずに、案と理由を対応結果に書く。
- 既存の文書に同じ内容の説明があれば、参照に置き換える。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
