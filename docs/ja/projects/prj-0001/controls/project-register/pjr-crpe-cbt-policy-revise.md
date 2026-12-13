---
specdojo:
  id: prj-0001:pjr-crpe-cbt-policy-revise
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-13T17:06:03Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-ZQB8
  depends_on:
    - PJR-FJAR
---

# PJR-CRPE Contract-Based Testing の型 cbt-policy（テスト方針）の recipe と sample を grade の指摘で手直しする

## 1. 概要

cbt-policy の recipe の grade（needs-work、major 3 件）と sample の minor 2 件の指摘を直す（1 回目）

## 2. 入力

- 2026-12-14 未明にオーケストレーターが cbt-policy の recipe と template を grade した。template は pass 100、recipe は needs-work 89（major 3 件）
- sample の smoke の道筋の順序は PJR-FJAR が直すため、衝突しないよう FJAR の後に流す（オーケストレーター）

## 3. 完了条件

1 回目（2026-12-14 の cbt-policy の recipe・template の grade と、2026-12-13 の sample の grade の指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-recipe.yaml`（major 3 件）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-sample.yaml`（minor 2 件）
- recipe で同じ確認の条件を 3 か所以上に繰り返さず、レビューの観点へ集めている。関門の確認の項目は、記録があることだけでなく、不適合・保留の記録では通らないことまで確かめる形にしている。
- 直すのは cli の `docs/ja/specdojo/recipes/cbt-policy-recipe.md` と `docs/ja/specdojo/samples/cbt-policy-sample.md` に限る。rulebook（grade 100）と template（grade 100）は直さない。直しが rulebook の変更を要するときは、案を対応結果に書く。
- sample の smoke の道筋の順序は、PJR-FJAR（cbt-smoke の手直し）で直した書き方を崩さない。
- sample が grade の数え方で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
